import { toast } from "react-hot-toast";
import React, { useState, useEffect, useRef } from 'react';
import { X, Send, User as UserIcon, Shield, AlertCircle, CheckCircle2, Clock, Info, Paperclip, FileText, Download, Loader2 } from 'lucide-react';
import { ServiceRequest, UserProfile, Message as MessageType } from '../types';
import { db, addDoc, collection, query, orderBy, limit, onSnapshot, serverTimestamp, updateDoc, doc, increment } from '../lib/firebase';
import { User } from 'firebase/auth';

interface Message {
  id: string;
  text: string;
  senderId: string;
  isAdmin: boolean;
  createdAt: any;
}

interface RequestChatModalProps {
  request: ServiceRequest;
  currentUser: User;
  profile: UserProfile | null;
  onClose: () => void;
}

export function RequestChatModal({ request, currentUser, profile, onClose }: RequestChatModalProps) {
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(collection(db, 'serviceRequests', request.id!, 'messages'), orderBy('createdAt', 'asc'), limit(150));
    const unsub = onSnapshot(q, (snapshot) => {
      const fetched = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MessageType));
      setMessages(fetched);
    }, (err) => console.error("Chat snapshot error:", err));
    return () => unsub();
  }, [request.id]);

  useEffect(() => {
    const clearUnread = async () => {
      if (!request.id) return;
      const isAdminUser = profile?.isAdmin || false;
      const unreadCount = isAdminUser ? (request.unreadMessagesAdmin || 0) : (request.unreadMessagesUser || 0);
      if (unreadCount <= 0) return;
      const updateData = isAdminUser ? { unreadMessagesAdmin: 0 } : { unreadMessagesUser: 0 };
      try {
        await updateDoc(doc(db, 'serviceRequests', request.id), updateData);
      } catch (e) {
        console.error(e);
      }
    };
    clearUnread();
  }, [request.id, profile?.isAdmin]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !request.id) return;

    if (file.size > 800 * 1024) {
      toast.error('حجم الملف كبير جداً (الأقصى 800KB لضمان التخزين المحلي)');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target?.result as string);
        reader.onerror = (e) => reject(e);
        reader.readAsDataURL(file);
      });

      const isSenderAdmin = profile?.isAdmin || false;
      
      await addDoc(collection(db, 'serviceRequests', request.id!, 'messages'), {
        text: `أرسل ملفاً: ${file.name}`,
        senderId: currentUser.uid,
        isAdmin: isSenderAdmin,
        createdAt: serverTimestamp(),
        attachment: {
          url: dataUrl,
          name: file.name,
          type: file.type
        }
      });

      const unreadField = isSenderAdmin ? 'unreadMessagesUser' : 'unreadMessagesAdmin';
      await updateDoc(doc(db, 'serviceRequests', request.id!), {
        [unreadField]: increment(1)
      });

      setIsUploading(false);
      setUploadProgress(0);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: any) {
      console.error("Upload error", err);
      toast.error('خطأ غير متوقع: ' + err.message);
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !request.id) return;

    const text = newMessage;
    setNewMessage('');

    try {
      const isSenderAdmin = profile?.isAdmin || false;
      await addDoc(collection(db, 'serviceRequests', request.id, 'messages'), {
        text,
        senderId: currentUser.uid,
        isAdmin: isSenderAdmin,
        createdAt: serverTimestamp(),
      });

      const unreadField = isSenderAdmin ? 'unreadMessagesUser' : 'unreadMessagesAdmin';
      await updateDoc(doc(db, 'serviceRequests', request.id), {
        [unreadField]: increment(1)
      });

      // Notify the other party
      await addDoc(collection(db, 'notifications'), {
        userId: isSenderAdmin ? request.userId : 'admin',
        title: 'رسالة جديدة',
        message: `رسالة جديدة في طلب الخدمة: ${request.title}`,
        isRead: false,
        link: isSenderAdmin ? 'requests' : 'admin-requests', // admin panel doesn't use links yet but it's fine
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      console.error("Error sending message", err);
    }
  };

  const updateRequestStatus = async (newStatus: 'pending' | 'in-progress' | 'completed' | 'rejected') => {
    try {
      const isSenderAdmin = profile?.isAdmin || false;
      const unreadField = isSenderAdmin ? 'unreadMessagesUser' : 'unreadMessagesAdmin';

      await updateDoc(doc(db, 'serviceRequests', request.id!), {
        status: newStatus,
        [unreadField]: increment(1)
      });

      let statusMessage = '';
      if (newStatus === 'in-progress') statusMessage = 'تمت الموافقة على الطلب وجاري التنفيذ ⏳';
      if (newStatus === 'completed') statusMessage = 'تم تنفيذ وإكمال الطلب بنجاح ✅';
      if (newStatus === 'rejected') statusMessage = 'عذراً، تم رفض الطلب ❌';
      if (newStatus === 'pending') statusMessage = 'الطلب قيد الانتظار 🕒';

      if (statusMessage) {
        await addDoc(collection(db, 'serviceRequests', request.id!, 'messages'), {
          text: `[تحديث حالة الطلب] ${statusMessage}`,
          senderId: currentUser.uid,
          isAdmin: isSenderAdmin,
          createdAt: serverTimestamp(),
        });

        // Notify the other party
        await addDoc(collection(db, 'notifications'), {
          userId: isSenderAdmin ? request.userId : 'admin',
          title: 'تحديث في طلب الخدمة',
          message: statusMessage + ` (${request.title})`,
          isRead: false,
          link: isSenderAdmin ? 'requests' : 'admin-requests',
          createdAt: serverTimestamp(),
        });
      }
    } catch (err: any) {
      console.error("Error updating status", err);
      toast.error('حدث خطأ أثناء تحديث حالة الطلب: ' + err.message);
    }
  };

  const getStatusDisplay = () => {
    switch (request.status) {
      case 'completed': return { text: 'مكتمل', color: 'text-emerald-500', bg: 'bg-emerald-500/10', icon: <CheckCircle2 size={16} /> };
      case 'rejected': return { text: 'مرفوض', color: 'text-red-500', bg: 'bg-red-500/10', icon: <AlertCircle size={16} /> };
      case 'in-progress': return { text: 'قيد التنفيذ', color: 'text-blue-500', bg: 'bg-blue-500/10', icon: <Clock size={16} /> };
      default: return { text: 'في انتظار المراجعة', color: 'text-amber-500', bg: 'bg-amber-500/10', icon: <Clock size={16} /> };
    }
  };

  const statusInfo = getStatusDisplay();
  const isBuyer = currentUser.uid === request.userId;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-panel border-0 sm:border border-fg/10 rounded-none sm:rounded-[2.5rem] w-full max-w-5xl h-[100dvh] sm:h-[90vh] flex flex-col md:flex-row shadow-2xl overflow-hidden" dir="rtl">
        
        {/* Right Side: Request Details & Actions */}
        <div className="w-full md:w-[400px] max-h-[40dvh] md:max-h-full bg-fg/[0.02] border-b md:border-b-0 md:border-l border-fg/10 flex flex-col overflow-y-auto shrink-0 z-10 custom-scrollbar">
          <div className="p-3.5 pt-safe sm:p-4 md:p-6 border-b border-fg/10 flex items-center justify-between sticky top-0 bg-panel/95 backdrop-blur-md z-20">
             <h3 className="font-black text-base sm:text-lg md:text-xl">تفاصيل الطلب</h3>
             <button onClick={onClose} className="w-10 h-10 flex items-center justify-center bg-fg/5 rounded-full hover:bg-fg/10 transition-colors md:hidden" aria-label="إغلاق">
                <X size={20} />
             </button>
          </div>

          <div className="p-3.5 sm:p-4 md:p-6 space-y-4 md:space-y-6">
            {/* Amount */}
            <div className="text-center">
              <p className="font-bold text-lg mb-1">{request.title}</p>
              <div className={`mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold ${statusInfo.bg} ${statusInfo.color}`}>
                {statusInfo.icon}
                {statusInfo.text}
              </div>
            </div>

            {/* Content Details */}
            <div className="bg-fg/5 rounded-3xl p-5 space-y-4">
              <h4 className="font-bold text-sm text-fg/60">الوصف</h4>
              <p className="text-sm leading-relaxed">{request.description}</p>
              <div className="pt-3 border-t border-fg/10 flex justify-between text-xs text-fg/40">
                <span>تاريخ الطلب</span>
                <span className="font-mono">
                  {request.createdAt?.seconds ? new Date(request.createdAt.seconds * 1000).toLocaleDateString() : 'الآن'}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4">
              {!isBuyer && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                     <button onClick={() => updateRequestStatus('in-progress')} className="py-3 bg-blue-500/10 hover:bg-blue-500 text-blue-500 hover:text-white font-bold rounded-xl transition-all">
                       قيد التنفيذ
                     </button>
                     <button onClick={() => updateRequestStatus('completed')} className="py-3 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-white font-bold rounded-xl transition-all">
                       مكتمل
                     </button>
                  </div>
                  <button onClick={() => updateRequestStatus('rejected')} className="w-full py-3 bg-fg/5 hover:bg-red-500/10 text-fg/60 hover:text-red-500 font-bold rounded-xl transition-all">
                    رفض الطلب
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Left Side: Chat */}
        <div className="flex-1 flex flex-col relative overflow-hidden min-h-0">
           {/* Desktop Header */}
           <div className="hidden md:flex px-6 py-4 border-b border-fg/10 bg-fg/[0.01] items-center justify-between shrink-0">
             <div className="flex items-center gap-4">
               <div>
                 <h3 className="font-black text-lg flex items-center gap-2">
                    <Shield size={18} className="text-red-600 dark:text-red-400" />
                    محادثة الخدمة المطلوبة
                 </h3>
               </div>
             </div>
             <button onClick={onClose} className="p-2 bg-fg/5 rounded-full hover:bg-fg/10 transition-colors">
               <X size={20} />
             </button>
           </div>

           {/* Mobile Header (When stacked) */}
           <div className="md:hidden px-4 py-2.5 border-y border-fg/10 bg-fg/[0.03] shrink-0 font-bold text-xs sm:text-sm flex items-center gap-2">
             <Shield size={15} className="text-red-600 dark:text-red-400" /> محادثة الطلب
           </div>

           {/* Messages */}
           <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-3.5 sm:space-y-4 no-scrollbar bg-fg/5">
             <div className="bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-500 text-xs font-bold p-3 rounded-2xl text-center mx-auto max-w-sm mb-4 sm:mb-6">
                💡 تواصل مباشرة لمعرفة إمكانية توفير الخدمة ومدى توفرها.
             </div>

             {messages.length === 0 ? (
               <div className="h-full flex flex-col items-center justify-center text-fg/30 space-y-4">
                  <p>لا توجد رسائل بعد</p>
               </div>
             ) : (
               messages.map((msg) => {
                 const isMe = msg.senderId === currentUser.uid;
                 return (
                   <div key={msg.id} className={`flex flex-col ${isMe ? 'items-start' : 'items-end'}`}>
                       <div className={`max-w-[85%] p-4 rounded-3xl ${isMe ? 'bg-red-600 text-white rounded-tr-sm shadow-md shadow-red-600/15' : 'bg-fg/10 text-fg rounded-tl-sm border border-fg/5'}`}>
                          <p className="text-sm font-medium leading-relaxed">{msg.text}</p>

                          {msg.attachment && (
                            msg.attachment.type.startsWith('image/') ? (
                              <div className="mt-3 overflow-hidden rounded-2xl border border-black/10 shadow-lg group relative">
                                 <img src={msg.attachment.url} alt={msg.attachment.name} className="max-w-full h-auto max-h-64 object-contain" />
                                 <a href={msg.attachment.url} download={msg.attachment.name} className="absolute bottom-2 left-2 bg-black/60 hover:bg-black/80 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                                   <Download size={16} />
                                 </a>
                              </div>
                            ) : (
                              <div className="mt-3 p-3 bg-black/5 rounded-2xl border border-black/10 flex items-center gap-3 group/file">
                                <div className="w-10 h-10 bg-black/5 rounded-xl flex items-center justify-center shrink-0">
                                  <FileText size={20} />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-xs font-bold truncate">{msg.attachment.name}</p>
                                  <a 
                                    href={msg.attachment.url} 
                                    download={msg.attachment.name}
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-[10px] text-fg/60 hover:text-fg flex items-center gap-1 mt-1 transition-colors underline decoration-black/20"
                                  >
                                    <Download size={10} /> تحميل الملف
                                  </a>
                                </div>
                              </div>
                            )
                          )}
                       </div>
                      <div className="flex items-center gap-1 mt-1.5 px-2 text-[10px] text-fg/40 font-bold">
                         {msg.isAdmin ? <Shield size={10} className="text-red-500" /> : <UserIcon size={10} />}
                         <span>{msg.isAdmin ? 'الدعم الفني' : 'الحريف'}</span>
                      </div>
                   </div>
                 );
               })
             )}
             <div ref={messagesEndRef} />
           </div>

           {/* Chat Input */}
           <form onSubmit={handleSend} className="p-3 pb-safe sm:p-4 bg-fg/[0.02] border-t border-fg/10 shrink-0">
              <div className="flex items-center gap-2">
                 <input 
                   type="file" 
                   ref={fileInputRef}
                   onChange={handleFileUpload}
                   className="hidden"
                   accept="image/*,.pdf,.doc,.docx"
                 />
                 <button 
                   type="button"
                   onClick={() => fileInputRef.current?.click()}
                   disabled={isUploading}
                   className="w-11 h-11 sm:w-14 sm:h-14 bg-fg/5 hover:bg-fg/10 text-fg rounded-2xl flex items-center justify-center transition-all disabled:opacity-50 shrink-0 relative overflow-hidden"
                   aria-label="إرفاق ملف"
                 >
                   {isUploading ? (
                     <>
                       <Loader2 size={20} className="animate-spin z-10" />
                       <div className="absolute inset-x-0 bottom-0 bg-red-500/20 transition-all duration-300" style={{ height: `${uploadProgress}%` }} />
                       <span className="absolute bottom-1 text-[8px] font-bold z-10">{uploadProgress}%</span>
                     </>
                   ) : <Paperclip size={18} className="sm:w-5 sm:h-5" />}
                 </button>
                 <input 
                   type="text" 
                   value={newMessage}
                   onChange={e => setNewMessage(e.target.value)}
                   placeholder="اكتب رسالتك هنا..." 
                   className="flex-1 min-w-0 bg-fg/5 border border-fg/10 rounded-2xl px-4 sm:px-5 py-3 sm:py-4 min-h-[44px] text-sm outline-none focus:border-red-500 transition-colors shadow-inner"
                 />
                 <button 
                   type="submit" 
                   disabled={!newMessage.trim()}
                   className="w-11 h-11 sm:w-14 sm:h-14 bg-red-600 hover:bg-red-700 text-white flex items-center justify-center rounded-2xl transition-all disabled:opacity-50 disabled:hover:bg-red-600 shrink-0 shadow-lg shadow-red-600/20"
                   aria-label="إرسال"
                 >
                    <Send size={18} className={`sm:w-5 sm:h-5 ${newMessage.trim() ? "translate-x-[-2px]" : ""}`} />
                 </button>
              </div>
           </form>
        </div>

      </div>
    </div>
  );
}
