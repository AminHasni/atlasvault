import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { 
  ShoppingBag, 
  Zap, 
  ShieldCheck, 
  MessageCircle, 
  Loader2,
  
  UserCircle,
  CreditCard,
  Gamepad2,
  Tv,
  Cpu,
  Star,
  Search,
  X,
  Plus,
  Minus,
  Trash2,
  Layout,
  Palette,
  Laptop,
  ArrowLeft,
  ArrowRight,
  Heart,
  LogOut,
  Shield,
  BarChart3,
  User as UserIcon,
  Settings,
  PlusCircle,
  Users,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Home,
  Gift,
  Mail,
  HelpCircle,
  LogIn,
  Sun,
  Moon,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  Phone,
  Instagram,
  Facebook,
  Sparkles,
  Ticket,
  Monitor,
  Trash,
  Edit2,
  MessageSquare,
  Bell,
  Check,
  Filter,
  SlidersHorizontal,
  ArrowUpDown,
  Activity,
  ImageIcon,
  Database,
  Crown,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TouskieLogo } from './components/Logo';
import { PaymentMethodLogo } from './components/PaymentLogos';
import { ProductAdminModal } from './components/ProductAdminModal';
import { CategoryAdminModal } from './components/CategoryAdminModal';
import { GiftAdminModal } from './components/GiftAdminModal';
import { AccountAdminModal } from './components/AccountAdminModal';
import { HeroAdminModal } from './components/HeroAdminModal';
import { ServiceRequestModal } from './components/ServiceRequestModal';
import { OrderChatModal } from './components/OrderChatModal';
import { RequestChatModal } from './components/RequestChatModal';
import { P2PModal } from './components/P2PModal';
import { ProfileSetupModal } from './components/ProfileSetupModal';
import { SqlExportModal } from './components/SqlExportModal';
import { auth, googleProvider, signInWithPopup, signOut, onAuthStateChanged, User, db, setDoc, getDoc, updateDoc, deleteDoc, doc, collection, query, where, onSnapshot, addDoc, serverTimestamp, increment, OperationType, handleFirestoreError, isRateOrQuotaError, getDocs, getDocsFromCache, limit, messaging, getToken, onMessage } from './lib/firebase';
import { Product, UserProfile, UserRole, AdminRecord, Order, Category, Transaction, GiftCode, AccountCategory, ServiceRequest, AppNotification } from './types';
import { Toaster, toast } from 'react-hot-toast';
import { Joyride, Step, STATUS } from 'react-joyride';
import type { EventData } from 'react-joyride';

// Types and Interfaces moved to types.ts or defined below if local

const ProductCardItem: React.FC<{
  product: Product;
  onClick: () => void;
  onAddCart: (e: React.MouseEvent) => void;
  index?: number;
}> = ({ product, onClick, onAddCart, index = -1 }) => {
  const [isAdding, setIsAdding] = useState(false);
  
  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    // Simulate a brief asynchronous operation for visual feedback
    setTimeout(() => {
      onAddCart(e);
      setIsAdding(false);
    }, 400);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      onClick={onClick}
      className="group relative flex flex-col bg-panel/90 backdrop-blur-md border border-fg/10 rounded-2xl sm:rounded-[1.5rem] cursor-pointer hover:border-red-500/45 hover:shadow-[0_10px_40px_-15px_rgba(220,38,38,0.28)] transition-all duration-300 overflow-hidden p-2.5 sm:p-3"
    >
      {/* Subtle background glow on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-rose-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Image Section */}
      <div className="relative rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-4 bg-fg/5 border border-fg/5 aspect-square sm:aspect-[4/3]">
        {product.badge && (
          <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-20 px-2 py-0.5 sm:px-3 sm:py-1 bg-gradient-to-r from-red-600 to-rose-600 text-white text-[9px] sm:text-xs font-bold tracking-wide rounded-full shadow-lg backdrop-blur-md max-w-[calc(100%-1rem)] truncate">
            {product.badge}
          </div>
        )}
        <div className="hidden sm:flex absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
           <Zap size={14} className="text-red-400" />
        </div>
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl sm:text-7xl group-hover:scale-110 transition-transform duration-500 drop-shadow-lg">
            {product.image}
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-col flex-1 relative z-10 px-1 sm:px-2 text-right">
        <div className="flex items-center justify-between gap-1.5 mb-2 sm:mb-3">
           <span className="px-1.5 sm:px-2 py-0.5 sm:py-1 bg-fg/5 rounded-lg border border-fg/5 text-[9px] sm:text-[10px] font-bold text-fg/60 uppercase tracking-wide truncate max-w-[68%]">{product.category}</span>
           <div className="flex items-center gap-1 bg-yellow-500/10 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg border border-yellow-500/20 shrink-0">
             <Star size={10} className="text-yellow-500" fill="currentColor" />
             <span className="text-[10px] font-black text-yellow-500 tabular-nums">{product.rating}</span>
           </div>
        </div>
        
        <h3 className="text-xs sm:text-base font-bold text-fg line-clamp-2 sm:line-clamp-1 mb-1 leading-snug transition-colors group-hover:text-red-600 dark:group-hover:text-red-400">{product.name}</h3>
        {product.duration ? <p className="text-[10px] sm:text-[11px] text-fg/40 font-semibold mb-2 sm:mb-3 truncate">{product.duration}</p> : <div className="h-3 sm:h-4 mb-2 sm:mb-3" />}
        
        <div className="mt-auto pt-2.5 sm:pt-4 border-t border-fg/5 flex items-center justify-between gap-2">
          <button 
            onClick={handleAddClick}
            disabled={isAdding}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-red-600/10 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white flex items-center justify-center transition-all duration-300 hover:shadow-[0_5px_15px_rgba(220,38,38,0.4)] active:scale-95 disabled:opacity-70 disabled:cursor-wait shrink-0"
            title="أضف إلى السلة"
            aria-label="أضف إلى السلة"
          >
            {isAdding ? <Loader2 size={16} className="animate-spin" /> : <Plus size={18} />}
          </button>
          <div className="flex flex-col gap-0 items-end min-w-0">
            <span className="text-[8px] sm:text-[9px] text-fg/40 font-bold uppercase tracking-wider truncate">
              {product.options && product.options.length > 0 ? 'ابتداءً من' : 'السعر'}
            </span>
            <div className="font-black text-base sm:text-xl text-fg flex items-baseline gap-1 tabular-nums">
              {product.options && product.options.length > 0 ? product.options[0].price : product.price}
              <span className="text-[10px] text-red-600 dark:text-red-500 font-black">DT</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const CustomRequestCard: React.FC<{ categoryName: string, onClick: () => void }> = ({ categoryName, onClick }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.94 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.94 }}
    onClick={onClick}
    className="group relative flex flex-col items-center justify-center bg-panel/80 backdrop-blur-md border border-dashed border-fg/15 rounded-2xl sm:rounded-[1.5rem] p-4 sm:p-5 cursor-pointer hover:border-red-500/50 hover:bg-red-500/5 transition-all duration-500 overflow-hidden h-full min-h-[210px] sm:min-h-[260px] shadow-sm hover:shadow-[0_10px_40px_-15px_rgba(220,38,38,0.28)]"
  >
    <div className="absolute inset-0 bg-gradient-to-t from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-red-600/10 flex items-center justify-center text-red-600 dark:text-red-400 mb-3 sm:mb-4 group-hover:scale-110 group-hover:rotate-[10deg] transition-all duration-500">
      <MessageSquare size={24} className="sm:w-7 sm:h-7" />
    </div>
    <h3 className="font-bold text-sm sm:text-lg text-fg group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors mb-1.5 sm:mb-2 text-center flex items-center gap-1.5">طلبية خاصة <ArrowLeft size={15} className="opacity-0 group-hover:opacity-100 group-hover:-translate-x-1 transition-all hidden sm:inline" /></h3>
    <p className="text-[11px] sm:text-xs text-fg/50 text-center leading-relaxed line-clamp-3">مالقيتش الخدمة اللي تفركس عليها في <span className="font-bold text-fg/80">{categoryName}</span>؟ اطلبها توة واحنا نوفروهالك.</p>
  </motion.div>
);

const FAQItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-fg/[0.02] border border-fg/10 rounded-2xl sm:rounded-[2rem] overflow-hidden transition-all hover:bg-fg/[0.04]">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-right p-4 sm:p-6 flex justify-between items-center gap-3 min-h-[56px]"
      >
        <span className="font-bold text-base sm:text-lg pl-2">{question}</span>
        <div className={`p-2 rounded-full transition-all shrink-0 ${isOpen ? 'bg-red-600 text-white rotate-180' : 'bg-fg/5 text-fg/40'}`}>
           <ChevronDown size={18} />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
             initial={{ height: 0, opacity: 0 }}
             animate={{ height: 'auto', opacity: 1 }}
             exit={{ height: 0, opacity: 0 }}
             className="px-4 sm:px-6 pb-4 sm:pb-6 text-sm sm:text-base text-fg/60 leading-relaxed font-medium"
          >
            {answer}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const initialProducts: Product[] = [
  // --- AI SERVICES ---
  { 
    id: 1, 
    name: 'شات جي بي تي بلاص', 
    price: 75, 
    category: 'ذكاء اصطناعي', 
    image: '✨', 
    rating: 4.9,
    badge: 'الأكثر طلباً',
    description: 'أقوى نسخة من الذكاء الاصطناعي في العالم بين يديك. تمتع بالسرعة و الذكاء الخارق.',
    features: ['دخول حصري لـ GPT-4o', 'سرعة استجابة فائقة', 'استخدام الأدوات المتقدمة (DALL-E, Analysis)', 'دعم فني متواصل'],
    duration: 'شهر واحد',
    options: [
      { name: 'حساب مشترك', price: 45 },
      { name: 'حساب خاص (شهر)', price: 75 },
      { name: 'حساب خاص (6 أشهر)', price: 400 },
    ]
  },
  { 
    id: 3, 
    name: 'كلود AI برو', 
    price: 70, 
    category: 'ذكاء اصطناعي', 
    image: '🤖', 
    rating: 4.7, 
    badge: 'الجديد',
    features: ['Claude 3.5 Sonnet', '200k Context Window', 'Priority Access'] ,
    options: [
      { name: 'حساب مشترك', price: 35 },
      { name: 'حساب خاص', price: 70 },
    ]
  },
  { id: 12, name: 'ميدجورني برو', price: 95, category: 'ذكاء اصطناعي', image: '🖼️', rating: 4.9, features: ['Fast Generations', 'Relax Mode', 'Commercial License'] },
  { id: 13, name: 'يوتيوب بريميوم', price: 15, category: 'ستريمينغ', image: '🔴', rating: 4.9, duration: 'شهر واحد', features: ['No Ads', 'Background Play', 'YouTube Music'] },

  // --- STREAMING ---
  { 
    id: 2, 
    name: 'نتفليكس بريميوم', 
    price: 12, 
    category: 'ستريمينغ', 
    image: '🎥', 
    rating: 4.8,
    badge: 'تفعيل فوري',
    description: 'تفرج في أقوى الأفلام و المسلسلات بأعلى جودة ممكنة 4K Ultra HD.',
    features: ['جودة 4K + HDR', 'إمكانية المشاهدة على 4 أجهزة', 'تنزيل المحتوى للمشاهدة بدون أنترنات', 'بدون إعلانات'],
    duration: 'شهر واحد',
    options: [
      { name: 'شاشة واحدة (Ultra HD)', price: 12 },
      { name: 'شاشتين (Ultra HD)', price: 20 },
      { name: '5 شاشات (Ultra HD)', price: 45 },
    ]
  },
  { id: 5, name: 'سبوتيفاي فردي', price: 8, category: 'ستريمينغ', image: '🎵', rating: 4.9, duration: 'شهر واحد', features: ['Ad-free music', 'Offline playback', 'High quality audio'] },
  { id: 14, name: 'ديزني بلوس', price: 10, category: 'ستريمينغ', image: '🏰', rating: 4.7, duration: 'شهر واحد', features: ['Marvel & Star Wars', '4K Quality', '4 Devices'] },
  { id: 15, name: 'شاهد VIP', price: 18, category: 'ستريمينغ', image: '📺', rating: 4.8, features: ['Original content', 'Sports channels', 'No ads'] },

  // --- GAMING ---
  { id: 4, name: 'فري فاير 100 ديامو', price: 3.5, category: 'ألعاب', image: '💎', rating: 4.5, features: ['Garena Official', 'Instant Top-up', 'Bonus Diamonds'] },
  { id: 6, name: 'ببجي موبايل UC', price: 5, category: 'ألعاب', image: '🪖', rating: 4.6, features: ['60 UC Package', 'Safe Login', 'Instant delivery'] },
  { id: 16, name: 'فورتنايت في-باكس', price: 25, category: 'ألعاب', image: '🕺', rating: 4.8, features: ['1000 V-Bucks', 'Safe Top-up', 'All Platforms'] },
  { id: 17, name: 'بلايستيشن بلوس', price: 35, category: 'ألعاب', image: '💙', rating: 4.9, features: ['Monthly Games', 'Online Multiplayer', 'Extra Discounts'] },
  { id: 18, name: 'ستيم واليت 10$', price: 38, category: 'ألعاب', image: '☁️', rating: 4.7, features: ['Digital Wallet', 'Global Access', 'Store Games'] },

  // --- CARDS ---
  { id: 7, name: 'كارت بلايستيشن 10$', price: 45, category: 'كوارط', image: '🎮', rating: 4.8, features: ['Region: US/FR', 'Instant Code', 'Full Value'] },
  { id: 8, name: 'كارت جوجل بلاي 10$', price: 35, category: 'كوارط', image: '📱', rating: 4.7, features: ['Instant Digital Code', 'Safe Checkout'] },
  { id: 19, name: 'أيتونز 10$', price: 42, category: 'كوارط', image: '🍎', rating: 4.8, features: ['Apple Music/Apps', 'Instant Email', 'Global Region'] },
  { id: 20, name: 'ريزر جولد 5$', price: 18, category: 'كوارط', image: '🐍', rating: 4.6, features: ['Gaming Credits', 'Secure Code', 'International'] },

  // --- SOFTWARE ---
  { id: 10, name: 'ويندوز 11 برو', price: 25, category: 'برامج', image: '💻', rating: 4.8, features: ['Lifetime Activation', 'Official Microsoft Key', 'Global Version'] },
  { id: 21, name: 'كاسبرسكي توتال', price: 30, category: 'برامج', image: '🛡️', rating: 4.9, features: ['Full Protection', '3 Devices / 1 Year', 'Anti-Virus & VPN'] },
  { id: 22, name: 'نورد في بي ان', price: 45, category: 'برامج', image: '🌐', rating: 4.8, features: ['Secure Browsing', 'Unblock Content', '6 Devices'] },

  // --- DESIGN ---
  { id: 9, name: 'أدوبي كرييتيف كلاود', price: 120, category: 'تصميم', image: '🖌️', rating: 4.9, features: ['All 20+ Apps', '100GB Cloud Storage', 'Adobe Fonts'] },
  { id: 11, name: 'كانفا برو', price: 15, category: 'تصميم', image: '🎨', rating: 4.7, badge: 'عرض خاص', features: ['All Templates', 'Brand Kit', 'AI Design Tools'] },
  { id: 23, name: 'فري بيك بريميوم', price: 20, category: 'تصميم', image: '📦', rating: 4.6, features: ['Daily Downloads', 'Vectors & Photos', 'No Attribution'] },
];

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [allOrders, setAllOrders] = useState<Order[]>([]);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [adminRecords, setAdminRecords] = useState<Record<string, AdminRecord>>({});
  const [allP2PRequests, setAllP2PRequests] = useState<any[]>([]);
  const [editingBalanceUser, setEditingBalanceUser] = useState<UserProfile | null>(null);
  const [newBalanceInput, setNewBalanceInput] = useState<string>('');
  const [dynamicCategories, setDynamicCategories] = useState<Category[]>([]);
  const [giftCodes, setGiftCodes] = useState<GiftCode[]>([]);
  const [accountCategories, setAccountCategories] = useState<AccountCategory[]>([]);
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([]);
  const [allServiceRequests, setAllServiceRequests] = useState<ServiceRequest[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [isP2PModalOpen, setIsP2PModalOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(0);
  const [editingProduct, setEditingProduct] = useState<any>(null);
  const [sqlExportMode, setSqlExportMode] = useState<'products' | 'full' | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [editingGiftCode, setEditingGiftCode] = useState<Partial<GiftCode> | null>(null);
  const [editingAccountCat, setEditingAccountCat] = useState<Partial<AccountCategory> | null>(null);
  const [editingHeroSlide, setEditingHeroSlide] = useState<any>(null);
  const [selectedOrderChat, setSelectedOrderChat] = useState<Order | null>(null);
  const [selectedRequestChat, setSelectedRequestChat] = useState<ServiceRequest | null>(null);
  const [pendingChatAction, setPendingChatAction] = useState<(() => void) | null>(null);

  const handleOpenChatWithCheck = (action: () => void) => {
    if (profile && (!profile.phoneNumber || !profile.displayName)) {
      setPendingChatAction(() => action);
    } else {
      action();
    }
  };

  const [adminTab, setAdminTab] = useState('orders'); // orders, products, users, categories
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [activeSubL1, setActiveSubL1] = useState<string | null>(null);
  const [activeSubL2, setActiveSubL2] = useState<string | null>(null);
  const [isAdvancedFiltersOpen, setIsAdvancedFiltersOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [priceRange, setPriceRange] = useState<{ min: number | '', max: number | '' }>({ min: '', max: '' });
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [currentTab, setCurrentTab] = useState('home'); // home, shop, profile
  const [pushPermission, setPushPermission] = useState<NotificationPermission>(
    typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : 'default'
  );
  const initialNotifsLoaded = useRef(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [giftCodeInput, setGiftCodeInput] = useState('');
  const [giftAmount, setGiftAmount] = useState<number>(10);
  const [giftProcessing, setGiftProcessing] = useState(false);
  const [cart, setCart] = useState<{product: Product, quantity: number, selectedOption?: {name: string, price: number}}[]>([]);
  const [isAddingModalToCart, setIsAddingModalToCart] = useState(false);
  const cartSyncedRef = useRef(false);
  const lastSyncedCartRef = useRef<string>('[]');
  const rateToastShownRef = useRef(false);
  const catalogLoadingRef = useRef(false);
  const lastAuthUidRef = useRef<string | null | undefined>(undefined);
  const loadedAdminTabsRef = useRef<Set<string>>(new Set());
  const [isRefreshingAdmin, setIsRefreshingAdmin] = useState(false);

  const notifyRateLimit = useCallback(() => {
    if (!rateToastShownRef.current) {
      rateToastShownRef.current = true;
      toast.error('تم تجاوز حد الطلبات المؤقت لقاعدة البيانات، يرجى الانتظار قليلاً.');
      setTimeout(() => { rateToastShownRef.current = false; }, 30000);
    }
  }, []);

  const handleListenerError = (err: unknown, op: OperationType, path: string) => {
    if (isRateOrQuotaError(err)) {
      console.warn(`Firestore rate/quota limit reached on ${path}:`, err);
      notifyRateLimit();
      return;
    }
    handleFirestoreError(err, op, path);
  };

  const serializeCartForDb = (items: {product: Product, quantity: number, selectedOption?: {name: string, price: number}}[]) => {
    return items.map(item => {
      const imgUrl = typeof item.product.imageUrl === 'string' && !item.product.imageUrl.startsWith('data:') && item.product.imageUrl.length <= 1000
        ? item.product.imageUrl
        : '';
      const compactProduct = {
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        image: item.product.image || '📦',
        imageUrl: imgUrl,
        category: item.product.category || '',
        rating: item.product.rating ?? 5,
      };
      const cleaned: Record<string, any> = {
        product: compactProduct,
        quantity: item.quantity,
      };
      if (item.selectedOption !== undefined) {
        cleaned.selectedOption = {
          name: item.selectedOption.name,
          price: item.selectedOption.price,
        };
      }
      return cleaned;
    });
  };

  useEffect(() => {
    const uid = user?.uid;
    if (!uid || !cartSyncedRef.current) return;

    const dbCart = serializeCartForDb(cart);
    const serialized = JSON.stringify(dbCart);
    if (serialized === lastSyncedCartRef.current) return;

    const timer = setTimeout(() => {
      lastSyncedCartRef.current = serialized;
      updateDoc(doc(db, 'users', uid), { cart: dbCart }).catch((e) => {
        if (isRateOrQuotaError(e)) {
          console.warn('Cart sync rate-limited, will retry on next change.');
        } else {
          console.error(e);
        }
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, [cart, user?.uid]);

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const [runTour, setRunTour] = useState(() => {
    return localStorage.getItem('tourCompleted') !== 'true';
  });

  const tourSteps: Step[] = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
    
    // Filter steps based on whether they are available on mobile/desktop
    return [
      {
        target: '.tour-logo',
        content: 'مرحباً بك في Touskié! صفحتك الرئيسية.',
        disableBeacon: true,
        placement: 'bottom' as const,
      },
      {
        target: isMobile ? '.mobile-tour-search' : '.tour-search',
        content: 'يمكنك البحث عن ما تريد من خلال شريط البحث.',
        placement: 'bottom' as const,
      },
      // Theme switcher is hidden on mobile currently, so we skip it if on mobile
      ...(!isMobile ? [{
        target: '.tour-theme',
        content: 'تغيير المظهر (داكن أو فاتح) حسب رغبتك.',
        placement: 'bottom' as const,
      }] : []),
      {
        target: '.tour-cart',
        content: 'هنا قفتك (سلة المشتريات)، راجع ما أضفته بسهولة.',
        placement: 'bottom-start' as const,
      },
      {
        target: '.tour-login', // Desktop and mobile login use same class now!
        content: 'هذا فضاء حسابك، تنجم تسجل الدخول من هنا و تتابع طلبياتك.',
        placement: 'bottom' as const,
      },
      {
        target: isMobile ? '.tour-nav-shop.mobile-nav' : '.tour-nav-shop.desktop-nav',
        content: 'من هنا يمكنك تصفح الدكان وشراء احتياجاتك من خدمات وبطاقات.',
        placement: isMobile ? ('top' as const) : ('bottom' as const),
      }
    ];
  }, []);

  const handleJoyrideCallback = (data: EventData) => {
    const { status } = data;
    const finishedStatuses: string[] = [STATUS.FINISHED, STATUS.SKIPPED];
    
    if (finishedStatuses.includes(status)) {
      setRunTour(false);
      localStorage.setItem('tourCompleted', 'true');
    }
  };

  const [heroSlides, setHeroSlides] = useState<any[]>([
    {
      id: 'default-1',
      title: "Next - Gen \n Touskié Marketplace",
      subtitle: "اكتشف قوة البساطة والكفاءة مع منصتنا الرقمية الجديدة. مصممة لتبسيط اشتراكاتك الرقمية وتعزيز انتاجيتك.",
      emojis: ['✨', '🤖', '🎮', '🎵'],
      accent: 'from-red-600 to-rose-500',
      bg: 'bg-red-600/10',
      buttonText: 'تصفح الخدمات',
      link: 'shop'
    },
    {
      id: 'default-2',
      title: "Premium AI \n For Everyone",
      subtitle: "أقوى اشتراكات الذكاء الاصطناعي بين يديك. ChatGPT، Claude و غيرهم بأسعار خيالية و تفعيل فوري.",
      emojis: ['🧠', '⚡', '🤖', '🔍'],
      accent: 'from-red-600 to-red-700',
      bg: 'bg-red-600/10',
      buttonText: 'اكتشف الذكاء الاصطناعي',
      link: 'AI'
    },
    {
      id: 'default-3',
      title: "Extreme Gaming \n Top-ups",
      subtitle: "اشحن ألعابك المفضلة في ثواني. Free Fire, PUBG, PlayStation و غيرهم بأفضل سوم في تونس.",
      emojis: ['🎮', '🔥', '💎', '🎯'],
      accent: 'from-rose-600 to-red-700',
      bg: 'bg-rose-600/10',
      buttonText: 'شحن الألعاب',
      link: 'Games'
    }
  ]);

  const CATALOG_CACHE_TS_KEY = 'touskie_catalog_ts_v2';
  const CATALOG_CACHE_TTL_MS = 15 * 60 * 1000;

  const fetchCollectionSmart = useCallback(async (colName: string, maxLimit: number, preferCache: boolean) => {
    const q = query(collection(db, colName), limit(maxLimit));
    if (preferCache) {
      try {
        const cachedSnap = await getDocsFromCache(q);
        if (!cachedSnap.empty) {
          return cachedSnap;
        }
      } catch {
        // Cache miss — fall back to a single server read
      }
    }
    return await getDocs(q);
  }, []);

  const loadCatalog = useCallback(async (forceRefresh = false) => {
    if (catalogLoadingRef.current) return;
    catalogLoadingRef.current = true;

    let preferCache = false;
    if (!forceRefresh && typeof window !== 'undefined') {
      try {
        const ts = Number(localStorage.getItem(CATALOG_CACHE_TS_KEY) || 0);
        if (ts > 0 && Date.now() - ts < CATALOG_CACHE_TTL_MS) {
          preferCache = true;
        }
      } catch {}
    }

    let fetchedFromServer = false;

    const loadCats = async () => {
      try {
        const snapshot = await fetchCollectionSmart('categories', 200, preferCache);
        if (!snapshot.metadata.fromCache) fetchedFromServer = true;
        if (!snapshot.empty) {
          setDynamicCategories(snapshot.docs.map(d => d.data() as Category));
        } else {
          setDynamicCategories([
            { slug: 'ai', name: 'ذكاء اصطناعي', icon: '🤖', color: 'bg-red-500/10 text-red-600 dark:text-red-400', level: 0 },
            { slug: 'streaming', name: 'ستريمينغ', icon: '🎬', color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400', level: 0 },
            { slug: 'gaming', name: 'ألعاب', icon: '🎮', color: 'bg-red-600/10 text-red-600 dark:text-red-400', level: 0 },
            { slug: 'cards', name: 'كوارط', icon: '💳', color: 'bg-red-500/10 text-red-600 dark:text-red-400', level: 0 },
            { slug: 'software', name: 'برامج', icon: '💻', color: 'bg-rose-500/10 text-rose-600 dark:text-rose-400', level: 0 },
            { slug: 'design', name: 'تصميم', icon: '🎨', color: 'bg-red-500/10 text-red-600 dark:text-red-400', level: 0 },
          ]);
        }
      } catch (err) {
        if (isRateOrQuotaError(err)) {
          notifyRateLimit();
          throw err;
        }
        console.warn('Failed to load categories:', err);
      }
    };

    const loadAccountCats = async () => {
      try {
        const snapshot = await fetchCollectionSmart('accountCategories', 100, preferCache);
        if (!snapshot.metadata.fromCache) fetchedFromServer = true;
        if (!snapshot.empty) {
          setAccountCategories(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as AccountCategory)));
        } else {
          setAccountCategories([
            { id: 'netflix', title: 'حسابات نتفليكس', icon: 'Tv', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-500/10', count: 120, desc: 'حسابات بريميوم 4K خاصة ومشتركة', createdAt: new Date() },
            { id: 'games', title: 'حسابات ألعاب', icon: 'Gamepad2', color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/10', count: 85, desc: 'فالورانت، فري فاير، ببجي وغيرها', createdAt: new Date() },
            { id: 'spotify', title: 'حسابات سبوتيفاي', icon: 'Users', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-500/10', count: 40, desc: 'اشتراكات بريميوم فردية وعائلية', createdAt: new Date() },
            { id: 'chatgpt', title: 'حسابات شات جي بي تي', icon: 'Sparkles', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-500/10', count: 65, desc: 'حسابات بلس خاصة ومشتركة', createdAt: new Date() },
            { id: 'canva', title: 'حسابات كانفا', icon: 'Palette', color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500/10', count: 200, desc: 'كانفا برو بمدد مختلفة', createdAt: new Date() },
            { id: 'psn', title: 'حسابات بلايستيشن', icon: 'Monitor', color: 'text-red-600 dark:text-red-400', bg: 'bg-red-500/10', count: 30, desc: 'حسابات PSN بها ألعاب و بلص', createdAt: new Date() }
          ]);
        }
      } catch (err) {
        if (isRateOrQuotaError(err)) {
          notifyRateLimit();
          throw err;
        }
        console.warn('Failed to load accountCategories:', err);
      }
    };

    const loadHero = async () => {
      try {
        const snapshot = await fetchCollectionSmart('heroSlides', 20, preferCache);
        if (!snapshot.metadata.fromCache) fetchedFromServer = true;
        if (!snapshot.empty) {
          setHeroSlides(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as any)));
        }
      } catch (err) {
        if (isRateOrQuotaError(err)) {
          notifyRateLimit();
          throw err;
        }
        console.warn('Failed to load heroSlides:', err);
      }
    };

    const loadProductsList = async () => {
      try {
        const snapshot = await fetchCollectionSmart('products', 300, preferCache);
        if (!snapshot.metadata.fromCache) fetchedFromServer = true;
        if (!snapshot.empty) {
          const fetched = snapshot.docs.map(d => {
            const data = d.data() as Product;
            return {
              ...data,
              id: data.id !== undefined ? data.id : d.id
            };
          });
          setProducts(fetched.sort((a, b) => {
            const idA = typeof a.id === 'number' ? a.id : parseFloat(String(a.id)) || 0;
            const idB = typeof b.id === 'number' ? b.id : parseFloat(String(b.id)) || 0;
            return idA - idB;
          }));
        } else {
          setProducts(initialProducts);
        }
      } catch (err) {
        if (isRateOrQuotaError(err)) {
          notifyRateLimit();
          throw err;
        }
        console.warn('Failed to load products:', err);
      }
    };

    try {
      // Load sequentially (never 4 parallel bursts against Firestore Enterprise read limits)
      await loadCats();
      await loadAccountCats();
      await loadHero();
      await loadProductsList();

      if (fetchedFromServer && typeof window !== 'undefined') {
        try {
          localStorage.setItem(CATALOG_CACHE_TS_KEY, String(Date.now()));
        } catch {}
      }
    } catch {
      // Rate limit reached — stop remaining sequential requests to avoid worsening the burst
    } finally {
      catalogLoadingRef.current = false;
    }
  }, [fetchCollectionSmart, notifyRateLimit]);

  // Public Catalog one-time cached load (replaces 4 always-on onSnapshot listeners)
  useEffect(() => {
    loadCatalog(false);
  }, [loadCatalog]);

  // Auth & Current User Listeners
  useEffect(() => {
    let activeListeners: (() => void)[] = [];
    let cancelled = false;

    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      const nextUid = currentUser?.uid || null;
      if (lastAuthUidRef.current === nextUid) {
        return;
      }
      lastAuthUidRef.current = nextUid;

      activeListeners.forEach(unsub => unsub());
      activeListeners = [];
      cartSyncedRef.current = false;
      loadedAdminTabsRef.current.clear();

      setUser(currentUser);
      if (currentUser) {
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const [userDoc, adminDoc] = await Promise.all([
            getDoc(userDocRef),
            getDoc(doc(db, 'admins', currentUser.uid)).catch(() => null),
          ]);

          if (cancelled) return;

          const isBootstrappedSuperAdmin =
            currentUser.email === 'aminehasni20@gmail.com' && currentUser.emailVerified === true;
          const adminData = adminDoc && adminDoc.exists() ? adminDoc.data() : null;
          const isSuperAdminUser = isBootstrappedSuperAdmin || adminData?.role === 'superadmin';
          const isAdminUser = isSuperAdminUser || Boolean(adminDoc && adminDoc.exists());
          const userRole: UserRole = isSuperAdminUser ? 'superadmin' : isAdminUser ? 'admin' : 'user';

          if (!userDoc.exists()) {
            const newProfile: UserProfile = {
              userId: currentUser.uid,
              email: currentUser.email || '',
              displayName: currentUser.displayName || 'مستخدم Touskié',
              photoURL: currentUser.photoURL || '',
              balance: 0,
              cart: [],
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            };
            await setDoc(userDocRef, newProfile);
            lastSyncedCartRef.current = '[]';
            setProfile({
              ...newProfile,
              role: userRole,
              isAdmin: isAdminUser,
              isSuperAdmin: isSuperAdminUser,
            });
          } else {
            const data = userDoc.data() as UserProfile;
            if (data.cart && Array.isArray(data.cart)) {
              lastSyncedCartRef.current = JSON.stringify(serializeCartForDb(data.cart));
              setCart(data.cart);
            } else {
              lastSyncedCartRef.current = '[]';
            }
            setProfile({
              ...data,
              role: userRole,
              isAdmin: isAdminUser,
              isSuperAdmin: isSuperAdminUser,
            });
          }

          cartSyncedRef.current = true;

          // Profile Listener (role already resolved once above — no repeated getDoc on every update!)
          const unsubProfile = onSnapshot(userDocRef, (docSnap) => {
            if (docSnap.exists()) {
              const data = docSnap.data() as UserProfile;
              setProfile({
                ...data,
                role: userRole,
                isAdmin: isAdminUser,
                isSuperAdmin: isSuperAdminUser,
              });
            }
          }, (err) => handleListenerError(err, OperationType.GET, `users/${currentUser.uid}`));
          activeListeners.push(unsubProfile);

          // Notifications Listener (bounded)
          const userIdsToListen = isAdminUser ? ['admin', currentUser.uid] : [currentUser.uid];
          const notifQuery = query(
            collection(db, 'notifications'),
            where('userId', 'in', userIdsToListen),
            limit(30)
          );
          const unsubNotifs = onSnapshot(notifQuery, (snapshot) => {
            if (initialNotifsLoaded.current) {
              snapshot.docChanges().forEach((change) => {
                if (change.type === 'added') {
                  const notif = change.doc.data() as AppNotification;
                  if (!notif.isRead) {
                     if ('Notification' in window && Notification.permission === 'granted') {
                       new Notification(notif.title, { body: notif.message, icon: '/favicon.ico' });
                     }
                     toast.custom((t) => (
                       <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-panel text-fg border border-fg/10 rounded-2xl p-4 shadow-2xl flex items-start gap-3 pointer-events-auto w-80 max-w-[calc(100vw-2rem)]`} dir="rtl">
                         <div className="mt-0.5 bg-amber-500/20 text-amber-500 rounded-full p-1.5 shrink-0">
                           <Bell size={14} />
                         </div>
                         <div>
                           <h4 className="font-bold text-sm mb-1">{notif.title}</h4>
                           <p className="text-xs text-fg/60 leading-relaxed">{notif.message}</p>
                         </div>
                       </div>
                     ), { duration: 5000 });
                  }
                }
              });
            }
            initialNotifsLoaded.current = true;
            const fetchedNotifications = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as AppNotification));
            fetchedNotifications.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
            setNotifications(fetchedNotifications);
          }, (err) => handleListenerError(err, OperationType.LIST, 'notifications'));
          activeListeners.push(unsubNotifs);

          // User Orders Listener (bounded)
          const ordersQuery = query(
            collection(db, 'orders'),
            where('userId', '==', currentUser.uid),
            limit(50)
          );
          const unsubOrders = onSnapshot(ordersQuery, (snapshot) => {
            const fetchedOrders = snapshot.docs.map(d => ({ orderId: d.id, ...d.data() } as Order));
            fetchedOrders.sort((a, b) => {
              const dateA = a.createdAt?.seconds || 0;
              const dateB = b.createdAt?.seconds || 0;
              return dateB - dateA;
            });
            setOrders(fetchedOrders);
          }, (err) => handleListenerError(err, OperationType.LIST, 'orders'));
          activeListeners.push(unsubOrders);

          // User Service Requests Listener (bounded)
          const userRequestsQuery = query(
            collection(db, 'serviceRequests'),
            where('userId', '==', currentUser.uid),
            limit(50)
          );
          const unsubUserRequests = onSnapshot(userRequestsQuery, (snapshot) => {
            const fetched = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as ServiceRequest));
            fetched.sort((a, b) => {
              const dateA = a.createdAt?.seconds || 0;
              const dateB = b.createdAt?.seconds || 0;
              return dateB - dateA;
            });
            setServiceRequests(fetched);
          }, (err) => handleListenerError(err, OperationType.LIST, 'serviceRequests'));
          activeListeners.push(unsubUserRequests);

        } catch (error) {
          console.error("Setup error:", error);
          if (isRateOrQuotaError(error)) {
            notifyRateLimit();
          }
        }
      } else {
        setProfile(null);
        setOrders([]);
        setServiceRequests([]);
        setNotifications([]);
        setAllOrders([]);
        setAllUsers([]);
        setAdminRecords({});
        setGiftCodes([]);
        setAllServiceRequests([]);
        setAllP2PRequests([]);
      }
    });

    return () => {
      cancelled = true;
      unsubscribeAuth();
      activeListeners.forEach(unsub => unsub());
    };
  }, [notifyRateLimit]);

  // Lazy one-time Admin loader (replaces 6 simultaneous onSnapshot listeners)
  const loadAdminTabData = useCallback(async (tab: string, forceRefresh = false) => {
    if (!user?.uid || !profile?.isAdmin) return;
    if (!forceRefresh && loadedAdminTabsRef.current.has(tab)) return;

    const loadOrders = async () => {
      const snapshot = await getDocs(query(collection(db, 'orders'), limit(200)));
      const fetched = snapshot.docs.map(d => ({ orderId: d.id, ...d.data() } as Order));
      setAllOrders(fetched.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)));
    };

    const loadRequests = async () => {
      const snapshot = await getDocs(query(collection(db, 'serviceRequests'), limit(150)));
      const fetched = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as ServiceRequest));
      setAllServiceRequests(fetched.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)));
    };

    const loadUsersAndAdmins = async () => {
      const adminsSnap = await getDocs(query(collection(db, 'admins'), limit(100)));
      const map: Record<string, AdminRecord> = {};
      adminsSnap.docs.forEach((d) => {
        const rec = d.data();
        map[d.id] = {
          userId: d.id,
          email: rec.email || '',
          role: rec.role === 'superadmin' ? 'superadmin' : 'admin',
          assignedAt: rec.assignedAt,
          assignedBy: rec.assignedBy,
        };
      });
      setAdminRecords(map);

      const usersSnap = await getDocs(query(collection(db, 'users'), limit(200)));
      setAllUsers(usersSnap.docs.map(d => d.data() as UserProfile));
    };

    const loadGifts = async () => {
      const snapshot = await getDocs(query(collection(db, 'giftCodes'), limit(150)));
      setGiftCodes(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as GiftCode)));
    };

    const loadP2P = async () => {
      const snapshot = await getDocs(query(collection(db, 'p2pRequests'), limit(150)));
      const fetched = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as any));
      setAllP2PRequests(fetched.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)));
    };

    try {
      if (tab === 'orders') await loadOrders();
      else if (tab === 'requests') await loadRequests();
      else if (tab === 'users') await loadUsersAndAdmins();
      else if (tab === 'gifts') await loadGifts();
      else if (tab === 'p2p') await loadP2P();
      loadedAdminTabsRef.current.add(tab);
    } catch (err) {
      if (isRateOrQuotaError(err)) {
        notifyRateLimit();
      } else {
        handleFirestoreError(err, OperationType.LIST, `admin/${tab}`);
      }
    }
  }, [user?.uid, profile?.isAdmin, notifyRateLimit]);

  useEffect(() => {
    if (!user?.uid || !profile?.isAdmin || currentTab !== 'admin') return;
    loadAdminTabData(adminTab, false);
  }, [user?.uid, profile?.isAdmin, currentTab, adminTab, loadAdminTabData]);

  const handleRefreshAdmin = async () => {
    if (isRefreshingAdmin) return;
    setIsRefreshingAdmin(true);
    try {
      if (['products', 'categories', 'accounts', 'hero'].includes(adminTab)) {
        await loadCatalog(true);
      } else {
        await loadAdminTabData(adminTab, true);
      }
      toast.success('تم تحديث البيانات');
    } finally {
      setIsRefreshingAdmin(false);
    }
  };

  useEffect(() => {
    if (heroSlides.length === 0) return;
    const timer = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setCurrentTab('shop');
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleRedeemGiftCode = async () => {
    if (!user || !profile || !giftCodeInput.trim() || giftProcessing) return;
    setGiftProcessing(true);
    try {
      const q = query(collection(db, 'giftCodes'), where('code', '==', giftCodeInput.trim().toUpperCase()));
      const snap = await getDocs(q);
      if (snap.empty) {
        toast.error('كود غير صالح أو غير موجود.');
        setGiftProcessing(false);
        return;
      }
      const codeDoc = snap.docs[0];
      const codeData = codeDoc.data() as GiftCode;
      if (codeData.status !== 'active') {
        toast.error('هذا الكود تم استخدامه من قبل أو انتهت صلوحيته.');
        setGiftProcessing(false);
        return;
      }
      
      const val = codeData.value;
      const type = codeData.type || 'credit';

      if (type === 'credit') {
        await updateDoc(doc(db, 'users', user.uid), {
          balance: increment(val),
          updatedAt: serverTimestamp()
        });
        await addDoc(collection(db, 'transactions'), {
          userId: user.uid,
          amount: val,
          type: 'deposit',
          description: `استخدام كود هدية: ${codeData.code}`,
          createdAt: serverTimestamp()
        });
        toast.success(`مبروك! تم إضافة ${val} د.ت إلى حسابك.`);
      }

      await updateDoc(doc(db, 'giftCodes', codeDoc.id), {
        status: 'used',
        usedBy: user.uid
      });
      
      setGiftCodeInput('');
      
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, 'giftCodes');
    }
    setGiftProcessing(false);
  };

  const handleBuyGiftCard = async () => {
    if (!user || !profile) {
       handleLogin();
       return;
    }
    if (giftProcessing) return;
    if (profile.balance < giftAmount) {
      toast.error('رصيدك غير كافٍ. الرجاء شحن حسابك أولاً.');
      return;
    }
    setGiftProcessing(true);
    try {
      const newCodeStr = Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + 
                         Math.random().toString(36).substring(2, 6).toUpperCase() + '-' + 
                         Math.random().toString(36).substring(2, 6).toUpperCase();

      await addDoc(collection(db, 'giftCodes'), {
        code: newCodeStr,
        type: 'credit',
        value: giftAmount,
        status: 'active',
        createdAt: serverTimestamp()
      });

      await updateDoc(doc(db, 'users', user.uid), {
        balance: increment(-giftAmount),
        updatedAt: serverTimestamp()
      });

      await addDoc(collection(db, 'transactions'), {
        userId: user.uid,
        amount: -giftAmount,
        type: 'purchase',
        description: `شراء بطاقة هدية بقيمة ${giftAmount} د.ت`,
        createdAt: serverTimestamp()
      });

      toast.success(`تم شراء بطاقة الهدية بنجاح! احتفظ بالكود:\n\n${newCodeStr}`);

    } catch(e) {
      handleFirestoreError(e, OperationType.WRITE, 'giftCodes');
    }
    setGiftProcessing(false);
  };

  const handlePlaceOrder = async () => {
    if (!user || !profile) {
      handleLogin();
      return;
    }
    
    setIsProcessing(true);
    const toastId = toast.loading('جاري إنشاء الطلب...');
    try {
      // Create Order
      const orderData = {
        userId: user.uid,
        userEmail: user.email,
        items: cart.map(item => ({
          productId: item.product.id,
          name: item.selectedOption ? `${item.product.name} (${item.selectedOption.name})` : item.product.name,
          price: item.selectedOption?.price ?? item.product.price,
          quantity: item.quantity,
          image: item.product.image,
          imageUrl: item.product.imageUrl || ''
        })),
        total: cartTotal,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      const orderRef = await addDoc(collection(db, 'orders'), orderData);

      // Notify Admin
      try {
        await addDoc(collection(db, 'notifications'), {
          userId: 'admin',
          title: 'طلب جديد',
          message: `طلب جديد بقيمة ${cartTotal} د.ت من ${user.email || 'مستخدم'}`,
          isRead: false,
          link: 'admin-orders',
          createdAt: serverTimestamp(),
        });
        
        // Notify via WhatsApp (Backend Twilio endpoint)
        fetch('/api/notify-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: orderRef.id,
            customerName: user.email || 'مستخدم',
            totalAmount: cartTotal,
            items: cart.length
          })
        }).catch(err => console.error('WhatsApp notification error:', err));
        
      } catch (err) {
        console.error("Failed to notify admin", err);
      }

      setCart([]);
      setIsCartOpen(false);
      setCurrentTab('orders');
      
      toast.success('تم إنشاء الطلب بنجاح', { id: toastId });

      // Auto-open chat for the newly created order
      handleOpenChatWithCheck(() => setSelectedOrderChat({
        orderId: orderRef.id,
        ...orderData,
        createdAt: { toDate: () => new Date() } // Best-effort mock for instant UI
      } as any));

    } catch (error) {
      console.error(error);
      toast.error('حدث خطأ أثناء إنشاء الطلب', { id: toastId });
    } finally {
      setIsProcessing(false);
    }
  };

  const mockReviews = [
    { user: "محمد أمين", rating: 5, comment: "خدمة ممتازة و التوصيل في لحظة!", date: "منذ ساعتين" },
    { user: "سارة ب.", rating: 4, comment: "الاشتراك يخدم مريغل، شكرا Touskié.", date: "منذ يوم" },
    { user: "ياسين ك.", rating: 5, comment: "أحسن أسوام في تونس بصراحة.", date: "منذ 3 أيام" },
  ];

  const banners = [
    {
      id: 1,
      title: 'مرحبا بيك في Touskié',
      subtitle: 'أقوى العروض تستنى فيك',
      label: 'اكتشف المتجر',
      icon: '💎',
      color: 'from-red-600 to-rose-600',
      action: () => { setActiveCategory('الكل'); setCurrentTab('shop'); }
    },
    {
      id: 2,
      title: 'تخفيضات Gaming',
      subtitle: 'رمضان مبروك مع أقوى Packs',
      label: 'شوف العروض',
      icon: '🎮',
      color: 'from-rose-600 to-red-700',
      action: () => { setActiveCategory('ألعاب'); setCurrentTab('shop'); }
    },
    {
      id: 3,
      title: 'عروض حصرية',
      subtitle: 'أفضل الأسعار في السوق التونسية',
      label: 'اكتشف العروض',
      icon: '🔥',
      color: 'from-emerald-600 to-teal-600',
      action: () => setCurrentTab('shop')
    }
  ];

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => {
      const matchesCategory = activeCategory === 'الكل' || p.category?.trim() === activeCategory?.trim();
      const matchesSubL1 = !activeSubL1 || p.subCategoryL1 === activeSubL1;
      const matchesSubL2 = !activeSubL2 || p.subCategoryL2 === activeSubL2;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      const price = p.price;
      const matchesMinPrice = priceRange.min === '' || price >= (Number(priceRange.min) || 0);
      const matchesMaxPrice = priceRange.max === '' || price <= (Number(priceRange.max) || Infinity);

      return matchesCategory && matchesSubL1 && matchesSubL2 && matchesSearch && matchesMinPrice && matchesMaxPrice;
    });

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return result;
  }, [activeCategory, activeSubL1, activeSubL2, searchQuery, products, priceRange, sortBy]);

  const getEffectiveUserRole = (u: UserProfile): UserRole => {
    if (u.email === 'aminehasni20@gmail.com') return 'superadmin';
    const rec = adminRecords[u.userId];
    if (rec?.role === 'superadmin') return 'superadmin';
    if (rec || u.isAdmin) return 'admin';
    return 'user';
  };

  const enrichedUsers = useMemo(() => {
    return allUsers.map((u) => {
      const effectiveRole = getEffectiveUserRole(u);
      return {
        ...u,
        role: effectiveRole,
        isAdmin: effectiveRole === 'admin' || effectiveRole === 'superadmin',
        isSuperAdmin: effectiveRole === 'superadmin',
      };
    });
  }, [allUsers, adminRecords]);

  const filteredUsers = useMemo(() => {
    return enrichedUsers.filter(u => 
      u.email.toLowerCase().includes(userSearchQuery.toLowerCase()) || 
      u.displayName.toLowerCase().includes(userSearchQuery.toLowerCase())
    );
  }, [enrichedUsers, userSearchQuery]);

  const addToCart = (product: Product, option?: {name: string, price: number}) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.selectedOption?.name === (option?.name));
      if (existing) {
        return prev.map(item => (item.product.id === product.id && item.selectedOption?.name === option?.name) ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1, selectedOption: option }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string | number, optionName?: string) => {
    setCart(prev => prev.filter(item => !(item.product.id === id && item.selectedOption?.name === optionName)));
  };

  const updateQuantity = (id: string | number, optionName: string | undefined, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === id && item.selectedOption?.name === optionName) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const handleReorder = (order: Order) => {
    const newCartItems: {product: Product, quantity: number, selectedOption?: {name: string, price: number}}[] = [];
    
    order.items.forEach(orderItem => {
      const product = products.find(p => p.id === orderItem.productId);
      if (product) {
        let selectedOption = undefined;
        if (product.options && product.options.length > 0) {
          selectedOption = product.options.find(opt => orderItem.name.includes(opt.name) && opt.price === orderItem.price);
        }
        newCartItems.push({ product, quantity: orderItem.quantity, selectedOption });
      }
    });

    if (newCartItems.length > 0) {
      setCart(prev => {
        // filter out items that are already in the cart with the same options, or just add them.
        // For simplicity, we just add them
        const updatedCart = [...prev];
        newCartItems.forEach(newItem => {
          const existing = updatedCart.find(item => item.product.id === newItem.product.id && item.selectedOption?.name === newItem.selectedOption?.name);
          if (existing) {
            existing.quantity += newItem.quantity;
          } else {
            updatedCart.push(newItem);
          }
        });
        return updatedCart;
      });
      toast.success('تمت إضافة منتجات الطلب إلى السلة');
      setIsCartOpen(true);
    } else {
      toast.error('عذراً، المنتجات غير متوفرة حالياً');
    }
  };

  const cartTotal = cart.reduce((acc, item) => acc + ((item.selectedOption?.price ?? item.product.price) * item.quantity), 0);
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const baseNavItems = [
    { id: 'home', label: 'الإستقبال', icon: Home },
    { id: 'shop', label: 'البوتيك', icon: ShoppingBag, badge: 'جديد' },
    { id: 'accounts', label: 'حسابات', icon: Users, badge: 'جديد' },
    { id: 'gift', label: 'كادو', icon: Gift },
    { id: 'contact', label: 'تواصل', icon: Mail },
    { id: 'faq', label: 'الأسئلة', icon: HelpCircle },
  ];

  const navItems = profile?.isAdmin 
    ? [...baseNavItems, { id: 'admin', label: 'الإدارة', icon: Shield }]
    : baseNavItems;

  return (
    <div className="min-h-screen bg-bg text-fg font-sans selection:bg-red-500/25 overflow-x-clip pb-20 lg:pb-0 transition-colors duration-300" dir="rtl">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-red-600/8 dark:bg-red-600/12 blur-[120px] rounded-full opacity-60 dark:opacity-100" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-rose-600/8 dark:bg-rose-600/15 blur-[120px] rounded-full opacity-60 dark:opacity-100" />
        <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      </div>
      
      <Joyride
        steps={tourSteps}
        run={runTour}
        continuous
        onEvent={handleJoyrideCallback}
        locale={{
          back: 'السابق',
          close: 'إغلاق',
          last: 'إنهاء',
          next: 'التالي',
          skip: 'تخطي',
        }}
        options={{
          arrowColor: isDarkMode ? '#141418' : '#ffffff',
          backgroundColor: isDarkMode ? '#141418' : '#ffffff',
          primaryColor: '#dc2626',
          textColor: isDarkMode ? '#ffffff' : '#111827',
          zIndex: 1000,
          showProgress: true,
          buttons: ['back', 'close', 'primary', 'skip']
        }}
        styles={{
          tooltip: {
            borderRadius: '24px',
            fontFamily: 'inherit',
          },
          buttonPrimary: {
            borderRadius: '12px',
            padding: '8px 16px',
            fontWeight: 'bold',
          },
          buttonBack: {
            marginRight: 'auto',
          },
        }}
      />

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-panel border-l border-fg/5 z-[70] shadow-2xl p-4 sm:p-6 pb-safe flex flex-col"
            >
              <div className="flex items-center justify-between mb-5 sm:mb-8">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="text-red-600 dark:text-red-500" />
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight tabular-nums">قفّتك ({cartCount})</h2>
                </div>
                <button onClick={() => setIsCartOpen(false)} aria-label="إغلاق السلة" className="w-11 h-11 flex items-center justify-center hover:bg-fg/5 rounded-full transition-colors"><X size={22} /></button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 sm:space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 sm:p-12">
                    <div className="w-20 h-20 bg-red-600/10 rounded-full flex items-center justify-center mb-6">
                      <ShoppingBag size={40} className="text-red-500/40" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">قفّتك فارغة</h3>
                    <p className="text-sm text-fg/40 mb-8">أعمل طلّة على المتجر و عبي قفتك بأقوى العروض !</p>
                    <button onClick={() => setIsCartOpen(false)} className="px-8 py-3 min-h-[44px] bg-red-600 text-white font-semibold rounded-full hover:bg-red-700 transition-colors">الحانوت</button>
                  </div>
                ) : (
                  cart.map((item, idx) => (
                    <div key={`${item.product.id}-${idx}`} className="flex gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-fg/5 border border-fg/5 group">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 bg-fg/10 rounded-xl flex items-center justify-center text-2xl sm:text-3xl shrink-0 overflow-hidden">
                        {item.product.imageUrl ? (
                          <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
                        ) : (
                          item.product.image
                        )}
                      </div>
                      <div className="flex-1 w-full overflow-hidden">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className="font-semibold text-sm tracking-tight leading-tight truncate">
                            {item.product.name}
                            {item.selectedOption && <span className="block text-[10px] text-fg/50 font-normal mt-1">{item.selectedOption.name}</span>}
                          </h4>
                          <button onClick={() => removeFromCart(item.product.id, item.selectedOption?.name)} aria-label="حذف المنتج" className="w-8 h-8 flex items-center justify-center text-fg/30 hover:text-red-500 transition-colors shrink-0"><Trash2 size={16} /></button>
                        </div>
                        <p className="text-red-600 dark:text-red-400 font-bold mt-1 text-base sm:text-lg tabular-nums">{item.selectedOption?.price ?? item.product.price} DT</p>
                        <div className="flex items-center gap-3 mt-2.5">
                          <div className="flex items-center gap-1.5 bg-fg/5 rounded-xl p-1">
                            <button onClick={() => updateQuantity(item.product.id, item.selectedOption?.name, -1)} aria-label="نقص الكمية" className="w-8 h-8 flex items-center justify-center hover:bg-fg/10 rounded-lg active:scale-95 transition-all"><Minus size={14} /></button>
                            <span className="w-6 text-center text-xs font-bold tabular-nums">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.product.id, item.selectedOption?.name, 1)} aria-label="زيادة الكمية" className="w-8 h-8 flex items-center justify-center hover:bg-fg/10 rounded-lg active:scale-95 transition-all"><Plus size={14} /></button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="mt-4 sm:mt-8 pt-4 sm:pt-6 border-t border-fg/5 space-y-3 sm:space-y-4">
                  <div className="flex justify-between text-sm text-fg/40 tabular-nums">
                    <span>المجموع</span>
                    <span>{cartTotal} DT</span>
                  </div>
                  <div className="flex justify-between items-center text-2xl sm:text-3xl font-bold tabular-nums">
                    <span>الكل</span>
                    <span className="text-red-600 dark:text-red-400">{cartTotal} DT</span>
                  </div>
                  <button 
                    onClick={handlePlaceOrder}
                    disabled={isProcessing}
                    className="w-full py-4 sm:py-5 min-h-[48px] bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold tracking-wide rounded-2xl hover:brightness-110 shadow-[0_12px_32px_-8px_rgba(220,38,38,0.45)] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-95"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 size={22} className="animate-spin" />
                        <span>جاري المعالجة...</span>
                      </>
                    ) : 'تعدّى للدفع'}
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <header className="fixed top-0 left-0 right-0 z-50 border-b border-fg/[0.08] bg-panel/85 backdrop-blur-2xl shadow-[0_4px_30px_-12px_rgba(0,0,0,0.08)] dark:shadow-[0_10px_32px_-12px_rgba(0,0,0,0.55)] transition-all duration-300 pt-safe">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-2 lg:gap-4">
          {/* Right Section (RTL start): Brand Logo */}
          <div className="flex items-center justify-start shrink-0">
            <div className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer tour-logo shrink-0" onClick={() => setCurrentTab('home')}>
              <TouskieLogo className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 shadow-sm rounded-xl" />
              <div className="flex flex-col leading-none">
                <span className="text-base sm:text-xl font-black tracking-tighter text-fg whitespace-nowrap">Touskié</span>
              </div>
            </div>
          </div>

          {/* Center Section: All-Visible Architectural Desktop Navigation Dock */}
          <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center justify-center shrink-0">
            <div className="inline-flex items-center gap-0.5 2xl:gap-1 p-1 rounded-2xl bg-fg/[0.04] dark:bg-white/[0.04] border border-fg/[0.08] dark:border-white/[0.08] shadow-inner">
              {navItems.map(item => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentTab(item.id)}
                    className={`tour-nav-${item.id} desktop-nav relative flex items-center justify-center gap-1.5 2xl:gap-2 px-2.5 2xl:px-3.5 py-2 rounded-xl text-[13px] 2xl:text-sm font-bold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer select-none ${
                      isActive
                        ? 'text-white'
                        : 'text-fg/70 hover:text-red-600 dark:hover:text-white hover:bg-fg/[0.04]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="desktop-nav-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 shadow-[0_6px_18px_-4px_rgba(220,38,38,0.48)]"
                      />
                    )}
                    <item.icon
                      size={15}
                      strokeWidth={isActive ? 2.4 : 2}
                      className={`relative z-10 shrink-0 transition-transform duration-200 ${
                        isActive ? 'text-white scale-105' : ''
                      }`}
                    />
                    <span className="relative z-10 whitespace-nowrap">{item.label}</span>
                    {item.badge && (
                      <span
                        title={item.badge}
                        aria-label={item.badge}
                        className={`relative z-10 w-1.5 h-1.5 rounded-full shrink-0 ${
                          isActive ? 'bg-white ring-2 ring-white/40' : 'bg-red-600 ring-2 ring-red-500/20'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Left Section (RTL end): Search & Actions */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
            {/* Search: Full inline input at xl+, compact toggle trigger at lg so nav items never squeeze */}
            <div className="hidden lg:flex items-center shrink-0 tour-search">
              <div className="hidden xl:block relative w-40 2xl:w-56 group text-right">
                <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-fg/35 group-focus-within:text-red-600 dark:group-focus-within:text-red-400 transition-colors" />
                <input
                  type="text"
                  placeholder="بحث..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-fg/[0.04] border border-fg/10 rounded-xl py-2 pr-8 pl-7 text-xs font-medium outline-none focus:border-red-500/60 focus:bg-fg/[0.07] transition-all placeholder:text-fg/35 text-right"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="مسح البحث"
                    className="absolute left-2 top-1/2 -translate-y-1/2 text-fg/40 hover:text-fg transition-colors"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>
              <button
                onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                aria-label="بحث"
                className={`xl:hidden w-10 h-10 flex items-center justify-center rounded-xl border transition-all active:scale-95 ${
                  isMobileSearchOpen
                    ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-600/25'
                    : 'bg-fg/5 border-fg/10 hover:bg-fg/10 text-fg/80'
                }`}
              >
                {isMobileSearchOpen ? <X size={17} /> : <Search size={17} />}
              </button>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              {!user ? (
                <button
                  onClick={handleLogin}
                  className="tour-login flex items-center justify-center gap-1.5 px-3 sm:px-3.5 min-h-[40px] sm:min-h-[42px] bg-red-600 text-white text-xs font-bold rounded-xl hover:bg-red-700 shadow-md shadow-red-600/20 transition-all active:scale-95 whitespace-nowrap"
                >
                  <LogIn size={16} />
                  <span className="hidden sm:inline">دخول</span>
                </button>
              ) : (
                <button
                  onClick={() => setCurrentTab('profile')}
                  className="tour-login flex items-center justify-center gap-1.5 px-2 sm:px-2.5 min-h-[40px] sm:min-h-[42px] bg-fg/5 border border-fg/10 text-fg text-xs font-bold rounded-xl hover:bg-fg/10 transition-all active:scale-95 shrink-0"
                  aria-label="حسابي"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="" className="w-6 h-6 rounded-full object-cover shrink-0" />
                  ) : (
                    <UserCircle size={18} />
                  )}
                  <span className="hidden md:block lg:hidden xl:block whitespace-nowrap overflow-hidden text-ellipsis max-w-[72px]">
                    {profile?.displayName || 'حسابي'}
                  </span>
                </button>
              )}

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 bg-fg/5 border border-fg/10 rounded-xl hover:bg-fg/10 transition-all group tour-theme active:scale-95"
                  title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  aria-label={isDarkMode ? 'الوضع النهاري' : 'الوضع الليلي'}
                >
                  {isDarkMode ? (
                    <Sun size={17} className="text-white group-hover:scale-110 transition-transform" />
                  ) : (
                    <Moon size={17} className="text-red-600 group-hover:scale-110 transition-transform" />
                  )}
                </button>

                {user && (
                  <div className="relative">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsNotificationsOpen(!isNotificationsOpen);
                      }}
                      aria-label="الإشعارات"
                      className={`w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center border border-fg/10 rounded-xl transition-all relative group active:scale-95 ${isNotificationsOpen ? 'bg-red-600 text-white shadow-lg shadow-red-600/25 border-red-600' : 'bg-fg/5 text-fg hover:bg-fg/10'}`}
                    >
                      <Bell size={17} className="group-hover:scale-110 transition-transform" />
                      {notifications.filter(n => !n.isRead).length > 0 && (
                        <span className={`absolute -top-1 -right-1 w-4 h-4 text-[9px] font-black rounded-full flex items-center justify-center border-2 shadow-lg tabular-nums ${isNotificationsOpen ? 'bg-white text-red-600 border-red-600' : 'bg-red-600 text-white border-bg'}`}>
                          {notifications.filter(n => !n.isRead).length}
                        </span>
                      )}
                    </button>

                    <AnimatePresence>
                      {isNotificationsOpen && (
                        <>
                          {/* Close backdrop */}
                          <div
                            className="fixed inset-0 z-40"
                            onClick={() => setIsNotificationsOpen(false)}
                          />
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.96 }}
                            className="fixed inset-x-3 top-[68px] sm:absolute sm:inset-x-auto sm:left-0 sm:top-full sm:mt-3 sm:w-80 bg-panel border-fg/10 border rounded-3xl shadow-2xl overflow-hidden z-50 text-right"
                            dir="rtl"
                          >
                            <div className="p-4 border-b border-fg/10 flex flex-col gap-3 bg-fg/[0.02]">
                              <div className="flex items-center justify-between">
                                <h3 className="font-bold">الإشعارات</h3>
                                {notifications.filter(n => !n.isRead).length > 0 && (
                                  <button
                                    onClick={async () => {
                                      try {
                                        const unread = notifications.filter(n => !n.isRead);
                                        for (const notif of unread) {
                                          await updateDoc(doc(db, 'notifications', notif.id!), { isRead: true });
                                        }
                                      } catch (err) {
                                        console.error(err);
                                      }
                                    }}
                                    className="text-[11px] text-red-600 dark:text-red-400 hover:bg-red-500/10 px-2.5 py-1.5 rounded-lg font-bold transition-colors flex items-center gap-1"
                                  >
                                    <Check size={12} /> تحديد الكل كمقروء
                                  </button>
                                )}
                              </div>
                              {pushPermission === 'default' && (
                                <button
                                  onClick={async () => {
                                    if (!('Notification' in window)) {
                                      toast.error('متصفحك لا يدعم الإشعارات');
                                      return;
                                    }
                                    if (window.self !== window.top) {
                                      toast.error('يرجى فتح التطبيق في نافذة جديدة (Open in New Tab) لتفعيل الإشعارات، لأن المتصفح يمنعها داخل الإطار (iframe).');
                                      return;
                                    }
                                    try {
                                      const perm = await Notification.requestPermission();
                                      setPushPermission(perm);
                                      if (perm === 'granted') {
                                        if (messaging && 'serviceWorker' in navigator) {
                                          try {
                                            const registration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', { scope: '/' });
                                            const currentToken = await getToken(messaging, {
                                              vapidKey: 'BKJvtKHXnyH22U7AIobhIc7y7oqBipfUOWhcbjK7dCqqKZH4OLLYqkA_5XY9LkMqnJBlpvTa0a3EMYhK9_n_IV8',
                                              serviceWorkerRegistration: registration
                                            });
                                            if (currentToken && user) await updateDoc(doc(db, 'users', user.uid), { fcmToken: currentToken });
                                            onMessage(messaging, (payload) => {
                                              new Notification(payload.notification?.title || '', { body: payload.notification?.body });
                                            });
                                            console.log('Push notification is configured!', currentToken);
                                          } catch (err) {
                                            console.error('Service worker or FCM token error:', err);
                                          }
                                        }

                                        new Notification('تم التفعيل', { body: 'الإشعارات مفعلة' });
                                      }
                                    } catch (err) {
                                      Notification.requestPermission((perm) => {
                                        setPushPermission(perm);
                                        if (perm === 'granted') new Notification('تم التفعيل', { body: 'الإشعارات مفعلة' });
                                      });
                                    }
                                  }}
                                  className="w-full py-2.5 bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-600 hover:text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-2"
                                >
                                  <Bell size={14} />
                                  تفعيل إشعارات المتصفح
                                </button>
                              )}
                            </div>
                            <div className="max-h-[60vh] sm:max-h-80 overflow-y-auto no-scrollbar">
                              {notifications.length === 0 ? (
                                <div className="p-8 text-center text-fg/40 text-sm">
                                  لا توجد إشعارات حاليا
                                </div>
                              ) : (
                                notifications.map((notif) => (
                                  <div
                                    key={notif.id}
                                    onClick={async () => {
                                      if (!notif.isRead) {
                                        try {
                                          await updateDoc(doc(db, 'notifications', notif.id!), { isRead: true });
                                        } catch (err) {}
                                      }
                                      setIsNotificationsOpen(false);
                                      if (notif.link) {
                                        if (notif.link.startsWith('admin-')) {
                                          setCurrentTab('admin');
                                          setAdminTab(notif.link.replace('admin-', ''));
                                        } else {
                                          setCurrentTab(notif.link);
                                        }
                                      }
                                    }}
                                    className={`p-4 border-b border-fg/5 hover:bg-fg/5 transition-colors cursor-pointer flex gap-3 ${!notif.isRead ? 'bg-red-500/[0.03]' : ''}`}
                                  >
                                    <div className={`w-2 h-2 mt-1.5 shrink-0 rounded-full ${!notif.isRead ? 'bg-red-600' : 'bg-transparent'}`} />
                                    <div>
                                      <h4 className={`text-sm ${!notif.isRead ? 'font-bold' : 'font-medium text-fg/80'}`}>{notif.title}</h4>
                                      <p className="text-xs text-fg/60 mt-1 line-clamp-2">{notif.message}</p>
                                      <span className="text-[10px] text-fg/40 mt-2 block font-mono">
                                        {notif.createdAt?.seconds ? new Date(notif.createdAt.seconds * 1000).toLocaleDateString('ar-TN', { hour: 'numeric', minute: 'numeric' }) : 'الآن'}
                                      </span>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                <button
                  onClick={() => setIsCartOpen(true)}
                  aria-label="السلة"
                  className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center bg-fg/5 border border-fg/10 rounded-xl hover:bg-fg/10 transition-all relative group tour-cart active:scale-95"
                >
                  <ShoppingBag size={17} className="text-fg group-hover:scale-110 transition-transform" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-bg shadow-lg tabular-nums">
                      {cartCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                  aria-label="بحث"
                  className={`w-10 h-10 lg:hidden flex items-center justify-center rounded-xl border transition-colors mobile-tour-search active:scale-95 ${
                    isMobileSearchOpen ? 'bg-red-600 text-white border-red-600' : 'bg-fg/5 border-fg/10 hover:bg-fg/10 text-fg/80'
                  }`}
                >
                  {isMobileSearchOpen ? <X size={18} /> : <Search size={18} />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Search Input (Mobile/Tablet + Compact lg Desktop) */}
        <AnimatePresence>
          {isMobileSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="xl:hidden border-t border-fg/5 bg-panel/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="max-w-3xl mx-auto p-3 relative flex items-center gap-2">
                <div className="relative flex-1">
                  <Search size={17} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-fg/35" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="على شنوا تلوج؟"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (currentTab !== 'shop' && e.target.value.trim()) setCurrentTab('shop');
                    }}
                    className="w-full min-h-[44px] bg-fg/[0.04] border border-fg/10 rounded-2xl py-2.5 pr-10 pl-10 text-sm outline-none focus:border-red-500/50 focus:bg-fg/[0.07] transition-all placeholder:text-fg/30 text-right"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      aria-label="مسح البحث"
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-fg/40 hover:text-fg rounded-full"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile & Tablet Floating Pro Dock Navigation (All Items 100% Visible) */}
      <nav aria-label="التنقل الرئيسي" className="lg:hidden fixed bottom-0 inset-x-0 z-50 px-2 sm:px-4 pb-safe pointer-events-none">
        <div className="pointer-events-auto mx-auto max-w-xl mb-1.5 sm:mb-2 rounded-[22px] bg-panel/95 dark:bg-zinc-950/92 backdrop-blur-2xl border border-fg/10 dark:border-white/12 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.22)] dark:shadow-[0_16px_48px_-8px_rgba(0,0,0,0.75)] p-1">
          <div className={`grid ${navItems.length >= 7 ? 'grid-cols-7' : 'grid-cols-6'} gap-0.5 items-stretch`}>
            {navItems.map(item => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`tour-nav-${item.id} mobile-nav relative min-w-0 min-h-[50px] sm:min-h-[54px] flex flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 rounded-2xl transition-colors duration-200 active:scale-95 select-none ${
                    isActive
                      ? 'text-white'
                      : 'text-fg/65 hover:text-red-600 dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="mobile-nav-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-gradient-to-b from-red-600 to-rose-600 shadow-[0_6px_16px_-4px_rgba(220,38,38,0.48)]"
                    />
                  )}
                  <div className="relative z-10">
                    <item.icon
                      size={18}
                      strokeWidth={isActive ? 2.4 : 1.9}
                      className={`transition-transform duration-200 ${isActive ? 'scale-105 text-white' : ''}`}
                    />
                    {item.badge && (
                      <span
                        className={`absolute -top-0.5 -left-1.5 w-1.5 h-1.5 rounded-full ring-2 ${
                          isActive ? 'bg-white ring-red-600' : 'bg-red-600 ring-panel'
                        }`}
                        aria-label={item.badge}
                      />
                    )}
                  </div>
                  <span className={`relative z-10 text-[10px] min-[390px]:text-[11px] sm:text-xs leading-none tracking-tight whitespace-nowrap truncate max-w-full ${isActive ? 'font-black text-white' : 'font-semibold'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <main className="pt-20 sm:pt-24 lg:pt-28 pb-24 lg:pb-16">
        <AnimatePresence mode="wait">
          {currentTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8 md:py-12"
            >
              {/* Hero Section */}
              <div className="relative overflow-hidden bg-gradient-to-br from-red-600/12 via-white to-rose-600/12 dark:from-red-600/20 dark:via-zinc-950 dark:to-rose-700/20 border border-red-500/15 rounded-3xl sm:rounded-[3rem] p-5 sm:p-10 md:p-12 mb-6 sm:mb-14 text-center shadow-sm">
                <div className="absolute top-0 left-0 w-full h-full -z-10 blur-[80px] opacity-25">
                  <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-600 rounded-full" />
                  <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-rose-500 rounded-full" />
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col items-center"
                >
                  <TouskieLogo className="w-16 h-16 sm:w-24 sm:h-24 mb-4 sm:mb-8 rounded-2xl shadow-xl shadow-red-600/20" />
                  <span className="inline-block px-4 py-1.5 rounded-full bg-red-600/10 border border-red-600/20 text-red-600 dark:text-red-400 text-[11px] sm:text-xs font-black uppercase mb-4 sm:mb-6 tracking-widest">
                    مرحباً بك في Touskié
                  </span>
                  <h1 className="text-3xl sm:text-5xl md:text-7xl font-black mb-4 sm:mb-6 md:mb-8 leading-[1.15]">
                    وجهتك الأولى لجميع <br className="hidden sm:inline" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">الإشتراكات الرقمية</span>
                  </h1>
                  <p className="text-sm sm:text-lg md:text-xl text-fg/60 mb-6 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
                    استمتع بأفضل الأسعار وأسرع خدمة في تونس مع Touskié. نوفر لك جميع بطاقات الهدايا، اشتراكات البث، وألعاب الفيديو بجودة عالية وضمان كامل.
                  </p>
                  
                  <div className="flex flex-wrap items-center justify-center gap-4 w-full sm:w-auto">
                    <button 
                      onClick={() => setCurrentTab('shop')}
                      className="w-full sm:w-auto min-h-[48px] px-8 sm:px-10 py-4 sm:py-5 bg-red-600 text-white font-black rounded-2xl hover:bg-red-700 transition-all active:scale-95 text-base sm:text-lg shadow-[0_20px_40px_-15px_rgba(220,38,38,0.45)]"
                    >
                      تسوق الآن
                    </button>
                  </div>
                </motion.div>
              </div>

              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 mb-8 sm:mb-20 text-right">
                {[
                  {
                    icon: Zap,
                    title: "تسليم فوري",
                    desc: "توصل بالكود متاعك في اللحظة بعد ما يكمل الدفع. ما تستنى حد.",
                    color: "text-red-600 dark:text-red-400",
                    bg: "bg-red-600/10"
                  },
                  {
                    icon: ShieldCheck,
                    title: "حماية كاملة",
                    desc: "جميع معاملاتك و بياناتك محمية بأعلى معايير الأمان العالمية.",
                    color: "text-red-600 dark:text-red-400",
                    bg: "bg-red-600/10"
                  },
                  {
                    icon: MessageCircle,
                    title: "دعم 24/7",
                    desc: "فريقنا موجود ديما باش يعاونك في أي وقت و يجاوب على كل استفساراتك.",
                    color: "text-red-600 dark:text-red-400",
                    bg: "bg-red-600/10"
                  }
                ].map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="p-5 sm:p-8 bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[2.5rem] hover:bg-fg/[0.04] transition-all group flex md:block items-start gap-4"
                  >
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 ${feature.bg} rounded-2xl flex items-center justify-center shrink-0 md:mb-6 group-hover:scale-110 transition-transform`}>
                      <feature.icon className={feature.color} size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-3">{feature.title}</h3>
                      <p className="text-xs sm:text-base text-fg/50 leading-relaxed">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stats Section */}
              <div className="bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[3rem] p-6 sm:p-12 mb-10 sm:mb-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8">
                  {[
                    { label: "مستخدم نشط", value: "+10K" },
                    { label: "بطاقة رقمية", value: "500+" },
                    { label: "تقييم إيجابي", value: "4.9/5" },
                    { label: "عملية ناجحة", value: "+50K" }
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <p className="text-2xl sm:text-3xl md:text-4xl font-black text-fg mb-1 sm:mb-2 tabular-nums">{stat.value}</p>
                      <p className="text-[11px] sm:text-xs text-fg/40 font-bold uppercase tracking-wider">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Methods Section */}
              <div className="mb-12 sm:mb-20">
                <div className="text-center mb-6 sm:mb-12">
                  <h2 className="text-2xl sm:text-4xl font-black mb-2 sm:mb-4">طرق الدفع المتوفرة</h2>
                  <p className="text-sm sm:text-base text-fg/40 max-w-2xl mx-auto tracking-tight">نوفروولك برشا طرق باش تسهلك عملية الشراء و تخلص كيف ما تحب.</p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-6">
                  {[
                    { name: 'PayPal', label: 'PAYPAL', color: 'bg-fg/5 hover:border-[#009CDE]/30' },
                    { name: 'D17', label: 'D17', color: 'bg-fg/5 hover:border-amber-500/30' },
                    { name: 'Ooredoo', label: 'OOREDOO', color: 'bg-fg/5 hover:border-red-500/30' },
                    { name: 'Flouci', label: 'FLOUCI', color: 'bg-fg/5 hover:border-orange-500/30' },
                    { name: 'Binance Pay', label: 'BINANCE PAY', color: 'bg-fg/5 hover:border-amber-400/30' }
                  ].map((method) => (
                    <motion.div 
                      key={method.name} 
                      whileHover={{ y: -6, scale: 1.02 }}
                      className={`p-5 sm:p-8 lg:p-10 rounded-3xl sm:rounded-[2.5rem] ${method.color} border border-fg/5 flex flex-col items-center justify-center gap-3 sm:gap-6 group cursor-default transition-all hover:bg-fg/10 last:col-span-2 sm:last:col-span-1`}
                    >
                      <div className="w-full h-14 sm:h-20 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <PaymentMethodLogo name={method.name} />
                      </div>
                      <span className="font-black text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] text-fg/40 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors uppercase">{method.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Featured Products Section on Home */}
              <div className="mb-12 sm:mb-20">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-12">
                   <div>
                      <h2 className="text-2xl sm:text-4xl font-black mb-1 sm:mb-2">الأكثر مبيعاً</h2>
                      <p className="text-xs sm:text-base text-fg/40">اشهر الخدمات اللي يستعملوا فيها التوانسة توة.</p>
                   </div>
                   <button 
                     onClick={() => setCurrentTab('shop')}
                     className="px-4 sm:px-6 py-2.5 sm:py-3 min-h-[40px] bg-fg/5 hover:bg-fg/10 text-fg text-xs sm:text-sm font-bold rounded-xl sm:rounded-2xl flex items-center gap-2 transition-all"
                   >
                     مشاهدة الكل <ArrowLeft size={16} />
                   </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 grid-flow-dense">
                   {products.slice(0, 4).map((product, idx) => (
                      <ProductCardItem 
                        key={product.id} 
                        product={product} 
                        index={idx}
                        onClick={() => { setSelectedProduct(product); setSelectedOptionIndex(0); }}
                        onAddCart={(e) => {
                          e.stopPropagation();
                          addToCart(product, product.options?.[0]);
                        }}
                      />
                   ))}
                </div>
              </div>
            </motion.div>
          )}

          {currentTab === 'shop' && (
            <motion.div
              key="shop"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="max-w-7xl mx-auto"
            >
              {/* Modern SaaS Hero Section - Carousel Version */}
              <section className="relative pt-8 pb-12 sm:pt-16 sm:pb-24 px-3 sm:px-4 overflow-hidden min-h-[50vh] sm:min-h-[70vh] flex items-center justify-center mb-8 sm:mb-16">
                {/* Background Decorative Elements - Dynamic based on slide */}
                <AnimatePresence mode="wait">
                  <motion.div 
                    key={activeSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={`absolute inset-0 -z-10 bg-cover bg-center ${!heroSlides[activeSlide]?.imageUrl ? heroSlides[activeSlide]?.bg : ''}`}
                    style={heroSlides[activeSlide]?.imageUrl ? { backgroundImage: `url(${heroSlides[activeSlide].imageUrl})` } : {}}
                  >
                    {heroSlides[activeSlide]?.imageUrl && <div className="absolute inset-0 bg-black/55" />}
                    {/* Add blur element if no image to keep the original style */}
                    {!heroSlides[activeSlide]?.imageUrl && (
                      <div className={`absolute top-12 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[420px] sm:h-[600px] ${heroSlides[activeSlide]?.bg} blur-[120px] rounded-full`} />
                    )}
                  </motion.div>
                </AnimatePresence>
                {!heroSlides[activeSlide]?.imageUrl && <div className="absolute bottom-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-fg/5 blur-[100px] rounded-full -z-10" />}

                <div className="max-w-7xl mx-auto w-full relative">
                  <div className="flex flex-col items-center text-center max-w-4xl mx-auto z-10 relative">
                    <div className="overflow-hidden w-full">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSlide}
                          initial={{ opacity: 0, scale: 0.95, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 1.04, y: -20 }}
                          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                          className="flex flex-col items-center"
                        >
                          <TouskieLogo className="w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-8" />
                          <div className="flex -space-x-3 sm:-space-x-4 mb-5 sm:mb-10">
                            {heroSlides[activeSlide].emojis.map((emoji, i) => (
                              <motion.div 
                                key={i}
                                initial={{ x: 20 * (i + 1), opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className={`w-11 h-11 sm:w-16 sm:h-16 rounded-full border-2 sm:border-4 border-bg bg-gradient-to-br ${heroSlides[activeSlide].accent} flex items-center justify-center text-lg sm:text-2xl shadow-xl ring-2 ring-white/5`}
                              >
                                {emoji}
                              </motion.div>
                            ))}
                          </div>

                          <h1 className={`text-3xl sm:text-5xl md:text-8xl font-black mb-4 sm:mb-8 leading-[1.12] tracking-tight whitespace-pre-line bg-clip-text text-transparent ${heroSlides[activeSlide]?.imageUrl ? 'bg-gradient-to-b from-white via-white to-white/70' : 'bg-gradient-to-b from-fg via-fg to-fg/60'}`}>
                            {heroSlides[activeSlide].title}
                          </h1>

                          <p className={`text-sm sm:text-lg md:text-xl mb-6 sm:mb-12 max-w-2xl font-medium leading-relaxed ${heroSlides[activeSlide]?.imageUrl ? 'text-white/80' : 'text-fg/60'}`}>
                            {heroSlides[activeSlide].subtitle}
                          </p>

                          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 w-full sm:w-auto px-2">
                            {heroSlides[activeSlide].buttonText && (
                               <motion.button 
                                 whileHover={{ scale: 1.05 }}
                                 whileTap={{ scale: 0.95 }}
                                 onClick={() => {
                                   if (heroSlides[activeSlide].link) {
                                     if (heroSlides[activeSlide].link.startsWith('http')) {
                                       window.open(heroSlides[activeSlide].link, '_blank');
                                     } else if (['home', 'shop', 'accounts', 'gift', 'contact', 'faq'].includes(heroSlides[activeSlide].link)) {
                                       setCurrentTab(heroSlides[activeSlide].link);
                                     } else {
                                       // Assuming it's a category slug
                                       setCurrentTab('shop');
                                       setActiveCategory(heroSlides[activeSlide].link);
                                     }
                                   } else {
                                     const el = document.getElementById('products-grid');
                                     el?.scrollIntoView({ behavior: 'smooth' });
                                   }
                                 }}
                                 className={`flex-1 sm:flex-none min-h-[46px] px-6 sm:px-10 py-3.5 sm:py-5 bg-gradient-to-r hover:bg-gradient-to-br ${heroSlides[activeSlide].accent} text-white font-bold rounded-2xl shadow-lg relative group overflow-hidden text-sm sm:text-base`}
                               >
                                 <span className="relative z-10 flex items-center justify-center gap-2">
                                   {heroSlides[activeSlide].buttonText} <ArrowRight size={18} className="group-hover:-translate-x-2 transition-transform scale-x-[-1]" />
                                 </span>
                                 <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[100%] group-hover:translate-x-[-100%] transition-transform duration-700" />
                               </motion.button>
                            )}
                            
                            <motion.button 
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => {
                                const el = document.getElementById('products-grid');
                                el?.scrollIntoView({ behavior: 'smooth' });
                              }}
                              className="min-h-[46px] px-6 sm:px-10 py-3.5 sm:py-5 bg-fg/5 border border-fg/10 text-fg font-bold rounded-2xl hover:bg-fg/10 transition-colors text-sm sm:text-base"
                            >
                              تصفح العروض
                            </motion.button>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Pagination Dots */}
                    <div className="flex items-center gap-2.5 mt-8 sm:mt-16">
                      {heroSlides.map((_, i) => (
                        <button
                          key={i}
                          onClick={() => setActiveSlide(i)}
                          aria-label={`Slide ${i + 1}`}
                          className={`h-2 rounded-full transition-all duration-500 ${
                            activeSlide === i ? 'w-10 sm:w-12 bg-red-600' : 'w-2 bg-fg/20 hover:bg-fg/40'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Floating Widgets Interface Mockup */}
                  <div className="hidden xl:block">
                    {/* Security & Reliability Card */}
                    <motion.div 
                      animate={{ y: [0, -20, 0] }}
                      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-10 -left-20 p-6 bg-panel/90 backdrop-blur-3xl border border-fg/10 rounded-[2.5rem] w-64 shadow-2xl"
                    >
                      <div className="flex justify-between items-start mb-6">
                        <div className="text-right">
                          <p className="text-[10px] text-fg/40 font-bold uppercase tracking-widest">تحديثات النظام</p>
                          <p className="text-xl font-black">أمان عالي %100</p>
                        </div>
                        <div className="p-2 bg-red-600/15 rounded-lg text-red-600 dark:text-red-400">
                          <ShieldCheck size={16} />
                        </div>
                      </div>
                      <div className="h-16 flex items-end gap-1 px-1">
                        {[40, 70, 45, 90, 65, 85, 55, 100].map((h, i) => (
                          <div key={i} className="flex-1 bg-red-500/15 rounded-t-sm relative overflow-hidden h-full">
                            <div className="absolute bottom-0 inset-x-0 bg-red-600 rounded-t-sm transition-all" style={{ height: `${h}%` }} />
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Speed / Delivery Bar Chart */}
                    <motion.div 
                      animate={{ y: [0, 20, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -bottom-20 left-10 p-6 bg-panel/90 backdrop-blur-3xl border border-fg/10 rounded-[2.5rem] w-72 shadow-2xl"
                    >
                      <div className="flex items-center gap-3 mb-6">
                         <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
                            <Zap size={20} className="text-white" />
                         </div>
                         <div className="text-right flex-1">
                           <p className="text-[10px] text-fg/40 font-bold uppercase">السرعة</p>
                           <p className="font-bold">تفعيل فوري</p>
                         </div>
                      </div>
                      <div className="flex items-end gap-2 h-20">
                        {[1, 0.8, 0.9, 0.7, 0.9, 1].map((s, i) => (
                          <div key={i} className="flex-1 bg-fg/5 rounded-full relative h-full">
                            <div className="absolute bottom-0 inset-x-0 bg-red-500/25 rounded-full" style={{ height: `${s * 100}%` }} />
                          </div>
                        ))}
                      </div>
                    </motion.div>

                    {/* Support Mini-Card */}
                    <motion.div 
                      animate={{ x: [0, -15, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-1/2 -left-32 -translate-y-1/2 p-4 bg-panel/90 backdrop-blur-2xl border border-fg/10 rounded-2xl flex items-center gap-4 w-72 shadow-2xl"
                      dir="rtl"
                    >
                      <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-xl flex items-center justify-center text-xl"><MessageSquare size={20} /></div>
                      <div className="flex-1">
                        <p className="font-black text-sm">دعم فني</p>
                        <p className="text-[10px] text-fg/40">متواجدون دائماً للمساعدة</p>
                      </div>
                      <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)]"></div>
                    </motion.div>

                    {/* Signature Red & White Card */}
                    <motion.div 
                      animate={{ rotate: [-3, 3, -3] }}
                      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute bottom-10 right-0 p-8 bg-red-600 text-white rounded-[3rem] w-64 shadow-2xl shadow-red-600/30 transform rotate-3"
                    >
                      <div className="flex justify-between items-start mb-10">
                         <div className="w-12 h-12 bg-white/15 rounded-2xl flex items-center justify-center">
                            <Star size={24} fill="currentColor" />
                         </div>
                         <span className="text-xs font-black uppercase tracking-tighter">Touskié الموثوق</span>
                      </div>
                      <div className="space-y-1">
                         <p className="text-3xl font-black text-right">+5,000</p>
                         <p className="text-[10px] font-bold opacity-80 text-right">مستخدم سعيد بخدماتنا</p>
                      </div>
                    </motion.div>

                    {/* Frosted Balance Card */}
                    <motion.div 
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute -top-10 -right-20 p-10 bg-panel/80 backdrop-blur-md border border-fg/15 rounded-[3.5rem] shadow-2xl"
                    >
                       <p className="text-[10px] text-fg/60 font-black uppercase tracking-[0.2em] mb-2 text-right">رضا العملاء</p>
                       <p className="text-5xl font-black tracking-tighter text-right">%99.9</p>
                       <div className="mt-8 flex gap-2 justify-end">
                          <div className="w-8 h-2 bg-red-600 rounded-full" />
                          <div className="w-2 h-2 bg-fg/20 rounded-full" />
                          <div className="w-2 h-2 bg-fg/20 rounded-full" />
                       </div>
                    </motion.div>
                  </div>
                </div>
              </section>

              {/* Luxury Category Selection Section */}
              <section className="max-w-7xl mx-auto px-3 sm:px-4 mb-8 sm:mb-16">
                <div className="flex items-center justify-between mb-4 sm:mb-8">
                   <div>
                      <h2 className="text-xl sm:text-3xl font-black tracking-tight mb-1 sm:mb-2">تسوق حسب الصنف</h2>
                      <p className="text-fg/40 text-xs sm:text-sm">اختر الفئة اللي تحب عليها و اكتشف عروضنا</p>
                   </div>
                   <div className="flex gap-2">
                       <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                       <div className="w-2 h-2 rounded-full bg-fg/20" />
                       <div className="w-2 h-2 rounded-full bg-fg/20" />
                   </div>
                </div>

                <div className="relative mb-6 sm:mb-8">
                  <div className="flex overflow-x-auto pb-3 -mx-3 px-3 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-2.5 sm:gap-4 snap-x snap-mandatory hide-scrollbar">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => { 
                        setActiveCategory('الكل');
                        setActiveSubL1(null);
                        setActiveSubL2(null);
                      }}
                      className={`group relative p-2.5 sm:p-3 rounded-2xl flex items-center gap-2.5 sm:gap-3 transition-all border overflow-hidden shrink-0 w-[190px] sm:w-full h-full snap-start sm:snap-align-none min-h-[60px] ${
                        activeCategory === 'الكل' 
                        ? 'bg-gradient-to-br from-red-600 to-rose-700 border-red-400/50 text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.48)] z-10' 
                        : 'bg-panel/80 backdrop-blur-md border-fg/10 text-fg/75 hover:bg-fg/5 hover:border-red-500/35 hover:text-fg shadow-sm'
                      }`}
                    >
                       <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 ${activeCategory === 'الكل' ? 'bg-white/20 shadow-inner' : 'bg-fg/5 group-hover:bg-red-500/10'}`}>
                         <span className={`text-xl sm:text-2xl drop-shadow-sm transition-transform duration-300 ${activeCategory === 'الكل' ? 'scale-110' : 'group-hover:scale-110'}`}>🌟</span>
                       </div>
                       
                       <div className="flex flex-col items-start text-right flex-1 min-w-0 pr-0.5">
                         <span className={`text-xs sm:text-sm font-bold tracking-wide leading-snug whitespace-normal break-words ${activeCategory === 'الكل' ? 'text-white' : 'text-fg transition-colors group-hover:text-red-600 dark:group-hover:text-red-400'}`}>الكل</span>
                         <span className={`text-[9px] sm:text-[10px] uppercase font-bold tracking-wider mt-0.5 whitespace-nowrap ${activeCategory === 'الكل' ? 'text-white/75' : 'text-fg/40'}`}>جميع المنتجات</span>
                       </div>
                    </motion.button>
                    {dynamicCategories.filter(c => (c.level === 0 || c.level === undefined)).map((category, idx) => (
                      <motion.button
                        key={category.slug}
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ delay: idx * 0.04 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => { 
                          setActiveCategory(category.name);
                          setActiveSubL1(null);
                          setActiveSubL2(null);
                        }}
                        className={`group relative p-2.5 sm:p-3 rounded-2xl flex items-center gap-2.5 sm:gap-3 transition-all border overflow-hidden shrink-0 w-[205px] sm:w-full h-full snap-start sm:snap-align-none min-h-[60px] ${
                          activeCategory === category.name 
                          ? 'bg-gradient-to-br from-red-600 to-rose-700 border-red-400/50 text-white shadow-[0_10px_30px_-10px_rgba(220,38,38,0.48)] z-10' 
                          : 'bg-panel/80 backdrop-blur-md border-fg/10 text-fg/75 hover:bg-fg/5 hover:border-red-500/35 hover:text-fg shadow-sm'
                        }`}
                      >
                        {/* Interactive Background Glow */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-br from-red-500 to-rose-500" />
                        
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 overflow-hidden ${
                          activeCategory === category.name 
                          ? 'bg-white/20 shadow-inner scale-105' 
                          : `${category.color || 'bg-fg/5 text-white'} group-hover:scale-105`
                        }`}>
                          {category.imageUrl ? (
                            <img src={category.imageUrl} alt={category.name} className="w-full h-full object-cover" />
                          ) : (
                            <span className="text-xl sm:text-2xl drop-shadow-sm">{category.icon}</span>
                          )}
                        </div>
                        
                        <div className="flex flex-col items-start text-right flex-1 min-w-0 pr-0.5">
                          <span className={`text-xs sm:text-sm font-bold tracking-wide leading-snug line-clamp-2 ${activeCategory === category.name ? 'text-white' : 'text-fg transition-colors group-hover:text-red-600 dark:group-hover:text-red-400'}`}>
                            {category.name}
                          </span>
                          <span className={`text-[9px] sm:text-[10px] uppercase font-bold tracking-wider mt-0.5 whitespace-nowrap tabular-nums ${activeCategory === category.name ? 'text-white/75' : 'text-fg/40'}`}>
                            {products.filter(p => p.category?.trim() === category.name?.trim()).length} منتجات
                          </span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Sub-Category L1 Navigation */}
                {activeCategory !== 'الكل' && (
                   <div className="mb-6 sm:mb-10 flex overflow-x-auto gap-2 sm:gap-3 pb-3 -mx-3 px-3 sm:mx-0 sm:px-0 sm:flex-wrap hide-scrollbar">
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => { setActiveSubL1(null); setActiveSubL2(null); }}
                        className={`px-4 sm:px-6 py-2.5 sm:py-3 min-h-[40px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all border ${
                          !activeSubL1 ? 'bg-red-600 border-red-600 shadow-md shadow-red-600/25 text-white' : 'bg-panel/80 backdrop-blur-sm border-fg/10 text-fg/65 hover:bg-fg/5 hover:text-fg'
                        }`}
                      >
                         الكل في {activeCategory}
                      </motion.button>
                      {dynamicCategories
                        .filter(c => c.level === 1 && c.parentId === dynamicCategories.find(root => root.name === activeCategory)?.slug)
                        .map(sub => (
                           <motion.button 
                             key={sub.slug}
                             whileHover={{ scale: 1.02 }}
                             whileTap={{ scale: 0.98 }}
                             onClick={() => { setActiveSubL1(sub.slug); setActiveSubL2(null); }}
                             className={`px-4 sm:px-6 py-2.5 sm:py-3 min-h-[40px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all border flex items-center gap-2 ${
                               activeSubL1 === sub.slug ? 'bg-red-600 border-red-600 shadow-md shadow-red-600/25 text-white' : 'bg-panel/80 backdrop-blur-sm border-fg/10 text-fg/65 hover:bg-fg/5 hover:text-fg'
                             }`}
                           >
                              <div className="w-5 h-5 flex items-center justify-center overflow-hidden">
                                {sub.imageUrl ? (
                                  <img src={sub.imageUrl} alt={sub.name} className="w-full h-full object-cover rounded-md" />
                                ) : (
                                  <span className="text-lg">{sub.icon}</span>
                                )}
                              </div>
                              {sub.name}
                           </motion.button>
                        ))}
                   </div>
                )}

                {/* Sub-Category L2 Navigation */}
                {activeSubL1 && (
                   <div className="mb-6 sm:mb-10 flex overflow-x-auto gap-2 sm:gap-3 pb-3 -mx-3 px-3 sm:mx-0 sm:px-0 sm:flex-wrap hide-scrollbar">
                      <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveSubL2(null)}
                        className={`px-4 sm:px-5 py-2 sm:py-2.5 min-h-[38px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all border ${
                          !activeSubL2 ? 'bg-fg text-bg border-fg shadow-md' : 'bg-panel/80 backdrop-blur-sm border-fg/10 text-fg/60 hover:bg-fg/5 hover:text-fg'
                        }`}
                      >
                         الكل
                      </motion.button>
                      {dynamicCategories
                        .filter(c => c.level === 2 && c.parentId === activeSubL1)
                        .map(sub => (
                           <motion.button 
                             key={sub.slug}
                             whileHover={{ scale: 1.02 }}
                             whileTap={{ scale: 0.98 }}
                             onClick={() => setActiveSubL2(sub.slug)}
                             className={`px-4 sm:px-5 py-2 sm:py-2.5 min-h-[38px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all border flex items-center gap-2 ${
                               activeSubL2 === sub.slug ? 'bg-fg text-bg border-fg shadow-md' : 'bg-panel/80 backdrop-blur-sm border-fg/10 text-fg/60 hover:bg-fg/5 hover:text-fg'
                             }`}
                           >
                              <div className="w-4 h-4 flex items-center justify-center overflow-hidden">
                                {sub.imageUrl ? (
                                  <img src={sub.imageUrl} alt={sub.name} className="w-full h-full object-cover rounded-sm" />
                                ) : (
                                  <span>{sub.icon}</span>
                                )}
                              </div>
                              {sub.name}
                           </motion.button>
                        ))}
                   </div>
                )}
              </section>

              {/* Advanced Search & Filtering Section */}
              <section className="max-w-7xl mx-auto px-3 sm:px-4 mb-2">
                <div className="flex flex-col md:flex-row gap-3 sm:gap-4 items-center justify-between bg-fg/[0.02] border border-fg/10 rounded-2xl sm:rounded-[2rem] p-3 sm:p-4">
                   <div className="flex items-center gap-2 sm:gap-3 w-full md:w-auto">
                      <div className="relative flex-1 md:w-80 group text-right">
                         <Search size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-fg/25 group-focus-within:text-red-600 transition-colors" />
                         <input 
                           type="text" 
                           placeholder="بحث متقدم..." 
                           value={searchQuery}
                           onChange={(e) => setSearchQuery(e.target.value)}
                           className="w-full min-h-[44px] bg-fg/[0.03] border border-fg/10 rounded-xl sm:rounded-2xl py-2.5 pr-10 pl-4 text-sm outline-none focus:border-red-500/60 focus:bg-fg/[0.07] transition-all placeholder:text-fg/25 text-right" 
                         />
                      </div>
                      <button 
                        onClick={() => setIsAdvancedFiltersOpen(!isAdvancedFiltersOpen)}
                        aria-label="تصفية متقدمة"
                        className={`min-h-[44px] px-3.5 sm:px-4 rounded-xl sm:rounded-2xl border transition-all flex items-center gap-2 shrink-0 ${
                          isAdvancedFiltersOpen ? 'bg-red-600 border-red-600 text-white shadow-lg shadow-red-600/25' : 'bg-fg/5 border-fg/10 text-fg hover:bg-fg/10'
                        }`}
                      >
                        <SlidersHorizontal size={18} />
                        <span className="hidden sm:block text-xs font-bold">تصفية متقدمة</span>
                      </button>
                   </div>

                   <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                      <div className="flex items-center gap-2 text-fg/40 text-xs font-bold whitespace-nowrap">
                         <ArrowUpDown size={14} />
                         <span>ترتيب بـ:</span>
                      </div>
                      <select 
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="flex-1 sm:flex-none min-h-[40px] bg-fg/5 border border-fg/10 rounded-xl px-4 py-2 text-xs font-bold outline-none focus:border-red-500/60 transition-all cursor-pointer rtl"
                        dir="rtl"
                      >
                        <option value="featured">الأبرز</option>
                        <option value="price-asc">الأقل سعراً</option>
                        <option value="price-desc">الأعلى سعراً</option>
                        <option value="rating">الأعلى تقييماً</option>
                      </select>
                   </div>
                </div>

                <AnimatePresence>
                  {isAdvancedFiltersOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 sm:mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 p-4 sm:p-6 bg-fg/[0.01] border border-fg/10 rounded-2xl sm:rounded-[2.5rem]">
                         {/* Price Range */}
                         <div className="space-y-2.5 sm:space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-widest text-fg/40 block text-right">النطاق السعري (DT)</label>
                            <div className="flex items-center gap-2.5 sm:gap-3">
                               <input 
                                 type="number" 
                                 placeholder="الأعلى"
                                 value={priceRange.max}
                                 onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value === '' ? '' : Number(e.target.value) }))}
                                 className="w-full min-h-[40px] bg-fg/[0.03] border border-fg/10 rounded-xl py-2 px-3 text-xs outline-none focus:border-red-500/60 text-center"
                               />
                               <span className="text-fg/20">-</span>
                               <input 
                                 type="number" 
                                 placeholder="الأدنى"
                                 value={priceRange.min}
                                 onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value === '' ? '' : Number(e.target.value) }))}
                                 className="w-full min-h-[40px] bg-fg/[0.03] border border-fg/10 rounded-xl py-2 px-3 text-xs outline-none focus:border-red-500/60 text-center"
                               />
                            </div>
                         </div>

                         {/* Quick Price Filters */}
                         <div className="space-y-2.5 sm:space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-widest text-fg/40 block text-right">اختصار السعر</label>
                            <div className="flex flex-wrap gap-2 justify-start sm:justify-end">
                               {[10, 50, 100, 200].map(price => (
                                 <button 
                                   key={price}
                                   onClick={() => setPriceRange({ min: '', max: price })}
                                   className={`px-3 py-2 min-h-[36px] rounded-xl text-[11px] font-bold transition-all border ${
                                     priceRange.max === price ? 'bg-red-600 border-red-600 text-white' : 'bg-fg/5 border-fg/10 text-fg/60 hover:bg-fg/10'
                                   }`}
                                 >
                                   تحت {price}
                                 </button>
                               ))}
                            </div>
                         </div>

                         {/* Stats or other filters can go here */}
                         <div className="lg:col-span-2 flex items-end justify-end gap-3">
                            <button 
                              onClick={() => {
                                setPriceRange({ min: '', max: '' });
                                setSortBy('featured');
                                setSearchQuery('');
                                setActiveCategory('الكل');
                              }}
                              className="flex-1 sm:flex-none min-h-[42px] px-5 sm:px-6 py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-600 dark:text-red-400 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2"
                            >
                              <Trash2 size={14} /> مسح الكل
                            </button>
                            <button 
                              onClick={() => setIsAdvancedFiltersOpen(false)}
                              className="flex-1 sm:flex-none min-h-[42px] px-6 sm:px-8 py-2.5 bg-red-600 text-white rounded-xl text-xs font-black hover:bg-red-700 transition-all"
                            >
                              تطبيق
                            </button>
                         </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </section>

              {/* Dynamic Products Grid */}
              <section id="products-grid" className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8 mb-12 sm:mb-20 relative z-10" dir="rtl">
                {filteredProducts.length === 0 ? (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-24 text-center flex flex-col items-center">
                    <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
                      <div className="absolute inset-0 bg-red-500/10 rounded-full animate-ping" />
                      <div className="absolute inset-2 bg-red-500/10 rounded-full animate-pulse" />
                      <div className="relative z-10 w-20 h-20 bg-panel border-2 border-fg/5 rounded-2xl flex items-center justify-center shadow-xl rotate-12">
                        <Search size={32} className="text-red-500/60" />
                      </div>
                      <div className="absolute -bottom-2 -right-2 z-20 w-12 h-12 bg-panel border-2 border-fg/5 rounded-full flex items-center justify-center shadow-lg -rotate-12">
                        <X size={20} className="text-red-500" />
                      </div>
                    </div>
                    <h3 className="text-3xl font-black text-fg mb-3">للأسف، لم نجد ما تبحث عنه</h3>
                    <p className="text-lg text-fg/50 max-w-md mx-auto leading-relaxed mb-8">
                       حاول استخدام كلمات مفتاحية أخرى أو تصفح منتجاتنا في الأقسام المتاحة.
                    </p>
                    <button 
                      onClick={() => {
                        setSearchQuery('');
                        setActiveCategory('الكل');
                        setActiveSubL1(null);
                        setActiveSubL2(null);
                      }}
                      className="px-8 py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg active:scale-95 flex items-center gap-2"
                    >
                      <ArrowRight size={18} /> العودة للرئيسية
                    </button>
                  </motion.div>
                ) : (
                  searchQuery === '' && priceRange.min === '' && priceRange.max === '' && sortBy === 'featured' ? (
                    <div className="space-y-16">
                      {(activeCategory === 'الكل' ? dynamicCategories.filter(c => !c.level) : dynamicCategories.filter(c => c.name?.trim() === activeCategory?.trim() && !c.level)).map(cat => {
                          const catProducts = products.filter(p => p.category?.trim() === cat.name?.trim());
                          if (catProducts.length === 0) return null;
                          
                          const l1s = dynamicCategories.filter(c => c.level === 1 && c.parentId === cat.slug);
                          const l1Slugs = new Set(l1s.map(l => l.slug));
                          // Products that either have no subCategoryL1 or have one that doesn't exist in current l1s
                          const pdsNoL1 = catProducts.filter(p => !p.subCategoryL1 || !l1Slugs.has(p.subCategoryL1));

                          return (
                              <div key={cat.slug} className="space-y-6 sm:space-y-12">
                                 {/* Category Header */}
                                 <div className="flex items-center justify-between border-b border-fg/5 pb-4 sm:pb-6">
                                    <div className="flex items-center gap-3 sm:gap-4">
                                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl sm:rounded-[1.5rem] bg-gradient-to-br from-red-500/10 to-rose-500/10 border border-red-500/20 flex items-center justify-center text-2xl sm:text-4xl shadow-inner shadow-red-500/10 shrink-0 overflow-hidden">
                                        {cat.imageUrl ? <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover" /> : cat.icon}
                                      </div>
                                      <div>
                                        <h2 className="text-xl sm:text-3xl font-black text-fg mb-0.5 sm:mb-1">{cat.name}</h2>
                                        <p className="text-[11px] sm:text-xs text-fg/40 font-bold uppercase tracking-wider tabular-nums">{catProducts.length} منتجات متاحة</p>
                                      </div>
                                    </div>
                                 </div>
                                 
                                 {/* General products for this category (if any) */}
                                 {pdsNoL1.length > 0 && (() => {
                                    const isCatExpanded = expandedSections.has(`cat-${cat.slug}`);
                                    const displayedPdsNoL1 = isCatExpanded ? pdsNoL1 : pdsNoL1.slice(0, 4);
                                    const hasMorePdsNoL1 = pdsNoL1.length > 4;
                                    return (
                                      <div className="space-y-4 sm:space-y-6 flex flex-col items-center">
                                        <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
                                           <AnimatePresence mode="popLayout">
                                             {displayedPdsNoL1.map((product, idx) => (
                                                <ProductCardItem 
                                                  key={product.id} 
                                                  product={product} 
                                                  index={idx}
                                                  onClick={() => { setSelectedProduct(product); setSelectedOptionIndex(0); }}
                                                  onAddCart={(e) => {
                                                    e.stopPropagation();
                                                    addToCart(product, product.options?.[0]);
                                                  }}
                                                />
                                             ))}
                                             <CustomRequestCard key={`custom-req-${cat.slug}`} categoryName={cat.name} onClick={() => setIsRequestModalOpen(true)} />
                                           </AnimatePresence>
                                        </div>
                                        {hasMorePdsNoL1 && (
                                           <button 
                                             onClick={() => {
                                               setExpandedSections(prev => {
                                                 const next = new Set(prev);
                                                 if (next.has(`cat-${cat.slug}`)) next.delete(`cat-${cat.slug}`);
                                                 else next.add(`cat-${cat.slug}`);
                                                 return next;
                                               });
                                             }}
                                             className="px-6 sm:px-8 py-2.5 sm:py-3 min-h-[42px] mt-1 bg-fg/5 hover:bg-fg/10 text-fg text-sm rounded-xl font-bold transition-all border border-fg/10"
                                           >
                                             {isCatExpanded ? 'عرض أقل' : `عرض الكل (${pdsNoL1.length})`}
                                           </button>
                                        )}
                                      </div>
                                    );
                                 })()}

                                 {/* Sub-categories */}
                                 <div className="space-y-10 sm:space-y-16">
                                    {l1s.map(l1 => {
                                       let pdsL1 = catProducts.filter(p => p.subCategoryL1 === l1.slug);
                                       if (activeSubL1 && activeSubL1 !== l1.slug) return null;
                                       
                                       if (pdsL1.length === 0) return null;

                                       return (
                                          <div key={l1.slug} className="space-y-4 sm:space-y-6 relative before:absolute before:right-0 before:top-2 before:bottom-2 before:w-0.5 sm:before:w-1 before:bg-gradient-to-b before:from-red-500/0 before:via-red-500/25 before:to-red-500/0 pr-3 sm:pr-6">
                                             <div className="flex items-center gap-2.5 sm:gap-3">
                                                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-500/5 border border-red-500/15 flex items-center justify-center text-lg sm:text-xl shrink-0">{l1.icon}</div>
                                                <h3 className="text-lg sm:text-xl font-bold text-fg">{l1.name}</h3>
                                             </div>
                                             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
                                                {(() => {
                                                   const isL1Expanded = expandedSections.has(`l1-${l1.slug}`);
                                                   const displayedPdsL1 = isL1Expanded ? pdsL1 : pdsL1.slice(0, 4);
                                                   const hasMorePdsL1 = pdsL1.length > 4;
                                                   return (
                                                     <div className="col-span-full flex flex-col items-center w-full gap-4">
                                                       <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
                                                         <AnimatePresence mode="popLayout">
                                                            {displayedPdsL1.map((product, idx) => (
                                                               <ProductCardItem 
                                                                 key={product.id} 
                                                                 product={product} 
                                                                 index={idx}
                                                                 onClick={() => { setSelectedProduct(product); setSelectedOptionIndex(0); }}
                                                                 onAddCart={(e) => {
                                                                   e.stopPropagation();
                                                                   addToCart(product, product.options?.[0]);
                                                                 }}
                                                               />
                                                            ))}
                                                            <CustomRequestCard key={`custom-req-${l1.slug}`} categoryName={l1.name} onClick={() => setIsRequestModalOpen(true)} />
                                                         </AnimatePresence>
                                                       </div>
                                                       {hasMorePdsL1 && (
                                                          <button 
                                                            onClick={() => {
                                                              setExpandedSections(prev => {
                                                                const next = new Set(prev);
                                                                if (next.has(`l1-${l1.slug}`)) next.delete(`l1-${l1.slug}`);
                                                                else next.add(`l1-${l1.slug}`);
                                                                return next;
                                                              });
                                                            }}
                                                            className="px-6 sm:px-8 py-2.5 sm:py-3 min-h-[42px] bg-fg/5 hover:bg-fg/10 text-fg text-sm rounded-xl font-bold transition-all border border-fg/10"
                                                          >
                                                            {isL1Expanded ? 'عرض أقل' : `عرض الكل (${pdsL1.length})`}
                                                          </button>
                                                       )}
                                                     </div>
                                                   );
                                                })()}
                                             </div>
                                          </div>
                                       );
                                    })}
                                 </div>
                              </div>
                           );
                       })}

                       {/* Catch-all for uncategorized products or products in current category but unmatched by structure */}
                       {searchQuery === '' && priceRange.min === '' && priceRange.max === '' && sortBy === 'featured' && (() => {
                          const rootCategoryNames = new Set(dynamicCategories.filter(c => !c.level).map(c => c.name));
                          
                          let uncategorizedProducts: Product[] = [];
                          let sectionTitle = "أخرى";
                          let sectionIcon = "📦";

                          if (activeCategory === 'الكل') {
                            // Find products whose category doesn't match any known root category
                            uncategorizedProducts = products.filter(p => !rootCategoryNames.has(p.category));
                          } else {
                            // We are in a specific category, but maybe some products have subcategories that aren't L1s?
                            // Actually the pdsNoL1 fix above handles most of this.
                            // But what if the user manually typed a subCategoryL1 that exists in ANOTHER root category?
                            // That's rare but possible.
                            return null; 
                          }
                          
                          if (uncategorizedProducts.length === 0) return null;
                          
                          return (
                             <div key="uncategorized" className="space-y-6 sm:space-y-12 mt-8 sm:mt-12">
                                <div className="flex items-center gap-3 sm:gap-4 border-b border-fg/5 pb-4">
                                   <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-fg/5 border border-fg/10 flex items-center justify-center text-2xl sm:text-3xl shadow-inner">
                                     📦
                                   </div>
                                   <h2 className="text-xl sm:text-3xl font-black">أخرى</h2>
                                </div>
                                <div className="space-y-4 sm:space-y-6">
                                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
                                       {(() => {
                                          const isUncatExpanded = expandedSections.has('uncategorized');
                                          const displayedUncat = isUncatExpanded ? uncategorizedProducts : uncategorizedProducts.slice(0, 4);
                                          const hasMoreUncat = uncategorizedProducts.length > 4;
                                          return (
                                            <div className="col-span-full flex flex-col items-center w-full gap-4">
                                               <div className="w-full grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
                                                 <AnimatePresence mode="popLayout">
                                                   {displayedUncat.map((product, idx) => (
                                                      <ProductCardItem 
                                                        key={product.id} 
                                                        product={product} 
                                                        index={idx}
                                                        onClick={() => { setSelectedProduct(product); setSelectedOptionIndex(0); }}
                                                        onAddCart={(e) => {
                                                          e.stopPropagation();
                                                          addToCart(product, product.options?.[0]);
                                                        }}
                                                      />
                                                   ))}
                                                   <CustomRequestCard key="custom-req-uncat" categoryName="أخرى" onClick={() => setIsRequestModalOpen(true)} />
                                                 </AnimatePresence>
                                               </div>
                                               {hasMoreUncat && (
                                                 <button 
                                                   onClick={() => {
                                                     setExpandedSections(prev => {
                                                       const next = new Set(prev);
                                                       if (next.has('uncategorized')) next.delete('uncategorized');
                                                       else next.add('uncategorized');
                                                       return next;
                                                     });
                                                   }}
                                                   className="px-6 sm:px-8 py-2.5 sm:py-3 min-h-[42px] mt-2 bg-fg/5 hover:bg-fg/10 text-fg text-sm rounded-xl font-bold transition-all border border-fg/10"
                                                 >
                                                   {isUncatExpanded ? 'عرض أقل' : `عرض الكل (${uncategorizedProducts.length})`}
                                                 </button>
                                               )}
                                            </div>
                                          );
                                       })()}
                                  </div>
                                </div>
                             </div>
                          );
                       })()}

                     </div>
                   ) : (
                     <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
                      <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product, idx) => (
                           <ProductCardItem 
                             key={product.id} 
                             product={product} 
                             index={idx}
                             onClick={() => { setSelectedProduct(product); setSelectedOptionIndex(0); }}
                             onAddCart={(e) => {
                               e.stopPropagation();
                               addToCart(product, product.options?.[0]);
                             }}
                           />
                        ))}
                        <CustomRequestCard key="custom-req" categoryName={searchQuery || activeCategory || 'الخدمات'} onClick={() => setIsRequestModalOpen(true)} />
                      </AnimatePresence>
                    </div>
                  )
                )}
              </section>


            </motion.div>
          )}

          {currentTab === 'admin' && profile?.isAdmin && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6 mb-6 sm:mb-12">
                <div className="flex items-center gap-3.5 sm:gap-5">
                  <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl flex items-center justify-center shadow-lg shrink-0 ${
                    profile.isSuperAdmin
                      ? 'bg-gradient-to-br from-red-600 to-rose-700 shadow-red-600/25'
                      : 'bg-gradient-to-br from-red-500 to-red-700 shadow-red-500/20'
                  }`}>
                    {profile.isSuperAdmin ? (
                      <Crown size={26} className="text-white drop-shadow-md sm:w-8 sm:h-8" />
                    ) : (
                      <Shield size={26} className="text-white drop-shadow-md sm:w-8 sm:h-8" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                      <h2 className="text-xl sm:text-3xl font-black tracking-tight">لوحة التحكم الإدارية</h2>
                      {profile.isSuperAdmin ? (
                        <span className="px-2.5 py-1 rounded-xl bg-red-600 text-white text-[11px] sm:text-xs font-black flex items-center gap-1.5 shadow-sm">
                          <Crown size={13} /> SuperAdmin • جميع الصلاحيات
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-xl bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30 text-[11px] sm:text-xs font-black flex items-center gap-1.5">
                          <Shield size={13} /> مدير (Admin)
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-fg/50 font-medium mt-1 truncate">مرحباً بك مجدداً، <span className="text-red-600 dark:text-red-400 font-bold">{profile.displayName}</span></p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 w-full md:w-auto">
                  <div className="p-3 sm:p-4 bg-fg/5 hover:bg-fg/[0.07] border border-fg/5 hover:border-fg/10 rounded-2xl text-center transition-all">
                    <p className="text-[11px] text-fg/40 justify-center font-bold uppercase mb-1.5 flex items-center gap-1.5"><Users size={12} /> العملاء</p>
                    <p className="text-xl sm:text-2xl font-black tabular-nums">{allUsers.length}</p>
                  </div>
                  <div className="p-3 sm:p-4 bg-fg/5 hover:bg-fg/[0.07] border border-fg/5 hover:border-fg/10 rounded-2xl text-center transition-all">
                    <p className="text-[11px] text-fg/40 justify-center font-bold uppercase mb-1.5 flex items-center gap-1.5"><ShoppingBag size={12} /> المنتجات</p>
                    <p className="text-xl sm:text-2xl font-black tabular-nums">{products.length}</p>
                  </div>
                  <div className="p-3 sm:p-4 bg-fg/5 hover:bg-fg/[0.07] border border-fg/5 hover:border-fg/10 rounded-2xl text-center transition-all">
                    <p className="text-[11px] text-fg/40 justify-center font-bold uppercase mb-1.5 flex items-center gap-1.5"><Zap size={12} /> إجمالي الطلبات</p>
                    <p className="text-xl sm:text-2xl font-black tabular-nums">{allOrders.length}</p>
                  </div>
                  <div className="p-3 sm:p-4 bg-gradient-to-b from-red-600/12 to-red-600/5 border border-red-500/25 rounded-2xl text-center">
                    <p className="text-[11px] text-red-600 dark:text-red-400 justify-center font-bold uppercase mb-1.5 flex items-center gap-1.5"><Activity size={12} /> المبيعات</p>
                    <p className="text-xl sm:text-2xl font-black text-red-600 dark:text-red-400 tabular-nums">{(allOrders.reduce((acc, o) => acc + (Number(o.total) || 0), 0)).toFixed(2)}</p>
                  </div>
                </div>
                <button
                  onClick={handleRefreshAdmin}
                  disabled={isRefreshingAdmin}
                  className="shrink-0 px-4 py-2.5 min-h-[42px] rounded-2xl bg-fg/5 hover:bg-fg/10 border border-fg/10 text-fg font-bold text-xs sm:text-sm flex items-center gap-2 transition-all disabled:opacity-50"
                >
                  <RefreshCw size={15} className={isRefreshingAdmin ? 'animate-spin' : ''} />
                  تحديث البيانات
                </button>
              </div>

              <div className="flex flex-col lg:flex-row gap-5 lg:gap-8">
                {/* Admin Sidebar */}
                <div className="flex flex-col lg:w-64 gap-3 shrink-0">
                  <div className="flex lg:flex-col gap-2 overflow-x-auto pb-1.5 lg:pb-0 no-scrollbar snap-x">
                    {[
                      { id: 'orders', label: 'الطلبات', icon: Zap, count: allOrders.length },
                      { id: 'requests', label: 'طلبات الخدمات', icon: MessageSquare, count: allServiceRequests.length },
                      { id: 'p2p', label: 'طلبات P2P', icon: ShieldCheck, count: allP2PRequests.length },
                      { id: 'products', label: 'المنتجات', icon: ShoppingBag, count: products.length },
                      { id: 'categories', label: 'الأصناف', icon: Layout, count: dynamicCategories.length },
                      { id: 'users', label: 'المستخدمين والأدوار', icon: Users, count: allUsers.length },
                      { id: 'gifts', label: 'كودات الهدايا', icon: Ticket, count: giftCodes.length },
                      { id: 'accounts', label: 'الحسابات', icon: Monitor, count: accountCategories.length },
                      { id: 'hero', label: 'اللافتات (Hero)', icon: ImageIcon, count: heroSlides.length },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setAdminTab(item.id)}
                        className={`shrink-0 lg:shrink lg:w-full px-3.5 py-3 sm:p-4 min-h-[44px] rounded-2xl flex items-center justify-between gap-2.5 transition-all snap-start group relative overflow-hidden ${
                          adminTab === item.id 
                          ? 'bg-red-600 text-white shadow-xl shadow-red-600/25' 
                          : 'bg-fg/[0.03] border border-fg/5 lg:border-transparent hover:bg-fg/[0.05] hover:border-fg/10 text-fg/70'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3 relative z-10">
                          <item.icon size={17} className={adminTab === item.id ? 'text-white' : 'group-hover:text-red-500 transition-colors'} />
                          <span className={`font-bold text-xs sm:text-sm whitespace-nowrap ${adminTab === item.id ? 'text-white' : 'group-hover:text-fg transition-colors'}`}>{item.label}</span>
                        </div>
                        {item.count !== undefined && (
                          <span className={`text-[10px] font-black px-2 py-0.5 rounded-full relative z-10 tabular-nums ${
                            adminTab === item.id ? 'bg-white/20 text-white' : 'bg-fg/10 text-fg/60 group-hover:bg-red-500/10 group-hover:text-red-500'
                          }`}>
                            {item.count}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                    <button
                      onClick={async () => {
                        if (!confirm('هل أنت متأكد من رغبتك في مزامنة البيانات الأساسية مع السيرفر؟')) return;
                        try {
                          const initialCats = [
                            { slug: 'ai', name: 'ذكاء اصطناعي', icon: '🤖', color: 'bg-red-500/10 text-red-500', level: 0 },
                            { slug: 'streaming', name: 'ستريمينغ', icon: '🎬', color: 'bg-rose-500/10 text-rose-500', level: 0 },
                            { slug: 'gaming', name: 'ألعاب', icon: '🎮', color: 'bg-red-600/10 text-red-600', level: 0 },
                            { slug: 'cards', name: 'كوارط', icon: '💳', color: 'bg-blue-500/10 text-blue-500', level: 0 },
                            { slug: 'software', name: 'برامج', icon: '💻', color: 'bg-emerald-500/10 text-emerald-500', level: 0 },
                            { slug: 'design', name: 'تصميم', icon: '🎨', color: 'bg-rose-500/10 text-rose-500', level: 0 },
                          ];
                          for (const c of initialCats) { await setDoc(doc(db, 'categories', c.slug), c); }
                          for (const p of initialProducts) { await setDoc(doc(db, 'products', String(p.id)), p); }
                          await loadCatalog(true);
                          toast.success('تمت مزامنة البيانات بنجاح!');
                        } catch (err) {
                          toast.error('خطأ في المزامنة');
                        }
                      }}
                      className="w-full p-3.5 sm:p-4 min-h-[44px] rounded-2xl flex items-center justify-center gap-2.5 bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 hover:bg-red-500/20 transition-all font-bold text-xs sm:text-sm"
                    >
                      <RefreshCw size={17} />
                      مزامنة البيانات الأساسية
                    </button>

                    <button
                      onClick={() => setSqlExportMode('full')}
                      className="w-full p-3.5 sm:p-4 min-h-[44px] rounded-2xl flex items-center justify-center gap-2.5 bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 transition-all font-bold text-xs sm:text-sm"
                    >
                      <Database size={17} />
                      تصدير قاعدة البيانات (SQL)
                    </button>
                  </div>
                </div>

                {/* Admin Content Area */}
                <div className="flex-1 min-w-0 bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[2.5rem] p-4 sm:p-6 md:p-10 min-h-[420px] sm:min-h-[600px] shadow-sm">
                  <AnimatePresence mode="wait">
                    {adminTab === 'requests' && (
                      <motion.div
                        key="requests-tab"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                         <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-fg/5">
                           <h3 className="text-xl sm:text-2xl font-black">طلبات الخدمات الإضافية</h3>
                         </div>
                         <div className="space-y-4">
                           {allServiceRequests.map((req) => (
                              <div key={req.id} className="bg-panel border border-fg/10 rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row gap-4 sm:gap-6 justify-between items-start md:items-center relative group">
                                <div>
                                  <div className="flex items-center gap-3 mb-2">
                                    <h4 className="font-bold text-lg">{req.title}</h4>
                                    <span className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                       req.status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
                                       req.status === 'in-progress' ? 'bg-blue-500/10 text-blue-500' :
                                       req.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                                       'bg-red-500/10 text-red-500'
                                    }`}>
                                      {req.status === 'pending' ? 'معلق' :
                                       req.status === 'in-progress' ? 'قيد التنفيذ' :
                                       req.status === 'completed' ? 'مكتمل' : 'مرفوض'}
                                    </span>
                                  </div>
                                  <p className="text-sm text-fg/60 mb-2">{req.description}</p>
                                  <p className="text-xs text-fg/40 font-mono">User: {req.userEmail || req.userId} • {req.createdAt?.seconds ? new Date(req.createdAt.seconds * 1000).toLocaleString() : 'الآن'}</p>
                                </div>
                                
                                <div className="flex items-center gap-2">
                                   <select 
                                      value={req.status}
                                      onChange={async (e) => {
                                        const newStatus = e.target.value as any;
                                        try {
                                          await updateDoc(doc(db, 'serviceRequests', req.id!), { status: newStatus });
                                          setAllServiceRequests(prev => prev.map(r => r.id === req.id ? { ...r, status: newStatus } : r));
                                          await addDoc(collection(db, 'notifications'), {
                                            userId: req.userId,
                                            title: 'تحديث حالة طلب الخدمة',
                                            message: `تم تغيير حالة طلبك (${req.title}) إلى ${newStatus}`,
                                            isRead: false,
                                            link: 'requests',
                                            createdAt: serverTimestamp(),
                                          });
                                        } catch (err) {
                                          handleFirestoreError(err, OperationType.UPDATE, `serviceRequests/${req.id}`);
                                        }
                                      }}
                                      className="bg-fg/5 outline-none rounded-xl px-3 py-2 text-sm font-bold border border-transparent hover:border-fg/10 cursor-pointer text-fg"
                                   >
                                      <option value="pending" className="bg-background">معلق</option>
                                      <option value="in-progress" className="bg-background">قيد التنفيذ</option>
                                      <option value="completed" className="bg-background">مكتمل</option>
                                      <option value="rejected" className="bg-background">مرفوض</option>
                                   </select>
                                   <button 
                                      onClick={() => handleOpenChatWithCheck(() => setSelectedRequestChat(req))}
                                      className="relative p-2 bg-red-500/10 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-600 hover:text-white transition-colors"
                                   >
                                      <MessageSquare size={16} />
                                      {req.unreadMessagesAdmin ? (
                                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px]">
                                          {req.unreadMessagesAdmin}
                                        </span>
                                      ) : null}
                                   </button>
                                   <button 
                                      onClick={async () => {
                                        if(confirm('حذف هذا الطلب؟')) {
                                          try {
                                            await deleteDoc(doc(db, 'serviceRequests', req.id!));
                                            setAllServiceRequests(prev => prev.filter(r => r.id !== req.id));
                                          } catch (err) {
                                            handleFirestoreError(err, OperationType.DELETE, `serviceRequests/${req.id}`);
                                          }
                                        }
                                      }}
                                      className="p-2 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-colors"
                                   >
                                      <Trash size={16} />
                                   </button>
                                </div>
                              </div>
                           ))}
                           {allServiceRequests.length === 0 && (
                              <div className="py-20 text-center text-fg/40 border-2 border-dashed border-fg/10 rounded-3xl">
                                <MessageSquare size={48} className="mx-auto mb-4 opacity-20" />
                                <p>لا توجد طلبات خدمات حاليا</p>
                              </div>
                           )}
                         </div>
                      </motion.div>
                    )}

                    {adminTab === 'orders' && (
                      <motion.div
                        key="orders-tab"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-fg/5">
                          <h3 className="text-xl sm:text-2xl font-black">إدارة الطلبات</h3>
                        </div>
                        
                        <div className="overflow-x-auto -mx-2 px-2">
                          <table className="w-full min-w-[620px] text-right border-separate border-spacing-y-2">
                            <thead>
                              <tr className="text-fg/40 text-xs uppercase tracking-wider font-bold">
                                <th className="px-4 py-3 font-medium">الطلب / العميل</th>
                                <th className="px-4 py-3 font-medium">التاريخ</th>
                                <th className="px-4 py-3 font-medium">الإجمالي</th>
                                <th className="px-4 py-3 font-medium">الحالة</th>
                                <th className="px-4 py-3 font-medium text-left">إجراءات</th>
                              </tr>
                            </thead>
                            <tbody>
                              {allOrders.map(order => (
                                <tr key={order.orderId} className="bg-fg/[0.02] hover:bg-fg/[0.04] transition-colors rounded-2xl overflow-hidden group">
                                  <td className="px-4 py-3 rounded-r-2xl border-y border-r border-transparent group-hover:border-fg/5">
                                    <div className="flex items-center gap-3">
                                       <div className="w-10 h-10 bg-fg/5 rounded-2xl flex items-center justify-center font-mono text-[10px] text-fg/40 shrink-0">
                                         #{order.orderId.slice(-4)}
                                       </div>
                                       <div>
                                         <p className="font-bold text-sm truncate max-w-[150px]">{(order as any).userEmail || order.userId}</p>
                                         <div className="flex gap-1 overflow-x-auto mt-1 max-w-[150px] no-scrollbar">
                                            {order.items.map((item, i) => (
                                              <div key={i} className="flex items-center gap-1 bg-fg/5 px-2 py-0.5 rounded-md shrink-0">
                                                {item.imageUrl ? <img src={item.imageUrl} alt={item.name} className="w-3 h-3 object-cover rounded-sm" /> : <span className="text-[10px]">{item.image}</span>}
                                                <span className="text-[8px] font-bold">x{item.quantity}</span>
                                              </div>
                                            ))}
                                         </div>
                                       </div>
                                    </div>
                                  </td>
                                  <td className="px-4 py-3 border-y border-transparent group-hover:border-fg/5">
                                     <p className="text-xs text-fg/60 whitespace-nowrap">{order.createdAt?.toDate?.().toLocaleDateString()}</p>
                                     <p className="text-[10px] text-fg/40 whitespace-nowrap">{order.createdAt?.toDate?.().toLocaleTimeString()}</p>
                                  </td>
                                  <td className="px-4 py-3 border-y border-transparent group-hover:border-fg/5">
                                    <p className="text-sm font-black text-red-600 dark:text-red-400 whitespace-nowrap">{(Number(order.total) || 0).toFixed(3)} DT</p>
                                  </td>
                                  <td className="px-4 py-3 border-y border-transparent group-hover:border-fg/5">
                                     <select 
                                       value={order.status}
                                       onChange={async (e) => {
                                         const newStatus = e.target.value as any;
                                         await updateDoc(doc(db, 'orders', order.orderId), { status: newStatus, updatedAt: serverTimestamp() });
                                         setAllOrders(prev => prev.map(o => o.orderId === order.orderId ? { ...o, status: newStatus } : o));
                                         try {
                                           await addDoc(collection(db, 'notifications'), {
                                             userId: order.userId, title: 'تحديث حالة الطلب', message: `تم تغيير حالة طلبك إلى ${newStatus}`, isRead: false, link: 'orders', createdAt: serverTimestamp()
                                           });
                                         } catch (err) {}
                                       }}
                                       className="bg-bg/50 border border-fg/10 rounded-xl text-xs px-3 py-1.5 outline-none focus:border-red-500 font-bold"
                                     >
                                       <option value="pending">⏳ قيد الانتظار</option>
                                       <option value="paid">💳 تم الدفع</option>
                                       <option value="completed">✅ مكتمل</option>
                                       <option value="cancelled">❌ ملغي</option>
                                     </select>
                                  </td>
                                  <td className="px-4 py-3 rounded-l-2xl border-y border-l border-transparent group-hover:border-fg/5 text-left">
                                    <div className="flex items-center justify-end gap-2">
                                      <button
                                        onClick={() => handleOpenChatWithCheck(() => setSelectedOrderChat(order))}
                                        className="relative p-2 bg-fg/5 text-fg hover:bg-fg/10 hover:shadow-inner hover:text-red-500 rounded-xl transition-all"
                                      >
                                        <MessageSquare size={16} />
                                        {order.unreadMessagesAdmin ? (
                                          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px]">
                                            {order.unreadMessagesAdmin}
                                          </span>
                                        ) : null}
                                      </button>
                                      <button
                                        onClick={async () => {
                                          if (confirm('هل أنت متأكد أنك تريد حذف هذا الطلب نهائياً؟')) {
                                            await deleteDoc(doc(db, 'orders', order.orderId));
                                            setAllOrders(prev => prev.filter(o => o.orderId !== order.orderId));
                                          }
                                        }}
                                        className="p-2 bg-red-500/5 text-red-500/60 hover:bg-red-500/10 hover:text-red-500 hover:shadow-inner rounded-xl transition-all"
                                      >
                                        <Trash2 size={16} />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          {allOrders.length === 0 && (
                            <div className="py-20 text-center text-fg/40 border-2 border-dashed border-fg/10 rounded-3xl mt-4">
                              <Zap size={48} className="mx-auto mb-4 opacity-20" />
                              <p>لا يوجد طلبات حالياً</p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}

                    {adminTab === 'products' && (
                      <motion.div
                        key="products-tab"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-6 border-b border-fg/5">
                          <h3 className="text-xl sm:text-2xl font-black">إدارة المنتجات</h3>
                          <div className="flex flex-wrap items-center gap-2 sm:gap-3 w-full sm:w-auto">
                            <button
                              onClick={() => setSqlExportMode('products')}
                              className="flex-1 sm:flex-none px-4 py-2.5 sm:px-5 sm:py-3 min-h-[42px] bg-emerald-600/15 text-emerald-500 dark:text-emerald-400 border border-emerald-500/30 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-emerald-600 hover:text-white transition-all"
                            >
                              <Database size={17} /> تصدير SQL
                            </button>
                            <button 
                              onClick={() => setEditingProduct({})}
                              className="flex-1 sm:flex-none px-4 py-2.5 sm:px-6 sm:py-3 min-h-[42px] bg-red-600 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-red-700 shadow-lg shadow-red-600/20 transition-all"
                            >
                              <Plus size={17} /> إضافة منتج جديد
                            </button>
                          </div>
                        </div>

                        <div className="overflow-x-auto -mx-2 px-2">
                          <table className="w-full min-w-[560px] text-right border-separate border-spacing-y-2">
                            <thead>
                              <tr className="text-fg/40 text-xs uppercase tracking-wider font-bold">
                                <th className="px-4 py-3 font-medium">المنتج</th>
                                <th className="px-4 py-3 font-medium">الصنف</th>
                                <th className="px-4 py-3 font-medium">السعر</th>
                                <th className="px-4 py-3 font-medium text-left">إجراءات</th>
                              </tr>
                            </thead>
                            <tbody>
                              {products.map(p => (
                                <tr key={p.id} className="bg-fg/[0.02] hover:bg-fg/[0.04] transition-colors rounded-2xl overflow-hidden group">
                                  <td className="px-4 py-3 rounded-r-2xl border-y border-r border-transparent group-hover:border-fg/5">
                                    <div className="flex items-center gap-4">
                                      <div className="w-12 h-12 bg-fg/5 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform overflow-hidden shrink-0">
                                        {p.imageUrl ? <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" /> : p.image}
                                      </div>
                                      <p className="font-bold text-sm line-clamp-1">{p.name}</p>
                                    </div>
                                  </td>
                                  <td className="px-4 py-3 border-y border-transparent group-hover:border-fg/5 text-sm text-fg/60">
                                    <span className="bg-fg/5 px-2 py-1 rounded-md text-xs">{p.category}</span>
                                  </td>
                                  <td className="px-4 py-3 border-y border-transparent group-hover:border-fg/5">
                                    <p className="text-sm font-black text-red-600 dark:text-red-400">{(Number(p.price) || 0).toFixed(3)} DT</p>
                                  </td>
                                  <td className="px-4 py-3 rounded-l-2xl border-y border-l border-transparent group-hover:border-fg/5 text-left">
                                    <div className="flex items-center justify-end gap-2">
                                      <button 
                                        onClick={() => setEditingProduct(p)}
                                        className="p-2 text-red-500 hover:bg-red-500/10 hover:shadow-inner rounded-xl transition-all"
                                      >
                                        <Settings size={18} />
                                      </button>
                                      <button 
                                        onClick={async () => {
                                          if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
                                            try {
                                              await deleteDoc(doc(db, 'products', String(p.id)));
                                              setProducts(prev => prev.filter(item => String(item.id) !== String(p.id)));
                                            } 
                                            catch (e) { toast.error('حدث خطأ أثناء الحذف'); }
                                          }
                                        }}
                                        className="p-2 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 hover:shadow-inner rounded-xl transition-all"
                                      >
                                        <Trash2 size={18} />
                                      </button>
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                          {products.length === 0 && (
                            <div className="py-20 text-center text-fg/40 border-2 border-dashed border-fg/10 rounded-3xl mt-4">
                              <ShoppingBag size={48} className="mx-auto mb-4 opacity-20" />
                              <p>لا توجد منتجات حاليا</p>
                            </div>
                          )}
                        </div>
                        
                        {editingProduct && (
                           <ProductAdminModal 
                              product={Object.keys(editingProduct).length === 0 ? null : editingProduct} 
                              categories={dynamicCategories} 
                              onClose={() => setEditingProduct(null)} 
                              onSave={() => { setEditingProduct(null); loadCatalog(true); }} 
                           />
                        )}
                      </motion.div>
                    )}

                    {adminTab === 'categories' && (
                      <motion.div
                        key="categories-tab"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-8"
                      >
                         <div className="flex flex-wrap items-center justify-between gap-3 pb-4 sm:pb-6 border-b border-fg/5">
                            <h3 className="text-xl sm:text-2xl font-black">إدارة الأصناف</h3>
                            <button 
                              onClick={() => setEditingCategory({} as any)}
                              className="px-4 py-2.5 sm:px-6 sm:py-3 min-h-[42px] bg-red-600 text-white rounded-xl font-bold text-xs sm:text-sm hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 flex items-center gap-2"
                            >
                              <Plus size={17} /> إضافة صنف جديد
                            </button>
                         </div>

                         <div className="space-y-4 sm:space-y-6">
                            {dynamicCategories.filter(c => c.level === 0 || !c.level).map(root => (
                               <div key={root.slug} className="bg-fg/[0.02] border border-fg/5 rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-5 hover:shadow-lg transition-all relative overflow-hidden group/root">
                                  <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-red-600 to-rose-500 opacity-0 group-hover/root:opacity-100 transition-all" />
                                  <div className="flex items-center justify-between border-b border-fg/5 pb-4">
                                     <div className="flex items-center gap-4">
                                         <div className="w-14 h-14 shrink-0 bg-fg/5 rounded-2xl flex items-center justify-center text-3xl overflow-hidden group-hover/root:scale-110 transition-transform">
                                           {root.imageUrl ? (
                                             <img src={root.imageUrl} alt={root.name} className="w-full h-full object-cover" />
                                           ) : (
                                             root.icon
                                           )}
                                         </div>
                                        <div>
                                           <h4 className="text-xl font-black">{root.name}</h4>
                                           <p className="text-[10px] text-fg/20 uppercase tracking-widest font-bold">صنف أساسي</p>
                                        </div>
                                     </div>
                                     <div className="flex gap-2">
                                        <button 
                                          onClick={() => setEditingCategory(root)}
                                          className="p-2 text-fg/20 hover:text-fg transition-colors"
                                        >
                                          <Settings size={18} />
                                        </button>
                                        <button 
                                          onClick={async () => {
                                            if (confirm('هل تريد حذف هذا الصنف و جميع تفرعاته؟')) {
                                              await deleteDoc(doc(db, 'categories', root.slug));
                                              // Clean L1 and L2
                                              const l1s = dynamicCategories.filter(c => c.parentId === root.slug);
                                              const removedSlugs = new Set<string>([root.slug]);
                                              for (const l1 of l1s) {
                                                removedSlugs.add(l1.slug);
                                                await deleteDoc(doc(db, 'categories', l1.slug));
                                                const l2s = dynamicCategories.filter(c => c.parentId === l1.slug);
                                                for (const l2 of l2s) {
                                                  removedSlugs.add(l2.slug);
                                                  await deleteDoc(doc(db, 'categories', l2.slug));
                                                }
                                              }
                                              setDynamicCategories(prev => prev.filter(c => !removedSlugs.has(c.slug)));
                                            }
                                          }}
                                          className="p-2 text-red-500/20 hover:text-red-500 transition-colors"
                                        >
                                          <Trash2 size={18} />
                                        </button>
                                     </div>
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                     {dynamicCategories.filter(c => c.level === 1 && c.parentId === root.slug).map(l1 => (
                                        <div key={l1.slug} className="p-5 bg-fg/5 rounded-3xl border border-fg/10 space-y-4">
                                           <div className="flex items-center justify-between">
                                              <div className="flex items-center gap-3">
                                                 <div className="w-8 h-8 rounded-lg bg-fg/5 flex items-center justify-center text-xl overflow-hidden">
                                                   {l1.imageUrl ? (
                                                     <img src={l1.imageUrl} alt={l1.name} className="w-full h-full object-cover" />
                                                   ) : (
                                                     <span>{l1.icon}</span>
                                                   )}
                                                 </div>
                                                 <span className="font-bold text-sm tracking-tight">{l1.name}</span>
                                              </div>
                                              <div className="flex gap-2">
                                                 <button 
                                                   onClick={() => setEditingCategory(l1)}
                                                   className="text-fg/20 hover:text-fg"
                                                 ><Settings size={14} /></button>
                                                 <button 
                                                   onClick={async () => {
                                                      if (confirm('حذف هذا الصنف؟')) {
                                                        await deleteDoc(doc(db, 'categories', l1.slug));
                                                        setDynamicCategories(prev => prev.filter(c => c.slug !== l1.slug));
                                                      }
                                                   }}
                                                   className="text-red-500/20 hover:text-red-500"
                                                 ><Trash2 size={14} /></button>
                                              </div>
                                           </div>
                                           <div className="flex flex-wrap gap-2">
                                              {dynamicCategories.filter(c => c.level === 2 && c.parentId === l1.slug).map(l2 => (
                                                 <div key={l2.slug} className="px-3 py-1.5 bg-fg/10 border border-fg/5 rounded-xl flex items-center gap-2 group/l2">
                                                    <div className="w-5 h-5 flex items-center justify-center overflow-hidden">
                                                      {l2.imageUrl ? (
                                                        <img src={l2.imageUrl} alt={l2.name} className="w-full h-full object-cover rounded-sm" />
                                                      ) : (
                                                        <span className="text-xs">{l2.icon}</span>
                                                      )}
                                                    </div>
                                                    <span className="text-[10px] font-bold text-fg/50">{l2.name}</span>
                                                    <div className="flex gap-1">
                                                        <button 
                                                          onClick={() => setEditingCategory(l2)}
                                                          className="opacity-0 group-hover/l2:opacity-100 text-fg/20 hover:text-fg"
                                                        ><Settings size={10} /></button>
                                                        <button 
                                                          onClick={async () => {
                                                             if (confirm('حذف؟')) {
                                                               await deleteDoc(doc(db, 'categories', l2.slug));
                                                               setDynamicCategories(prev => prev.filter(c => c.slug !== l2.slug));
                                                             }
                                                          }}
                                                          className="opacity-0 group-hover/l2:opacity-100 text-red-500/50 hover:text-red-500"
                                                        ><X size={10} /></button>
                                                    </div>
                                                 </div>
                                              ))}
                                              <button 
                                                onClick={() => setEditingCategory({ level: 2, parentId: l1.slug } as any)}
                                                className="px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-xl text-[10px] font-bold text-red-600 dark:text-red-400 hover:bg-red-500/20"
                                              >
                                                + إضافة
                                              </button>
                                           </div>
                                        </div>
                                     ))}
                                     <button 
                                       onClick={() => setEditingCategory({ level: 1, parentId: root.slug } as any)}
                                       className="p-5 border-2 border-dashed border-fg/10 rounded-3xl flex items-center justify-center gap-2 text-fg/20 hover:text-red-500 hover:border-red-500/35 transition-all group"
                                     >
                                        <PlusCircle size={20} className="group-hover:scale-110 transition-transform" />
                                        <span className="font-bold text-sm">إضافة صنف مستوى 1 لـ {root.name}</span>
                                     </button>
                                  </div>
                               </div>
                            ))}
                         </div>
                         
                         {editingCategory && (
                            <CategoryAdminModal 
                               category={Object.keys(editingCategory).length === 0 || editingCategory.level !== undefined && !editingCategory.slug ? editingCategory : editingCategory}
                               categories={dynamicCategories} 
                               onClose={() => setEditingCategory(null)} 
                               onSave={() => { setEditingCategory(null); loadCatalog(true); }} 
                            />
                         )}
                      </motion.div>
                    )}

                    {adminTab === 'users' && (
                      <motion.div
                        key="users-tab"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 sm:pb-6 border-b border-fg/5">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-black">إدارة المستخدمين والأدوار</h3>
                            <p className="text-xs text-fg/50 mt-1">
                              {profile?.isSuperAdmin
                                ? 'بصفتك SuperAdmin لديك جميع الصلاحيات لإدارة الأدوار والأرصدة وحذف الحسابات.'
                                : 'عرض قائمة المستخدمين (تغيير الأدوار متاح فقط للـ SuperAdmin).'}
                            </p>
                          </div>
                          <div className="relative w-full md:w-96">
                             <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-fg/40" size={18} />
                             <input 
                               type="text" 
                               value={userSearchQuery}
                               onChange={(e) => setUserSearchQuery(e.target.value)}
                               placeholder="ابحث بالاسم أو البريد الإلكتروني..." 
                               className="w-full bg-fg/[0.03] border border-fg/10 rounded-2xl py-3 pr-12 pl-4 text-sm focus:border-red-500 focus:bg-fg/[0.05] outline-none transition-all min-h-[44px]"
                             />
                          </div>
                        </div>

                        <div className="overflow-x-auto -mx-2 px-2">
                          <table className="w-full min-w-[680px] text-right border-separate border-spacing-y-2">
                            <thead>
                              <tr className="text-fg/40 text-xs uppercase tracking-wider font-bold">
                                <th className="px-4 py-3 font-medium">المستخدم</th>
                                <th className="px-4 py-3 font-medium">البريد الإلكتروني</th>
                                <th className="px-4 py-3 font-medium">الرصيد</th>
                                <th className="px-4 py-3 font-medium">الدور</th>
                                <th className="px-4 py-3 font-medium text-left">الصلاحيات والإجراءات</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredUsers.map(u => {
                                const isPrimaryOwner = u.email === 'aminehasni20@gmail.com';
                                const canManageTarget = Boolean(profile?.isSuperAdmin) && !isPrimaryOwner && user?.uid !== u.userId;
                                return (
                                  <tr key={u.userId} className="bg-fg/[0.02] hover:bg-fg/[0.04] transition-colors rounded-2xl overflow-hidden group">
                                    <td className="px-4 py-3 rounded-r-2xl border-y border-r border-transparent group-hover:border-fg/5">
                                      <div className="flex items-center gap-3">
                                        {u.photoURL ? (
                                          <img src={u.photoURL} alt="" className="w-10 h-10 rounded-full border border-fg/10 object-cover" />
                                        ) : (
                                          <div className="w-10 h-10 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center font-bold">
                                            {u.displayName?.[0] || 'U'}
                                          </div>
                                        )}
                                        <p className="font-bold text-sm">{u.displayName}</p>
                                      </div>
                                    </td>
                                    <td className="px-4 py-3 border-y border-transparent group-hover:border-fg/5 text-sm text-fg/60">
                                      {u.email}
                                    </td>
                                    <td className="px-4 py-3 border-y border-transparent group-hover:border-fg/5">
                                      <span className="font-black text-sm text-emerald-500">{(Number(u.balance) || 0).toFixed(3)} DT</span>
                                    </td>
                                    <td className="px-4 py-3 border-y border-transparent group-hover:border-fg/5">
                                      {u.role === 'superadmin' ? (
                                        <span className="inline-flex items-center gap-1.5 bg-red-600 text-white px-2.5 py-1 rounded-md text-xs font-bold shadow-sm">
                                          <Crown size={12} /> سوبر أدمن
                                        </span>
                                      ) : u.role === 'admin' ? (
                                        <span className="inline-flex items-center gap-1.5 bg-red-500/10 text-red-600 dark:text-red-400 px-2.5 py-1 rounded-md text-xs font-bold border border-red-500/25">
                                          <Shield size={12} /> مدير
                                        </span>
                                      ) : (
                                        <span className="bg-fg/5 text-fg/50 px-2.5 py-1 rounded-md text-xs font-bold">عميل</span>
                                      )}
                                    </td>
                                    <td className="px-4 py-3 rounded-l-2xl border-y border-l border-transparent group-hover:border-fg/5 text-left">
                                      <div className="flex items-center justify-end gap-2 flex-wrap">
                                        {profile?.isSuperAdmin && (
                                          <button
                                            onClick={() => {
                                              setEditingBalanceUser(u);
                                              setNewBalanceInput(String(Number(u.balance) || 0));
                                            }}
                                            className="text-xs px-3 py-1.5 font-bold rounded-xl border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10 transition-all"
                                          >
                                            تعديل الرصيد
                                          </button>
                                        )}
                                        {canManageTarget && (
                                          <>
                                            <select
                                              value={u.role || 'user'}
                                              onChange={async (e) => {
                                                const nextRole = e.target.value as UserRole;
                                                const adminDocRef = doc(db, 'admins', u.userId);
                                                try {
                                                  if (nextRole === 'user') {
                                                    await deleteDoc(adminDocRef);
                                                    setAdminRecords(prev => {
                                                      const next = { ...prev };
                                                      delete next[u.userId];
                                                      return next;
                                                    });
                                                    toast.success(`تم إرجاع ${u.displayName} إلى دور عميل`);
                                                  } else {
                                                    await setDoc(adminDocRef, {
                                                      email: u.email,
                                                      role: nextRole,
                                                      assignedAt: serverTimestamp(),
                                                      assignedBy: user!.uid,
                                                    });
                                                    setAdminRecords(prev => ({
                                                      ...prev,
                                                      [u.userId]: {
                                                        userId: u.userId,
                                                        email: u.email,
                                                        role: nextRole,
                                                        assignedBy: user!.uid,
                                                      },
                                                    }));
                                                    toast.success(
                                                      nextRole === 'superadmin'
                                                        ? `تم منح ${u.displayName} دور SuperAdmin بكامل الصلاحيات`
                                                        : `تم ترقية ${u.displayName} إلى مدير`
                                                    );
                                                  }
                                                } catch (err) {
                                                  handleFirestoreError(err, OperationType.WRITE, `admins/${u.userId}`);
                                                }
                                              }}
                                              className="bg-bg/80 border border-fg/15 rounded-xl text-xs px-3 py-1.5 font-bold outline-none focus:border-red-500 cursor-pointer"
                                            >
                                              <option value="user">عميل (User)</option>
                                              <option value="admin">مدير (Admin)</option>
                                              <option value="superadmin">سوبر أدمن (SuperAdmin)</option>
                                            </select>
                                            <button
                                              onClick={async () => {
                                                if (!confirm(`هل أنت متأكد من حذف حساب المستخدم ${u.email} نهائياً؟`)) return;
                                                try {
                                                  if (adminRecords[u.userId]) {
                                                    await deleteDoc(doc(db, 'admins', u.userId));
                                                  }
                                                  await deleteDoc(doc(db, 'users', u.userId));
                                                  setAllUsers(prev => prev.filter(item => item.userId !== u.userId));
                                                  setAdminRecords(prev => {
                                                    const next = { ...prev };
                                                    delete next[u.userId];
                                                    return next;
                                                  });
                                                  toast.success('تم حذف المستخدم');
                                                } catch (err) {
                                                  handleFirestoreError(err, OperationType.DELETE, `users/${u.userId}`);
                                                }
                                              }}
                                              className="p-1.5 text-red-500/70 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                                              title="حذف المستخدم"
                                            >
                                              <Trash2 size={15} />
                                            </button>
                                          </>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                          {filteredUsers.length === 0 && (
                            <div className="py-20 text-center text-fg/40 border-2 border-dashed border-fg/10 rounded-3xl mt-4">
                              <Users size={48} className="mx-auto mb-4 opacity-20" />
                              <p>لا يوجد مستخدمين للبحث</p>
                            </div>
                          )}
                        </div>

                        {editingBalanceUser && profile?.isSuperAdmin && (
                          <div className="fixed inset-0 z-[210] flex items-center justify-center p-4">
                            <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={() => setEditingBalanceUser(null)} />
                            <div className="relative bg-panel border border-fg/10 rounded-3xl p-6 w-full max-w-md space-y-5 text-right" dir="rtl">
                              <div className="flex items-center justify-between">
                                <h4 className="text-lg font-black">تعديل رصيد المستخدم</h4>
                                <button onClick={() => setEditingBalanceUser(null)} className="p-2 bg-fg/5 rounded-full hover:bg-fg/10">
                                  <X size={16} />
                                </button>
                              </div>
                              <p className="text-xs text-fg/60">
                                المستخدم: <span className="font-bold text-fg">{editingBalanceUser.displayName}</span> ({editingBalanceUser.email})
                              </p>
                              <div>
                                <label className="block text-xs font-bold text-fg/60 mb-2">الرصيد الجديد (DT)</label>
                                <input
                                  type="number"
                                  step="0.001"
                                  min="0"
                                  value={newBalanceInput}
                                  onChange={(e) => setNewBalanceInput(e.target.value)}
                                  className="w-full bg-fg/5 border border-fg/10 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:border-emerald-500"
                                />
                              </div>
                              <div className="flex gap-3 pt-2">
                                <button
                                  onClick={() => setEditingBalanceUser(null)}
                                  className="flex-1 py-2.5 bg-fg/5 hover:bg-fg/10 rounded-xl font-bold text-sm"
                                >
                                  إلغاء
                                </button>
                                <button
                                  onClick={async () => {
                                    const parsed = Number(newBalanceInput);
                                    if (!Number.isFinite(parsed) || parsed < 0) {
                                      toast.error('الرجاء إدخال رصيد صالح');
                                      return;
                                    }
                                    try {
                                      await updateDoc(doc(db, 'users', editingBalanceUser.userId), {
                                        balance: parsed,
                                        updatedAt: serverTimestamp(),
                                      });
                                      setAllUsers(prev => prev.map(item => item.userId === editingBalanceUser.userId ? { ...item, balance: parsed } : item));
                                      toast.success('تم تحديث الرصيد بنجاح');
                                      setEditingBalanceUser(null);
                                    } catch (err) {
                                      handleFirestoreError(err, OperationType.UPDATE, `users/${editingBalanceUser.userId}`);
                                    }
                                  }}
                                  className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black text-sm"
                                >
                                  حفظ الرصيد
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {adminTab === 'gifts' && (
                      <motion.div
                        key="gifts-tab"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                          <h3 className="text-xl sm:text-2xl font-black">كودات الهدايا</h3>
                          <button
                            onClick={() => setEditingGiftCode({})} 
                            className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition-colors"
                          >
                            إضافة كود جديد
                          </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                          {giftCodes.map((g) => (
                             <div key={g.id} className="bg-panel border border-fg/10 rounded-2xl p-6 hover:shadow-xl transition-all group relative">
                                <h3 className="font-mono font-black text-2xl mb-1 text-center tracking-[0.2em] text-rose-400">{g.code}</h3>
                                <p className="text-sm text-center font-bold text-fg/60 mb-6">{g.type === 'discount' ? `تخفيض ${g.value}%` : `رصيد ${g.value} د.ت`}</p>
                                <div className="flex justify-center">
                                  <span className={`text-xs font-bold px-3 py-1.5 rounded-xl ${g.status === 'active' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-fg/5 text-fg/40'}`}>
                                    {g.status === 'active' ? 'فعال' : (g.status === 'used' ? 'مستعمل' : 'منتهي')}
                                  </span>
                                </div>
                                <button onClick={async () => {
                                  if (confirm('حذف هذا الكود؟')) {
                                    try {
                                      await deleteDoc(doc(db, 'giftCodes', g.id));
                                      setGiftCodes(prev => prev.filter(item => item.id !== g.id));
                                    } catch (e) {
                                      handleFirestoreError(e, OperationType.DELETE, `giftCodes/${g.id}`);
                                    }
                                  }
                                }} className="absolute top-4 right-4 p-2 bg-fg/5 rounded-xl hover:bg-red-500 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                                  <Trash size={16} />
                                </button>
                             </div>
                          ))}
                          {giftCodes.length === 0 && (
                            <div className="col-span-full py-12 text-center text-fg/40 border-2 border-dashed border-fg/10 rounded-3xl">
                              <Ticket size={48} className="mx-auto mb-4 opacity-20" />
                              <p>لا توجد كودات هدايا حاليا</p>
                            </div>
                          )}
                        </div>
                         {editingGiftCode && (
                            <GiftAdminModal 
                               giftCode={Object.keys(editingGiftCode).length === 0 ? null : editingGiftCode}
                               onClose={() => setEditingGiftCode(null)}
                               onSave={() => { setEditingGiftCode(null); loadAdminTabData('gifts', true); }}
                            />
                         )}
                      </motion.div>
                    )}

                    {adminTab === 'accounts' && (
                      <motion.div
                        key="accounts-tab"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                         <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
                            <h3 className="text-xl sm:text-2xl font-black">إدارة الأصناف والحسابات</h3>
                            <button
                              onClick={() => setEditingAccountCat({})}
                              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold transition-colors"
                            >
                              إضافة صنف جديد
                            </button>
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                           {accountCategories.map((ac) => (
                              <div key={ac.id} className="bg-panel border border-fg/10 rounded-3xl p-6 hover:shadow-xl transition-all relative group flex flex-col justify-between">
                                 <div>
                                    <div className="flex items-center gap-4 mb-4">
                                       <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden ${ac.bg} ${ac.color}`}>
                                          {ac.imageUrl ? (
                                            <img src={ac.imageUrl} alt={ac.title} className="w-full h-full object-cover" />
                                          ) : (
                                            <Monitor size={24} />
                                          )}
                                       </div>
                                       <div>
                                          <h3 className="font-bold text-lg leading-tight">{ac.title}</h3>
                                          <span className="text-xs text-fg/40 font-bold">{ac.count} حساب متوفر</span>
                                       </div>
                                    </div>
                                    <p className="text-sm text-fg/60 leading-relaxed mb-6 line-clamp-2">{ac.desc}</p>
                                 </div>
                                 <div className="flex gap-2">
                                     <button onClick={() => setEditingAccountCat(ac)} className="grow p-3 bg-fg/5 rounded-xl hover:bg-fg/10 transition-colors font-bold text-sm flex items-center justify-center gap-2">
                                       <Edit2 size={16} />
                                       تعديل
                                     </button>
                                     <button onClick={async () => {
                                        if (confirm('تحذير: سيتم حذف هذا الصنف من واجهة الحسابات نهائيا. متأكد؟')) {
                                          try {
                                             await deleteDoc(doc(db, 'accountCategories', ac.id));
                                             setAccountCategories(prev => prev.filter(item => item.id !== ac.id));
                                          } catch (e) {
                                            handleFirestoreError(e, OperationType.DELETE, `accountCategories/${ac.id}`);
                                          }
                                        }
                                     }} className="p-3 bg-fg/5 rounded-xl hover:bg-red-500 hover:text-white transition-colors text-red-500">
                                       <Trash size={16} />
                                     </button>
                                 </div>
                              </div>
                           ))}
                           {accountCategories.length === 0 && (
                              <div className="col-span-full py-12 text-center text-fg/40 border-2 border-dashed border-fg/10 rounded-3xl">
                                <Monitor size={48} className="mx-auto mb-4 opacity-20" />
                                <p>قم بإضافة أصناف حسابات جديدة للبيع</p>
                              </div>
                           )}
                         </div>
                         {editingAccountCat && (
                            <AccountAdminModal 
                               accountCat={Object.keys(editingAccountCat).length === 0 ? null : editingAccountCat}
                               onClose={() => setEditingAccountCat(null)}
                               onSave={() => { setEditingAccountCat(null); loadCatalog(true); }}
                            />
                         )}
                      </motion.div>
                    )}

                    {adminTab === 'hero' && (
                      <motion.div
                        key="hero-tab"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                         <div className="flex flex-wrap justify-between items-center gap-3 mb-6 sm:mb-8 pb-4 sm:pb-6 border-b border-fg/5">
                            <div>
                               <h2 className="text-xl sm:text-2xl font-black mb-1 flex items-center gap-2">
                                  <ImageIcon className="text-red-600 dark:text-red-500" />
                                  إدارة اللافتات
                               </h2>
                               <p className="text-fg/40 text-xs sm:text-sm">أضف لافتات الصفحة الرئيسية وحذفها</p>
                            </div>
                            <button onClick={() => setEditingHeroSlide({})} className="bg-fg text-bg px-4 sm:px-6 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold hover:bg-fg/90 transition-colors flex items-center gap-2">
                               <Plus size={17} />
                               إضافة لافتة
                            </button>
                         </div>

                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                            {heroSlides.map((slide, i) => (
                               <div key={slide.id || i} className="bg-fg/[0.02] border border-fg/5 rounded-2xl p-6 relative group overflow-hidden">
                                  <div className="flex justify-between items-start mb-4 relative z-10">
                                    <div className="flex items-center gap-2">
                                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${slide.accent} flex items-center justify-center text-white font-bold`}>
                                        {i + 1}
                                      </div>
                                    </div>
                                    <div className="flex gap-2">
                                       <button onClick={() => setEditingHeroSlide(slide)} className="p-2 bg-fg/5 rounded-xl hover:bg-fg/10 transition-colors text-fg/60 hover:text-fg">
                                          <Edit2 size={16} />
                                       </button>
                                       <button onClick={async () => {
                                          if (confirm('هل أنت متأكد؟')) {
                                             try {
                                                if (!slide.id.startsWith('default-')) {
                                                  await deleteDoc(doc(db, 'heroSlides', slide.id));
                                                  setHeroSlides(prev => prev.filter(item => item.id !== slide.id));
                                                } else {
                                                  toast.error('للحذف، الرجاء إضافة لافتات جديدة وسوف تحذف اللافتات الافتراضية تلقائياً.');
                                                }
                                             } catch (e) {
                                               handleFirestoreError(e, OperationType.DELETE, `heroSlides/${slide.id}`);
                                             }
                                          }
                                       }} className="p-2 bg-red-500/10 rounded-xl hover:bg-red-500/20 transition-colors text-red-500">
                                          <Trash2 size={16} />
                                       </button>
                                    </div>
                                  </div>
                                  <h3 className="font-bold text-lg mb-2 relative z-10">{slide.title}</h3>
                                  <p className="text-fg/60 text-sm mb-4 line-clamp-2 relative z-10">{slide.subtitle}</p>
                                  <div className="flex gap-2 relative z-10">
                                    {slide.emojis?.map((emoji: string, j: number) => (
                                      <span key={j} className="w-8 h-8 flex items-center justify-center bg-fg/5 rounded-full">{emoji}</span>
                                    ))}
                                  </div>
                               </div>
                            ))}
                            {heroSlides.length === 0 && (
                               <div className="col-span-full py-16 text-center text-fg/40">
                                 <ImageIcon size={48} className="mx-auto mb-4 opacity-20" />
                                 <p>لا توجد لافتات حالياً</p>
                               </div>
                            )}
                         </div>
                         {editingHeroSlide && (
                            <HeroAdminModal
                               slide={Object.keys(editingHeroSlide).length === 0 ? null : editingHeroSlide}
                               categories={dynamicCategories}
                               onClose={() => setEditingHeroSlide(null)}
                               onSave={() => { setEditingHeroSlide(null); loadCatalog(true); }}
                            />
                         )}
                      </motion.div>
                    )}
                    {adminTab === 'p2p' && (
                      <motion.div
                        key="p2p-tab"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-fg/5">
                          <h3 className="text-xl sm:text-2xl font-black">طلبات بيع الحسابات (P2P)</h3>
                        </div>
                        <div className="space-y-4">
                          {allP2PRequests.map((req) => (
                            <div key={req.id} className="bg-panel border border-fg/10 rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row gap-4 sm:gap-6 justify-between items-start md:items-center">
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-3 flex-wrap">
                                  <h4 className="font-bold text-lg">{req.accountType}</h4>
                                  <span className="text-sm font-black text-emerald-400">{(Number(req.price) || 0).toFixed(3)} DT</span>
                                  <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${
                                    req.status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
                                    req.status === 'approved' ? 'bg-blue-500/10 text-blue-500' :
                                    req.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                                    'bg-red-500/10 text-red-500'
                                  }`}>
                                    {req.status}
                                  </span>
                                </div>
                                <p className="text-sm text-fg/70">{req.description}</p>
                                <p className="text-xs text-fg/40 font-mono">
                                  {req.userEmail || req.userId} • {req.phone}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <select
                                  value={req.status || 'pending'}
                                  onChange={async (e) => {
                                    const nextStatus = e.target.value;
                                    try {
                                      await updateDoc(doc(db, 'p2pRequests', req.id), { status: nextStatus });
                                      setAllP2PRequests(prev => prev.map(r => r.id === req.id ? { ...r, status: nextStatus } : r));
                                      toast.success('تم تحديث حالة طلب P2P');
                                    } catch (err) {
                                      handleFirestoreError(err, OperationType.UPDATE, `p2pRequests/${req.id}`);
                                    }
                                  }}
                                  className="bg-fg/5 border border-fg/10 rounded-xl px-3 py-2 text-xs font-bold outline-none cursor-pointer"
                                >
                                  <option value="pending">pending</option>
                                  <option value="approved">approved</option>
                                  <option value="completed">completed</option>
                                  <option value="rejected">rejected</option>
                                </select>
                                <button
                                  onClick={async () => {
                                    if (!confirm('حذف طلب P2P هذا؟')) return;
                                    try {
                                      await deleteDoc(doc(db, 'p2pRequests', req.id));
                                      setAllP2PRequests(prev => prev.filter(r => r.id !== req.id));
                                      toast.success('تم الحذف');
                                    } catch (err) {
                                      handleFirestoreError(err, OperationType.DELETE, `p2pRequests/${req.id}`);
                                    }
                                  }}
                                  className="p-2 bg-red-500/10 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-colors"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </div>
                          ))}
                          {allP2PRequests.length === 0 && (
                            <div className="py-20 text-center text-fg/40 border-2 border-dashed border-fg/10 rounded-3xl">
                              <ShieldCheck size={48} className="mx-auto mb-4 opacity-20" />
                              <p>لا توجد طلبات P2P حالياً</p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              {sqlExportMode && (
                <SqlExportModal
                  initialMode={sqlExportMode}
                  products={products}
                  categories={dynamicCategories}
                  accountCategories={accountCategories}
                  heroSlides={heroSlides}
                  users={enrichedUsers}
                  orders={allOrders}
                  serviceRequests={allServiceRequests}
                  giftCodes={giftCodes}
                  onClose={() => setSqlExportMode(null)}
                />
              )}
            </motion.div>
          )}

          {currentTab === 'requests' && (
            <motion.div
              key="user-requests"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8 mb-12 sm:mb-20 space-y-5 sm:space-y-6"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 sm:mb-10">
                 <div>
                    <h2 className="text-2xl sm:text-3xl font-black mb-1.5 flex items-center gap-2.5 sm:gap-3">
                      <MessageSquare className="text-red-600 dark:text-red-500" />
                      طلباتي
                    </h2>
                    <p className="text-fg/40 text-xs sm:text-sm">تابع حالة طلباتك للخدمات الإضافية</p>
                 </div>
                 <button onClick={() => setIsRequestModalOpen(true)} className="w-full sm:w-auto justify-center bg-red-600 hover:bg-red-700 text-white px-5 py-3 min-h-[44px] rounded-xl font-bold text-sm flex items-center gap-2 transition-colors shadow-lg shadow-red-600/20">
                    <Plus size={18} />
                    طلب خدمة جديدة
                 </button>
              </div>

              {serviceRequests.length === 0 ? (
                <div className="py-16 sm:py-20 px-4 text-center bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[3rem]">
                   <MessageSquare className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-5 text-fg/20" />
                   <h3 className="text-lg sm:text-xl font-bold mb-2">ما عندك حتى طلب حاليا</h3>
                   <p className="text-fg/40 text-sm mb-6 sm:mb-8 max-w-sm mx-auto">إذا كنت تفركس على خدمة مش موجودة في الموقع، تنجم تطلبها منا واحنا نوفروهالك.</p>
                   <button onClick={() => setIsRequestModalOpen(true)} className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3 min-h-[44px] rounded-2xl transition-colors">أطلب خدمة</button>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {serviceRequests.map(req => (
                    <div key={req.id} className="bg-panel border border-fg/10 rounded-2xl px-4 sm:px-6 py-4 sm:py-5 hover:border-red-500/45 transition-colors flex flex-col md:flex-row gap-3.5 sm:gap-4 justify-between md:items-center">
                       <div className="min-w-0">
                         <h3 className="font-bold text-base sm:text-lg mb-1">{req.title}</h3>
                         <p className="text-xs sm:text-sm text-fg/60 line-clamp-2 sm:line-clamp-1">{req.description}</p>
                       </div>
                       <div className="flex items-center justify-between sm:justify-end gap-2.5 sm:gap-4 shrink-0 pt-2 border-t border-fg/5 md:border-t-0 md:pt-0">
                         <span className="text-xs text-fg/40 font-mono">
                           {req.createdAt?.seconds ? new Date(req.createdAt.seconds * 1000).toLocaleDateString() : 'الآن'}
                         </span>
                         <div className="flex items-center gap-2">
                           <span className={`px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold ${
                              req.status === 'pending' ? 'bg-amber-500/10 text-amber-500' :
                              req.status === 'in-progress' ? 'bg-blue-500/10 text-blue-500' :
                              req.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' :
                              'bg-red-500/10 text-red-500'
                           }`}>
                             {req.status === 'pending' ? 'قيد المراجعة' :
                              req.status === 'in-progress' ? 'قيد التنفيذ' :
                              req.status === 'completed' ? 'مكتمل' : 'مرفوض'}
                           </span>
                           <button onClick={() => handleOpenChatWithCheck(() => setSelectedRequestChat(req))} className="relative w-10 h-10 flex items-center justify-center bg-red-500/10 hover:bg-red-600 text-red-600 dark:text-red-400 hover:text-white rounded-xl transition-colors shrink-0" aria-label="فتح المحادثة">
                             <MessageSquare size={18} />
                             {req.unreadMessagesUser ? (
                               <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-white rounded-full flex items-center justify-center text-[10px]">
                                 {req.unreadMessagesUser}
                               </span>
                             ) : null}
                           </button>
                         </div>
                       </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {currentTab === 'orders' && (
            <motion.div
              key="user-orders"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8 mb-12 sm:mb-20"
            >
               <div className="flex items-center gap-3.5 sm:gap-4 mb-6 sm:mb-10">
                 <button onClick={() => setCurrentTab('profile')} className="w-11 h-11 sm:w-12 sm:h-12 bg-fg/5 hover:bg-fg/10 rounded-2xl flex items-center justify-center transition-all shrink-0" aria-label="العودة للملف الشخصي">
                   <ChevronRight size={22} />
                 </button>
                 <div>
                   <h2 className="text-2xl sm:text-3xl font-black">قائمة طلبياتي</h2>
                   <p className="text-fg/40 text-xs sm:text-sm mt-0.5">يمكنك متابعة حالة الطلبيات الخاصة بك هنا</p>
                 </div>
               </div>

               {!user ? (
                  <div className="py-16 sm:py-20 px-4 text-center bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[3rem]">
                     <h2 className="text-lg sm:text-xl font-bold mb-4">الرجاء تسجيل الدخول أولاً</h2>
                     <button onClick={handleLogin} className="px-8 py-3 min-h-[44px] bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 transition-all">تسجيل الدخول</button>
                  </div>
               ) : orders.length === 0 ? (
                  <div className="py-16 sm:py-20 px-4 text-center bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[3rem]">
                     <ShoppingBag size={44} className="mx-auto text-fg/20 mb-5" />
                     <h2 className="text-lg sm:text-xl font-bold mb-4">ما عندك حتى طلبية حالياً</h2>
                     <button onClick={() => setCurrentTab('shop')} className="px-8 py-3 min-h-[44px] bg-red-600 border border-red-600 font-bold rounded-2xl hover:bg-red-700 transition-all shadow-lg text-white">تسوق الآن</button>
                  </div>
               ) : (
                  <div className="space-y-4 sm:space-y-6">
                    {orders.map(order => (
                       <div key={order.orderId} className="bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[2.5rem] p-4 sm:p-6 hover:bg-fg/[0.04] transition-all">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6 mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-fg/5">
                             <div>
                                <p className="text-[10px] uppercase font-black tracking-widest text-fg/40 mb-1">الطلب # {order.orderId.slice(-6)}</p>
                                <p className="font-bold text-sm sm:text-base">{order.createdAt?.toDate?.().toLocaleDateString('ar-TN', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                             </div>
                             <div className="w-full sm:w-auto flex flex-col sm:items-end gap-2.5 sm:gap-3">
                                <div className="flex items-center justify-between sm:justify-end gap-3 w-full">
                                  <span className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-bold ${
                                    order.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                                    order.status === 'cancelled' ? 'bg-red-500/10 text-red-500 border border-red-500/20' :
                                    order.status === 'paid' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                                    'bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20'
                                  }`}>
                                    {order.status === 'completed' ? 'تم التنفيذ ✅' : 
                                     order.status === 'cancelled' ? 'ملغى ❌' : 
                                     order.status === 'paid' ? 'بانتظار التأكيد ⏳' : 
                                     'بانتظار الدفع 💳'}
                                  </span>
                                  <div className="text-xl sm:text-2xl font-black text-red-600 dark:text-red-400 tabular-nums">
                                     {(Number(order.total) || 0).toFixed(3)}
                                     <span className="text-xs sm:text-sm font-bold mr-1">DT</span>
                                  </div>
                                </div>
                                 <div className="w-full sm:w-auto flex gap-2">
                                   <button
                                     onClick={() => handleReorder(order)}
                                     className="flex-1 sm:flex-none relative px-4 py-2.5 min-h-[42px] bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5"
                                   >
                                     <RefreshCw size={14} /> إعادة الطلب
                                   </button>
                                   <button
                                     onClick={() => handleOpenChatWithCheck(() => setSelectedOrderChat(order))}
                                     className="flex-1 sm:flex-none relative px-4 py-2.5 min-h-[42px] bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl text-xs transition-all shadow-lg flex items-center justify-center gap-1.5"
                                   >
                                     <MessageSquare size={14} /> المحادثة
                                     {order.unreadMessagesUser ? (
                                       <span className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px]">
                                         {order.unreadMessagesUser}
                                       </span>
                                     ) : null}
                                   </button>
                                 </div>
                             </div>
                          </div>
                          <div className="space-y-2.5 sm:space-y-3">
                             {order.items.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-3 sm:gap-4 bg-fg/5 rounded-2xl p-2.5 sm:p-3">
                                   <div className="w-11 h-11 sm:w-12 sm:h-12 bg-fg/5 rounded-xl flex items-center justify-center text-2xl shrink-0 overflow-hidden">
                                      {item.imageUrl ? (
                                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                      ) : (
                                        item.image
                                      )}
                                   </div>
                                   <div className="flex-1 min-w-0">
                                      <p className="font-bold text-xs sm:text-sm truncate">{item.name}</p>
                                      <p className="text-[11px] sm:text-xs text-fg/40 tabular-nums">الكمية: {item.quantity}</p>
                                   </div>
                                </div>
                             ))}
                          </div>
                       </div>
                    ))}
                  </div>
               )}
            </motion.div>
          )}

          {currentTab === 'accounts' && (
            <motion.div
              key="accounts"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-8 mb-12 sm:mb-20"
            >
              <div className="text-center mb-8 sm:mb-16">
                 <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 sm:mb-4"><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">حسابات</span> للبيع</h2>
                 <p className="text-fg/40 text-sm sm:text-lg">أفضل الحسابات الجاهزة بأرخص الأسعار و التسليم فوري</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                 {accountCategories.map((cat, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="group relative bg-panel/80 backdrop-blur-xl border border-fg/10 rounded-3xl sm:rounded-[2rem] p-4 sm:p-5 cursor-pointer overflow-hidden transition-all duration-500 hover:border-red-500/35 hover:shadow-[0_15px_40px_-15px_rgba(220,38,38,0.28)] flex flex-col"
                    >
                       <div className="absolute inset-0 bg-gradient-to-br from-red-500/0 via-rose-500/0 to-red-500/0 group-hover:from-red-500/5 group-hover:via-rose-500/10 group-hover:to-red-500/5 transition-colors duration-500" />
                       
                       <div className="flex items-start justify-between mb-4 sm:mb-6 relative z-10">
                         <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 overflow-hidden ${cat.bg} ${cat.color} border border-fg/10 shadow-inner group-hover:scale-110 group-hover:rotate-[5deg] transition-all duration-500`}>
                            {cat.imageUrl ? (
                              <img src={cat.imageUrl} alt={cat.title} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-3xl">
                                 <Monitor size={26} />
                              </div>
                            )}
                         </div>
                         <div className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20 rounded-xl flex items-center gap-1.5 sm:gap-2 group-hover:bg-red-600 group-hover:text-white transition-colors duration-300">
                           <span className="w-2 h-2 rounded-full bg-current animate-pulse shadow-[0_0_8px_currentColor]" />
                           <span className="text-[11px] font-bold tracking-wider tabular-nums">{cat.count} متوفر</span>
                         </div>
                       </div>
                       
                       <div className="relative z-10 flex-1 flex flex-col text-right">
                          <h3 className="font-bold text-lg sm:text-xl mb-1.5 sm:mb-2 text-fg group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">{cat.title}</h3>
                          <p className="text-xs sm:text-sm text-fg/50 mb-4 sm:mb-6 leading-relaxed group-hover:text-fg/70 transition-colors line-clamp-2 flex-1">{cat.desc}</p>
                          
                          <div className="mt-auto pt-3.5 sm:pt-4 border-t border-fg/10 flex items-center justify-between text-red-600 dark:text-red-400 group-hover:translate-x-[-4px] transition-transform duration-300">
                            <span className="text-xs sm:text-sm font-semibold">تصفح الحسابات</span>
                            <ArrowLeft size={16} className="sm:opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                       </div>
                    </motion.div>
                 ))}
                 {accountCategories.length === 0 && (
                   <div className="col-span-full py-16 sm:py-20 flex flex-col items-center justify-center text-fg/30 border-2 border-dashed border-fg/10 rounded-3xl sm:rounded-[3rem] bg-fg/[0.01] backdrop-blur-sm">
                     <Monitor size={44} className="mb-4 opacity-20" />
                     <p className="text-base sm:text-lg font-medium">لا توجد أصناف حاليا</p>
                   </div>
                 )}
              </div>

              <div className="mt-8 sm:mt-12 bg-gradient-to-br from-red-600 to-rose-700 rounded-3xl sm:rounded-[3rem] p-6 sm:p-8 md:p-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 text-center md:text-right shadow-xl shadow-red-600/20">
                 <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
                 <div className="relative z-10 space-y-3 sm:space-y-4 max-w-xl">
                    <h3 className="text-2xl sm:text-3xl font-black">تحب تبيع حسابك؟</h3>
                    <p className="text-white/85 leading-relaxed text-xs sm:text-sm">إذا كان عندك حساب تحب تبيعو (ألعاب، نتفليكس الخ...)، تنجم تتواصل معانا ونحنا نتكفلو بالباقي مقابل نسبة بسيطة مالمبيعات.</p>
                 </div>
                 <button onClick={() => { if (!user) handleLogin(); else setIsP2PModalOpen(true); }} className="relative z-10 w-full md:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 min-h-[48px] bg-white text-red-700 rounded-2xl font-black text-sm sm:text-base hover:bg-white/90 transition-all flex items-center gap-2 shrink-0 shadow-lg">
                    <ShieldCheck size={20} />
                    وثق وتعهد ببيع الحساب
                 </button>
              </div>
            </motion.div>
          )}

          {currentTab === 'gift' && (
            <motion.div
              key="gift"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto px-3 sm:px-4 py-4 sm:py-8 mb-12 sm:mb-20"
            >
              <div className="text-center mb-8 sm:mb-16">
                 <div className="w-16 h-16 sm:w-20 sm:h-20 bg-red-600/10 text-red-600 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-4 sm:mb-6 relative">
                    <Gift size={32} className="animate-bounce sm:w-10 sm:h-10" />
                    <Sparkles className="absolute -top-2 -right-2 text-red-500" size={20} />
                 </div>
                 <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-2.5 sm:mb-4"><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">مكافآت</span> وهدايا</h2>
                 <p className="text-fg/40 text-sm sm:text-lg">استعمل كود الهدية أو ابعث كادو لأصحابك</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
                 {/* Redeem Code */}
                 <div className="bg-panel border border-fg/10 rounded-3xl sm:rounded-[2.5rem] p-5 sm:p-8 relative overflow-hidden group shadow-xl">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-red-500/10 rounded-full blur-3xl -mr-20 -mt-20 transition-transform group-hover:scale-150"></div>
                    <div className="relative z-10 w-full">
                       <h3 className="text-xl sm:text-2xl font-black mb-2 flex items-center gap-2.5 sm:gap-3">
                          <Ticket className="text-red-600 dark:text-red-400" />
                          عندك كود هدية؟
                       </h3>
                       <p className="text-xs sm:text-sm text-fg/60 mb-6 sm:mb-8 leading-relaxed">إذا كان عندك كود برومو والا كود هدية، دخلو لهنا باش تتحصل على رصيد ولا تخفيض.</p>
                       
                       <div className="space-y-3.5 sm:space-y-4">
                          <input 
                            type="text" 
                            placeholder="A1B2-C3D4-E5F6"
                            value={giftCodeInput}
                            onChange={(e) => setGiftCodeInput(e.target.value)}
                            disabled={giftProcessing}
                            className="w-full bg-fg/5 border border-fg/10 rounded-2xl px-4 sm:px-6 py-4 sm:py-5 font-mono text-center text-base sm:text-xl tracking-[0.12em] sm:tracking-[0.25em] text-red-600 dark:text-red-400 outline-none focus:border-red-500/50 transition-colors uppercase disabled:opacity-50"
                            maxLength={14}
                          />
                          <button 
                            disabled={giftProcessing || !giftCodeInput.trim()}
                            onClick={handleRedeemGiftCode}
                            className="w-full py-3.5 sm:py-4 min-h-[48px] bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black rounded-2xl transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                             {giftProcessing ? (
                               <>
                                 <Loader2 size={20} className="animate-spin" />
                                 <span>جاري التحقق...</span>
                               </>
                             ) : (
                               <>
                                 <CheckCircle2 size={20} />
                                 <span>استعمل الكود</span>
                               </>
                             )}
                          </button>
                       </div>
                    </div>
                 </div>

                 {/* Buy a Gift Card */}
                 <div className="bg-gradient-to-br from-red-600 to-rose-700 border border-white/10 rounded-3xl sm:rounded-[2.5rem] p-5 sm:p-8 relative overflow-hidden group shadow-xl text-white">
                    <div className="absolute top-0 left-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -ml-20 -mt-20 transition-transform group-hover:scale-150"></div>
                    <div className="relative z-10 h-full flex flex-col w-full">
                       <h3 className="text-xl sm:text-2xl font-black mb-2 flex items-center gap-2.5 sm:gap-3">
                          <CreditCard className="text-white" />
                          إهدي كادو
                       </h3>
                       <p className="text-xs sm:text-sm text-white/85 mb-6 sm:mb-8 leading-relaxed">تحب تفرح صاحبك ولا واحد من عايلتك؟ اشرتيلو بطاقة هدية و خليه يختار لي يحب من الموقع!</p>
                       
                       <div className="mt-auto space-y-3.5 sm:space-y-4">
                          <div className="grid grid-cols-3 gap-2">
                             {[10, 20, 50].map(amount => (
                               <button 
                                 key={amount} 
                                 onClick={() => setGiftAmount(amount)}
                                 className={`${giftAmount === amount ? 'bg-white text-red-700 border-white' : 'bg-black/20 text-white border-white/15 hover:bg-black/35'} border rounded-xl py-3 min-h-[44px] font-black text-base sm:text-lg transition-all flex items-center justify-center gap-1 tabular-nums`}
                               >
                                  {amount} <span className="text-xs opacity-70">DT</span>
                               </button>
                             ))}
                          </div>
                          <button 
                            disabled={giftProcessing}
                            onClick={handleBuyGiftCard}
                            className="w-full py-3.5 sm:py-4 min-h-[48px] bg-white text-red-700 font-black rounded-2xl hover:bg-white/90 transition-colors flex items-center justify-center gap-2 mt-2 sm:mt-4 disabled:opacity-75 shadow-lg"
                          >
                             {giftProcessing ? (
                               <>
                                 <Loader2 size={20} className="animate-spin" />
                                 <span>جاري الشراء...</span>
                               </>
                             ) : (
                               <>
                                 <Gift size={20} />
                                 <span>شراء بطاقة هدية</span>
                               </>
                             )}
                          </button>
                       </div>
                    </div>
                 </div>
              </div>
            </motion.div>
          )}

          {currentTab === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-5xl mx-auto px-3 sm:px-4 py-4 sm:py-8 mb-12 sm:mb-20"
            >
              <div className="text-center mb-8 sm:mb-16">
                 <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 sm:mb-4"><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">تواصل</span> معنا</h2>
                 <p className="text-fg/40 text-sm sm:text-lg">نحن هنا للإجابة على جميع استفساراتك وتقديم الدعم اللازم</p>
              </div>

              <div className="flex flex-col gap-4 sm:gap-6 max-w-4xl mx-auto">
                 {/* WhatsApp Only */}
                 <a href="https://wa.me/21655123456" target="_blank" rel="noopener noreferrer" className="w-full bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[3rem] p-6 sm:p-10 flex flex-col md:flex-row items-center text-center md:text-right gap-5 sm:gap-8 hover:bg-emerald-500/10 hover:border-emerald-500/20 transition-all group shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)]" />
                    <div className="w-16 h-16 sm:w-24 sm:h-24 bg-emerald-500/10 text-emerald-500 rounded-2xl sm:rounded-[2rem] flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-transform shrink-0 shadow-inner">
                       <MessageCircle size={34} className="sm:w-12 sm:h-12" />
                    </div>
                    <div className="flex-1 min-w-0">
                       <h3 className="text-xl sm:text-3xl font-black mb-1.5 sm:mb-2">تواصل معانا على واتساب</h3>
                       <p className="text-fg/50 text-xs sm:text-lg mb-3 sm:mb-4">نحن هنا للإجابة على جميع استفساراتك وتقديم الدعم اللازم في أسرع وقت.</p>
                       <p className="font-mono font-bold text-xl sm:text-3xl text-emerald-500 dark:text-emerald-400 group-hover:scale-105 transition-transform break-all" dir="ltr">+216 55 123 456</p>
                    </div>
                 </a>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                    {/* Facebook */}
                    <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="bg-fg/[0.02] border border-fg/5 rounded-2xl sm:rounded-[2rem] p-5 sm:p-6 flex flex-row sm:flex-col items-center text-right sm:text-center gap-4 hover:bg-blue-600/10 hover:border-blue-600/20 transition-all group shadow-xl relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1 bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.5)]" />
                       <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-600/10 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-6 transition-transform shadow-inner">
                          <svg fill="currentColor" viewBox="0 0 24 24" stroke="none" className="w-7 h-7 sm:w-8 sm:h-8">
                            <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
                          </svg>
                       </div>
                       <div>
                          <h3 className="font-bold text-sm sm:text-base mb-0.5 sm:mb-1">تواصل عبر فيسبوك</h3>
                          <p className="text-fg/40 text-xs">نحن نرد على جميع الرسائل</p>
                       </div>
                    </a>
                    
                    {/* Instagram */}
                    <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="bg-fg/[0.02] border border-fg/5 rounded-2xl sm:rounded-[2rem] p-5 sm:p-6 flex flex-row sm:flex-col items-center text-right sm:text-center gap-4 hover:bg-pink-600/10 hover:border-pink-600/20 transition-all group shadow-xl relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 to-purple-500 shadow-[0_0_20px_rgba(219,39,119,0.5)]" />
                       <div className="w-12 h-12 sm:w-16 sm:h-16 bg-pink-600/10 text-pink-500 rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-6 transition-transform shadow-inner">
                          <svg fill="currentColor" viewBox="0 0 24 24" stroke="none" className="w-7 h-7 sm:w-8 sm:h-8">
                            <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                          </svg>
                       </div>
                       <div>
                          <h3 className="font-bold text-sm sm:text-base mb-0.5 sm:mb-1">ديركت انستغرام</h3>
                          <p className="text-fg/40 text-xs">جاوب سريع على الانستا</p>
                       </div>
                    </a>
                    
                    {/* Discord */}
                    <a href="https://discord.gg/" target="_blank" rel="noopener noreferrer" className="bg-fg/[0.02] border border-fg/5 rounded-2xl sm:rounded-[2rem] p-5 sm:p-6 flex flex-row sm:flex-col items-center text-right sm:text-center gap-4 hover:bg-[#5865F2]/10 hover:border-[#5865F2]/20 transition-all group shadow-xl relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1 bg-[#5865F2] shadow-[0_0_20px_rgba(88,101,242,0.5)]" />
                       <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#5865F2]/10 text-[#5865F2] rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:-rotate-3 transition-transform shadow-inner">
                          <svg fill="currentColor" viewBox="0 0 24 24" stroke="none" className="w-7 h-7 sm:w-8 sm:h-8 transform translate-y-0.5">
                            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                          </svg>
                       </div>
                       <div>
                          <h3 className="font-bold text-sm sm:text-base mb-0.5 sm:mb-1">دعم الديسكورد</h3>
                          <p className="text-fg/40 text-xs">ادخل لسيرفر الديسكورد</p>
                       </div>
                    </a>
                 </div>
              </div>
            </motion.div>
          )}

          {currentTab === 'faq' && (
            <motion.div
              key="faq"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-4xl mx-auto px-3 sm:px-4 py-4 sm:py-8 mb-12 sm:mb-20"
            >
              <div className="text-center mb-8 sm:mb-16">
                 <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-3 sm:mb-4"><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-rose-500">الأسئلة</span> الشائعة</h2>
                 <p className="text-fg/40 text-sm sm:text-lg">كل ما تحتاج لمعرفته حول خدماتنا وطرق الدفع</p>
              </div>

              <div className="space-y-4">
                {[
                   { 
                     q: 'كيفاش نجم نشري من الموقع؟', 
                     a: 'عملية الشراء ساهلة برشا: تختار المنتج لي حاجتك بيه، تزيدو للسلة، وتكمل الطلب. مبعد تتوجه لقسم "محادثة الطلب" وين تلقى تفاصيل الدفع. بعد ما تخلص، تبعث وصول الدفع في المحادثة ويوصلك طلبك في أقرب وقت.' 
                   },
                   { 
                     q: 'شنوما طرق الدفع المتاحة؟', 
                     a: 'نوفرولك برشا طرق دفع باش نسهلولك العملية: تنجم تخلص عبر D17، تحويل بنكي (Virement Bancaire)، أو عبر تطبيقات الدفع كيما Flouci وغيرها. كل التفاصيل تلقاها بوضوح وقت تأكيد الطلب.' 
                   },
                   { 
                     q: 'قداش ياخو وقت باش يوصلني الطلب؟', 
                     a: 'أغلب الطلبات كيما الاشتراكات والبطاقات توصلك بصفة فورية أو في خلال دقائق معدودة بعد تأكيد الدفع من طرف الفريق متاعنا. في حالات نادرة نجمو نوخرو شوية أما ديما نحاولو نكونو في الموعد.' 
                   },
                   { 
                     q: 'كيفاش نعرف لي الدفع متعي تقبل؟', 
                     a: 'بعد ما تبعث تصويرة وصول الدفع في المحادثة الخاصة بالطلب متاعك، باش يتم مراجعتها من فريقنا الإداري. كيف يتم التأكد، حالة الطلب باش تتبدل لـ "مكتمل" ويجيك التأكيد غادي زادة.' 
                   },
                   { 
                     q: 'نجم نلغي الطلب متاعي؟', 
                     a: 'تنجم تلغي الطلب متاعك في أي وقت مادامك مازلت ما دفعتش. أما إذا كان تمت عملية الدفع وتأكدت، ما عادش فما إمكانية للإلغاء خاصة للبطاقات الرقمية والاشتراكات.' 
                   },
                   { 
                     q: 'الحسابات المشرية مضمونة؟', 
                     a: 'أكيد! كل الحسابات والاشتراكات والبطاقات لي تتباع على منصتنا مضمونة 100%. و كان لا قدر الله فما أي إشكال، فريق الدعم الفني ديما متواجد باش يعاونك ويحل المشكل في أسرع وقت.' 
                   }
                ].map((faq, idx) => (
                   <FAQItem key={idx} question={faq.q} answer={faq.a} />
                ))}
              </div>
            </motion.div>
          )}

          {currentTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-7xl mx-auto px-3 sm:px-4 py-4 sm:py-12 mb-12 sm:mb-20"
            >
              {!user ? (
                <div className="py-16 sm:py-20 px-4 text-center bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[3rem]">
                   <TouskieLogo className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 sm:mb-8 opacity-60 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all" />
                   <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">وينك يا غالي؟</h2>
                   <p className="text-fg/40 text-sm mb-8 sm:mb-10 px-4">لازمك تسجل دخولك باش تنجم تتحكم في الحساب متاعك و تشوف الطلبيات متاعك.</p>
                   <button onClick={handleLogin} className="px-8 sm:px-10 py-3.5 sm:py-4 min-h-[48px] bg-red-600 text-white font-bold rounded-2xl hover:bg-red-700 transition-all">تسجيل الدخول</button>
                </div>
              ) : (
                <div className="space-y-5 sm:space-y-8">
                  <div className="bg-fg/[0.02] border border-fg/5 rounded-3xl sm:rounded-[3.5rem] overflow-hidden relative shadow-2xl">
                    <div className="h-28 sm:h-40 bg-gradient-to-r from-red-600 via-rose-600 to-red-700 opacity-25 transition-opacity duration-700" />
                    <div className="px-5 sm:px-8 md:px-12 pb-7 sm:pb-12 -mt-14 sm:-mt-20 relative z-10 flex flex-col md:flex-row items-center md:items-end justify-between gap-5 sm:gap-8">
                      <div className="flex flex-col md:flex-row items-center md:items-end gap-4 sm:gap-6 text-center md:text-right">
                        <div className="relative inline-block">
                         {user.photoURL ? (
                           <img 
                             src={user.photoURL} 
                             alt="" 
                             className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl sm:rounded-[2.5rem] border-4 border-bg shadow-2xl object-cover bg-bg" 
                           />
                         ) : (
                           <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl sm:rounded-[2.5rem] bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center text-3xl sm:text-4xl font-black text-white border-4 border-bg shadow-2xl">
                              {user.displayName?.[0] || 'A'}
                           </div>
                         )}
                         {profile?.isSuperAdmin ? (
                           <div className="absolute -bottom-1.5 -right-1.5 w-9 h-9 sm:w-10 sm:h-10 bg-red-600 rounded-2xl flex items-center justify-center border-4 border-bg shadow-lg" title="سوبر أدمن (صلاحيات كاملة)">
                              <Crown size={15} className="text-white" />
                           </div>
                         ) : profile?.isAdmin ? (
                           <div className="absolute -bottom-1.5 -right-1.5 w-9 h-9 sm:w-10 sm:h-10 bg-rose-600 rounded-2xl flex items-center justify-center border-4 border-bg shadow-lg" title="مدير">
                              <Shield size={15} className="text-white" />
                           </div>
                         ) : null}
                        </div>
                        <div className="mb-1 sm:mb-2">
                           <h2 className="text-2xl sm:text-4xl font-black tracking-tight">{user.displayName || 'مستخدم'}</h2>
                           <p className="text-fg/50 font-medium text-xs sm:text-sm mt-1 break-all">{user.email}</p>
                           <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 mt-3 sm:mt-4">
                             <span className="px-3 py-1 bg-fg/5 border border-fg/10 rounded-full text-[10px] font-bold uppercase tracking-wider text-fg/60">عضو Touskié</span>
                             <span className="px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full text-[10px] font-bold uppercase tracking-wider text-red-600 dark:text-red-400">حساب موثق</span>
                             {profile?.isSuperAdmin && (
                               <span className="px-3 py-1 bg-red-600 text-white rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm">
                                 <Crown size={11} /> SuperAdmin
                               </span>
                             )}
                           </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 sm:gap-4 w-full md:w-auto justify-center pt-3 border-t border-fg/5 md:border-t-0 md:pt-0">
                         <div className="text-center px-5 sm:px-6 border-l border-fg/10">
                            <p className="text-2xl sm:text-3xl font-black tabular-nums">{orders.length}</p>
                            <p className="text-[10px] text-fg/40 font-bold uppercase mt-1">طلبات</p>
                         </div>
                         <div className="text-center px-5 sm:px-6">
                            <p className="text-2xl sm:text-3xl font-black tabular-nums">{serviceRequests.length}</p>
                            <p className="text-[10px] text-fg/40 font-bold uppercase mt-1">خدمات</p>
                         </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-8">
                    <div className="lg:col-span-2 space-y-5 sm:space-y-8">
                       {/* Activity Overview */}
                       <div className="bg-fg/[0.01] border border-fg/5 rounded-3xl sm:rounded-[2.5rem] p-5 sm:p-8">
                          <div className="flex items-center justify-between mb-6 sm:mb-8">
                            <h3 className="text-lg sm:text-xl font-black">نشاطاتك الأخيرة</h3>
                            <div className="flex gap-2">
                              <button onClick={() => setCurrentTab('orders')} className="text-xs font-bold text-red-600 dark:text-red-400 hover:text-red-500 transition-colors bg-red-500/10 hover:bg-red-500/20 px-4 py-2 min-h-[38px] rounded-xl">كل الطلبات</button>
                            </div>
                          </div>
                          
                          {orders.length === 0 && serviceRequests.length === 0 ? (
                            <div className="text-center py-10 opacity-40">
                               <ShoppingBag size={48} className="mx-auto mb-4" />
                               <p>لا يوجد نشاطات مسجلة بعد</p>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              {orders.slice(0, 3).map(order => (
                                <div key={order.orderId} className="flex items-center justify-between p-4 bg-fg/[0.03] rounded-2xl hover:bg-fg/[0.05] transition-colors">
                                  <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-fg/5 rounded-xl flex items-center justify-center shrink-0">
                                      <Zap size={20} className="text-fg/40" />
                                    </div>
                                    <div>
                                      <p className="font-bold text-sm">طلب #{order.orderId.slice(-4)}</p>
                                      <p className="text-xs text-fg/40 mt-1">{order.items.length} منتج • {(Number(order.total) || 0).toFixed(3)} DT</p>
                                    </div>
                                  </div>
                                  <div className="text-left">
                                      <span className={`text-[10px] px-3 py-1.5 rounded-lg font-bold border ${order.status === 'completed' ? 'bg-green-500/10 text-green-500 border-green-500/20' : order.status === 'paid' ? 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20' : order.status === 'cancelled' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-fg/5 text-fg/60 border-fg/10'}`}>
                                        {order.status === 'completed' ? 'مكتمل' : order.status === 'paid' ? 'تم الدفع' : order.status === 'cancelled' ? 'ملغي' : 'قيد الانتظار'}
                                      </span>
                                  </div>
                                </div>
                              ))}
                              
                              {serviceRequests.slice(0, 2).map((req) => (
                                <div key={req.id} className="flex items-center justify-between p-4 bg-red-500/5 rounded-2xl border border-red-500/10 hover:bg-red-500/10 transition-colors">
                                  <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center shrink-0">
                                      <MessageSquare size={20} className="text-red-600 dark:text-red-400" />
                                    </div>
                                    <div>
                                      <p className="font-bold text-sm">{req.title}</p>
                                      <p className="text-xs text-red-500/70 mt-1 truncate max-w-[150px] md:max-w-[300px]">{req.description}</p>
                                    </div>
                                  </div>
                                  <div className="text-left">
                                      <span className={`text-[10px] px-3 py-1.5 rounded-lg font-bold border ${req.status === 'completed' ? 'bg-green-500/10 text-green-500 border-green-500/20' : req.status === 'in-progress' ? 'bg-blue-500/10 text-blue-500 border-blue-500/20' : req.status === 'rejected' ? 'bg-red-500/10 text-red-500 border-red-500/20' : 'bg-amber-500/10 text-amber-500 border-amber-500/20'}`}>
                                        {req.status === 'completed' ? 'مكتمل' : req.status === 'in-progress' ? 'قيد التنفيذ' : req.status === 'rejected' ? 'مرفوض' : 'قيد المراجعة'}
                                      </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                       </div>
                    </div>
                    
                    <div className="space-y-4">
                       <div className="bg-fg/[0.01] border border-fg/5 rounded-[2.5rem] p-6 text-center">
                          <h3 className="text-sm font-bold opacity-60 mb-6 uppercase tracking-[0.2em]">إجراءات سريعة</h3>
                          <div className="grid grid-cols-2 gap-3">
                            <button 
                              onClick={() => setCurrentTab('orders')}
                              className="flex flex-col items-center gap-2 p-4 bg-fg/5 rounded-2xl hover:bg-fg/[0.08] transition-all"
                            >
                              <ShoppingBag size={20} className="text-red-600 dark:text-red-400" />
                              <span className="text-xs font-bold">طلبياتي</span>
                            </button>
                            <button 
                              onClick={() => setCurrentTab('requests')}
                              className="flex flex-col items-center gap-2 p-4 bg-fg/5 rounded-2xl hover:bg-fg/[0.08] transition-all"
                            >
                              <MessageSquare size={20} className="text-red-600 dark:text-red-400" />
                              <span className="text-xs font-bold">طلباتي</span>
                            </button>
                            <button 
                              onClick={() => setRunTour(true)} 
                              className="flex flex-col items-center gap-2 p-4 bg-fg/5 rounded-2xl hover:bg-fg/[0.08] transition-all"
                            >
                              <HelpCircle size={20} className="text-fg/70" />
                              <span className="text-xs font-bold">جولة سريعة</span>
                            </button>
                            <button 
                              onClick={handleLogout}
                              className="flex flex-col items-center gap-2 p-4 bg-red-500/5 text-red-500 rounded-2xl hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20"
                            >
                              <LogOut size={20} />
                              <span className="text-xs font-bold">تسجيل الخروج</span>
                            </button>
                          </div>
                       </div>
                       
                       <div className="bg-fg/[0.01] border border-fg/5 rounded-[2.5rem] p-6">
                          <h3 className="text-sm font-bold opacity-60 mb-6 uppercase tracking-[0.2em] text-center">معلومات الحساب</h3>
                          <div className="space-y-4">
                             <div className="flex items-center justify-between text-sm p-3 bg-fg/5 rounded-xl">
                                <span className="text-fg/60">البريد</span>
                                <span className="font-bold truncate max-w-[150px]" title={user.email || ''}>{user.email}</span>
                             </div>
                             <div className="flex items-center justify-between text-sm p-3 bg-fg/5 rounded-xl">
                                <span className="text-fg/60">تاريخ الانضمام</span>
                                <span className="font-bold">{profile?.createdAt?.toDate?.().toLocaleDateString() || 'Premium Member'}</span>
                             </div>
                             <div className="flex items-center justify-between text-sm p-3 bg-fg/5 rounded-xl">
                                <span className="text-fg/60">حالة الحساب</span>
                                <span className="font-bold text-green-500">نشط</span>
                             </div>
                          </div>
                       </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Benefits Section - Moved inside of main content check or just simplified */}
        {currentTab === 'shop' && (
          <section className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-16 md:py-24 bg-gradient-to-br from-red-600 to-rose-700 rounded-3xl sm:rounded-[4rem] mb-12 sm:mb-24 text-white relative overflow-hidden group shadow-[0_40px_100px_-20px_rgba(220,38,38,0.28)] mx-3 sm:mx-auto">
            <div className="absolute inset-0 opacity-20 group-hover:scale-110 transition-transform duration-1000" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '30px 30px' }} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 md:gap-16 text-center md:text-right relative z-10">
              <div className="space-y-3 sm:space-y-5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/15 rounded-2xl sm:rounded-3xl flex items-center justify-center backdrop-blur-xl border border-white/20 mx-auto md:mr-0 md:ml-auto">
                  <Zap size={24} className="sm:w-8 sm:h-8" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl sm:text-3xl font-bold tracking-tight">سرعة Touskié</h3>
                <p className="font-medium text-white/85 leading-relaxed text-sm sm:text-lg">خلّص و خوذ كودك في لحظة. السيستام متاعنا يخدم وحدو باش ما تخسرش وقتك.</p>
              </div>
              <div className="space-y-3 sm:space-y-5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/15 rounded-2xl sm:rounded-3xl flex items-center justify-center backdrop-blur-xl border border-white/20 mx-auto md:mr-0 md:ml-auto">
                  <ShieldCheck size={24} className="sm:w-8 sm:h-8" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl sm:text-3xl font-bold tracking-tight">أمان Touskié</h3>
                <p className="font-medium text-white/85 leading-relaxed text-sm sm:text-lg">كل شي رسمي و مضمون. Touskié تضمنلك جودة الخدمة و أمان الكونت متاعك مدى الحياة.</p>
              </div>
              <div className="space-y-3 sm:space-y-5">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/15 rounded-2xl sm:rounded-3xl flex items-center justify-center backdrop-blur-xl border border-white/20 mx-auto md:mr-0 md:ml-auto">
                  <MessageCircle size={24} className="sm:w-8 sm:h-8" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl sm:text-3xl font-bold tracking-tight">Support تونسي</h3>
                <p className="font-medium text-white/85 leading-relaxed text-sm sm:text-lg">فريقنا التونسي موجود معاك 24/7. كلمنا على WhatsApp في أي وقت كان حقتك مساعدة.</p>
              </div>
            </div>
          </section>
        )}
      </main>

      {isRequestModalOpen && user && (
         <ServiceRequestModal
           isOpen={isRequestModalOpen}
           onClose={() => setIsRequestModalOpen(false)}
           userId={user.uid}
           userEmail={user.email || undefined}
         />
      )}

      {isP2PModalOpen && user && (
         <P2PModal
           isOpen={isP2PModalOpen}
           onClose={() => setIsP2PModalOpen(false)}
           user={user}
         />
      )}

      {pendingChatAction && profile && (
        <ProfileSetupModal
          isOpen={!!pendingChatAction}
          onClose={() => setPendingChatAction(null)}
          profile={profile}
          onComplete={() => {
            pendingChatAction();
            setPendingChatAction(null);
          }}
        />
      )}

      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center isolate">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-xl z-[-1]"
            />
            
            {/* Modal Container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative w-full h-full md:h-[90vh] md:max-w-5xl md:rounded-[3rem] bg-panel border-0 md:border border-fg/10 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col shadow-red-500/10"
            >
              {/* Top Navigation Bar with Page Sections */}
              <div className="absolute top-0 left-0 right-0 pt-safe h-20 md:h-24 bg-gradient-to-b from-panel via-panel/85 to-transparent z-50 px-4 sm:px-6 flex items-center justify-between">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="w-11 h-11 md:w-12 md:h-12 bg-fg/10 hover:bg-fg/20 backdrop-blur-md rounded-full flex items-center justify-center transition-all cursor-pointer"
                  aria-label="إغلاق"
                >
                  <X size={20} className="md:w-6 md:h-6" />
                </button>
                <div className="flex bg-panel/85 backdrop-blur-xl p-1 md:p-2 rounded-full border border-fg/10 shadow-lg relative">
                   <button onClick={() => document.getElementById('pd-desc')?.scrollIntoView({behavior: 'smooth'})} className="px-3.5 py-1.5 md:px-6 md:py-2 rounded-full text-xs font-bold text-fg/70 hover:text-fg hover:bg-fg/10 transition-all cursor-pointer">التفاصيل</button>
                   <button onClick={() => document.getElementById('pd-features')?.scrollIntoView({behavior: 'smooth'})} className="px-3.5 py-1.5 md:px-6 md:py-2 rounded-full text-xs font-bold text-fg/70 hover:text-fg hover:bg-fg/10 transition-all cursor-pointer">المميزات</button>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar pt-16 md:pt-0">
                {/* Hero / Banner Section */}
                <div className="relative w-full h-[34vh] md:h-[48vh] bg-gradient-to-br from-red-600/15 to-rose-600/15 flex flex-col items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] bg-[size:20px_20px]" />
                  <motion.div 
                    initial={{ scale: 0.5, rotate: -15 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 15 }}
                    className="w-full h-full flex items-center justify-center z-10 drop-shadow-[0_20px_50px_rgba(220,38,38,0.28)]"
                  >
                    {selectedProduct.imageUrl ? (
                      <img src={selectedProduct.imageUrl} alt={selectedProduct.name} className="w-full h-full object-contain p-6 sm:p-8 md:p-12" />
                    ) : (
                      <span className="text-[6.5rem] sm:text-[8rem] md:text-[12rem]">{selectedProduct.image}</span>
                    )}
                  </motion.div>
                  <div className="absolute bottom-4 right-4 md:bottom-8 md:right-8 bg-black/60 backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-2xl border border-white/10 flex items-center gap-1.5 sm:gap-2">
                    <Star size={15} className="text-yellow-400" fill="currentColor" />
                    <span className="font-black text-xs sm:text-base text-white tabular-nums">{selectedProduct.rating}</span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-4 sm:p-6 md:p-12 text-right">
                  {/* Title & Category */}
                  <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3 mb-4 sm:mb-6">
                    {selectedProduct.duration && (
                      <span className="px-3 sm:px-4 py-1 sm:py-1.5 bg-fg/5 rounded-xl border border-fg/5 text-xs font-bold text-fg/60">{selectedProduct.duration}</span>
                    )}
                    <span className="px-3 sm:px-4 py-1 sm:py-1.5 bg-red-500/10 text-red-600 dark:text-red-400 rounded-xl border border-red-500/20 text-[11px] sm:text-xs font-black uppercase tracking-widest">{selectedProduct.category}</span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl md:text-6xl font-black tracking-tight mb-5 sm:mb-8 leading-tight">{selectedProduct.name}</h1>
                  
                  <div id="pd-desc" className="scroll-mt-24 sm:scroll-mt-32">
                    <h3 className="text-xs sm:text-sm font-bold text-fg/40 uppercase tracking-widest mb-2.5 sm:mb-4">الوصف</h3>
                    <p className="text-base sm:text-lg md:text-xl text-fg/80 leading-relaxed font-medium mb-10 sm:mb-16">
                      {selectedProduct.description || `استمتع بأفضل تجربة مع ${selectedProduct.name}. اشتراكات رسمية 100% مع ضمان كامل وتفعيل فوري للخدمة.`}
                    </p>
                  </div>

                  <div id="pd-features" className="scroll-mt-24 sm:scroll-mt-32 mb-10 sm:mb-16">
                    <h3 className="text-xs sm:text-sm font-bold text-fg/40 uppercase tracking-widest mb-4 sm:mb-6">مميزات الخدمة</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                      {(selectedProduct.features || [
                        "تفعيل فوري ورسمي 100%",
                        "دعم فني تونسي على مدار الساعة",
                        "ضمان كامل طيلة فترة الاشتراك",
                        "تحديثات مستمرة وبدون انقطاع"
                      ]).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-3.5 sm:gap-4 bg-fg/[0.02] hover:bg-fg/[0.04] transition-colors p-4 sm:p-5 rounded-2xl border border-fg/5">
                          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
                            <ShieldCheck size={18} className="text-red-600 dark:text-red-400" />
                          </div>
                          <span className="font-bold text-sm md:text-base text-fg/90">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedProduct.options && selectedProduct.options.length > 0 && (
                    <div id="pd-options" className="scroll-mt-24 sm:scroll-mt-32 mb-10 sm:mb-16">
                      <h3 className="text-xs sm:text-sm font-bold text-fg/40 uppercase tracking-widest mb-4 sm:mb-6">خيارات الخدمة</h3>
                      <div className="flex flex-col gap-2.5 sm:gap-3">
                        {selectedProduct.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedOptionIndex(idx)}
                            className={`flex items-center justify-between p-4 sm:p-5 min-h-[52px] rounded-2xl border transition-all text-right ${
                              selectedOptionIndex === idx
                                ? 'border-red-600 bg-red-600/5 shadow-[0_0_20px_rgba(220,38,38,0.12)]'
                                : 'border-fg/10 bg-fg/[0.02] hover:border-red-500/30 hover:bg-fg/[0.04]'
                            }`}
                          >
                            <span className="font-bold text-sm sm:text-lg text-fg">{option.name}</span>
                            <div className="flex items-baseline gap-1 shrink-0 tabular-nums">
                              <span className="text-lg sm:text-2xl font-black text-red-600 dark:text-red-400">{option.price}</span>
                              <span className="text-xs font-bold text-red-600/70 dark:text-red-400/60">DT</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Spacer so content doesn't get hidden behind bottom bar */}
                <div className="h-36 sm:h-32"></div>
              </div>

              {/* Bottom Sticky Action Bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-panel/95 backdrop-blur-2xl border-t border-fg/5 p-3.5 pb-safe md:p-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-3 md:gap-6 shadow-[0_-20px_40px_rgba(0,0,0,0.2)]">
                <div className="flex items-center justify-between w-full md:w-auto md:justify-start gap-4 md:gap-8">
                   <div className="text-right">
                     <span className="text-[10px] font-bold text-fg/40 uppercase block mb-0.5 sm:mb-1">السعر النهائي</span>
                     <div className="flex items-baseline gap-1.5 sm:gap-2 tabular-nums">
                       <span className="text-2xl sm:text-4xl md:text-5xl font-black text-fg">
                         {selectedProduct.options && selectedProduct.options.length > 0 
                           ? selectedProduct.options[selectedOptionIndex]?.price 
                           : selectedProduct.price}
                       </span>
                       <span className="text-sm sm:text-lg font-bold text-red-600 dark:text-red-400">DT</span>
                     </div>
                   </div>
                   
                   {/* Next/Prev Navigation */}
                   <div className="flex gap-2">
                      <button 
                         onClick={() => {
                           const currentIndex = products.findIndex(p => p.id === selectedProduct.id);
                           if (currentIndex > 0) { setSelectedProduct(products[currentIndex - 1]); setSelectedOptionIndex(0); }
                         }}
                         disabled={products.findIndex(p => p.id === selectedProduct.id) <= 0}
                         className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-fg/5 hover:bg-fg/10 flex items-center justify-center transition-all disabled:opacity-30 disabled:hover:bg-fg/5 cursor-pointer"
                         aria-label="المنتج السابق"
                      >
                         <ChevronRight size={22} className="text-fg/70" />
                      </button>
                      <button 
                         onClick={() => {
                           const currentIndex = products.findIndex(p => p.id === selectedProduct.id);
                           if (currentIndex < products.length - 1) { setSelectedProduct(products[currentIndex + 1]); setSelectedOptionIndex(0); }
                         }}
                         disabled={products.findIndex(p => p.id === selectedProduct.id) >= products.length - 1}
                         className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-fg/5 hover:bg-fg/10 flex items-center justify-center transition-all disabled:opacity-30 disabled:hover:bg-fg/5 cursor-pointer"
                         aria-label="المنتج التالي"
                      >
                         <ChevronLeft size={22} className="text-fg/70" />
                      </button>
                   </div>
                </div>
                
                <button 
                  onClick={() => { 
                    setIsAddingModalToCart(true);
                    setTimeout(() => {
                      addToCart(selectedProduct, selectedProduct.options ? selectedProduct.options[selectedOptionIndex] : undefined); 
                      setSelectedProduct(null); 
                      setIsAddingModalToCart(false);
                    }, 400);
                  }}
                  disabled={isAddingModalToCart}
                  className="w-full md:w-auto md:min-w-[280px] min-h-[48px] bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-black text-base sm:text-lg py-3.5 sm:py-5 px-6 sm:px-8 rounded-full shadow-[0_20px_40px_-10px_rgba(220,38,38,0.5)] hover:shadow-[0_20px_50px_-10px_rgba(220,38,38,0.7)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer disabled:opacity-70 disabled:cursor-wait"
                >
                  {isAddingModalToCart ? (
                    <Loader2 size={22} className="animate-spin" />
                  ) : (
                    <ShoppingBag size={22} />
                  )}
                  {isAddingModalToCart ? 'جاري الإضافة...' : 'أضف إلى السلة'}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-fg/5 py-12 pb-28 sm:py-20 lg:pb-24 px-4 bg-panel">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12 md:gap-16 text-right">
          <div className="space-y-4 sm:space-y-6">
            <div className="flex items-center gap-3 justify-start">
              <TouskieLogo className="w-10 h-10" />
              <span className="text-2xl font-black tracking-tighter text-fg">Touskié</span>
            </div>
            <p className="text-fg/40 text-sm leading-relaxed">أقوى ماركت الرقمية في تونس. صنعناها للتوانسة الي يحبو يطيرو في العالم الرقمي.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 sm:mb-8 text-xs text-red-600 dark:text-red-400">شنوة عندنا</h4>
            <ul className="space-y-3 sm:space-y-4 text-sm text-fg/50">
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-red-600 rounded-full" /> اشتراكات الذكاء الاصطناعي</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-red-600 rounded-full" /> ستريمينغ و IPTV</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-red-600 rounded-full" /> ألعاب و شحن</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors flex items-center gap-2"><div className="w-1 h-1 bg-red-600 rounded-full" /> برمجيات احترافية</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 sm:mb-8 text-xs text-red-600 dark:text-red-400">الشركة</h4>
            <ul className="space-y-3 sm:space-y-4 text-sm text-fg/50">
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">من نحن؟</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">قوانين الخدمة</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">الخصوصية</li>
              <li className="hover:text-red-600 dark:hover:text-red-400 cursor-pointer transition-colors">أتصل بنا</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 sm:mb-8 text-xs text-red-600 dark:text-red-400">تواصل معانا</h4>
            <div className="flex items-center gap-3 sm:gap-4 justify-start">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-fg/[0.03] border border-fg/10 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all cursor-pointer shadow-lg hover:translate-y-[-4px]">
                <MessageCircle size={20} />
              </div>
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-fg/[0.03] border border-fg/10 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all cursor-pointer shadow-lg hover:translate-y-[-4px]">
                <Zap size={20} />
              </div>
            </div>
            <p className="mt-6 sm:mt-8 text-[10px] font-bold text-fg/30">© 2026 Touskié. كل الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>

      {selectedOrderChat && user && (
        <OrderChatModal
          order={selectedOrderChat}
          currentUser={user}
          profile={profile}
          onClose={() => setSelectedOrderChat(null)}
        />
      )}

      {selectedRequestChat && user && (
        <RequestChatModal
          request={selectedRequestChat}
          currentUser={user}
          profile={profile}
          onClose={() => setSelectedRequestChat(null)}
        />
      )}
      <Toaster 
        position="top-center" 
        reverseOrder={false}
        toastOptions={{ 
          duration: 4000,
          style: {
            background: 'var(--color-panel)',
            color: 'var(--color-fg)',
            border: '1px solid color-mix(in srgb, var(--color-fg) 10%, transparent)',
            borderRadius: '16px',
            direction: 'rtl',
            fontFamily: 'Tajawal, sans-serif',
            fontWeight: '700',
            padding: '16px 24px',
            boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: 'var(--color-panel)',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: 'var(--color-panel)',
            },
          },
        }} 
      />
    </div>
  );
}
