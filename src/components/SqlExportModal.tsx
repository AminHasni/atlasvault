import React, { useEffect, useMemo, useRef, useState } from 'react';
import { X, Download, Copy, Check, Database, Loader2 } from 'lucide-react';
import {
  AccountCategory,
  AppNotification,
  Category,
  GiftCode,
  Message,
  Order,
  Product,
  ServiceRequest,
  Transaction,
  UserProfile,
} from '../types';
import {
  FullDatabaseExportInput,
  generateFullDatabaseSql,
  generateProductsSql,
  SqlDialect,
} from '../lib/sqlExport';
import { collection, db, getDocs, limit, query } from '../lib/firebase';
import { toast } from 'react-hot-toast';

interface SqlExportModalProps {
  initialMode?: 'products' | 'full';
  products: Product[];
  categories: Category[];
  accountCategories: AccountCategory[];
  heroSlides: any[];
  users?: UserProfile[];
  orders?: Order[];
  serviceRequests?: ServiceRequest[];
  giftCodes?: GiftCode[];
  onClose: () => void;
}

export function SqlExportModal({
  initialMode = 'full',
  products,
  categories,
  accountCategories,
  heroSlides,
  users = [],
  orders = [],
  serviceRequests = [],
  giftCodes = [],
  onClose,
}: SqlExportModalProps) {
  const [mode, setMode] = useState<'products' | 'full'>(initialMode);
  const [dialect, setDialect] = useState<SqlDialect>('mysql');
  const [tableName, setTableName] = useState<string>('products');
  const [dropTable, setDropTable] = useState<boolean>(true);
  const [includeImages, setIncludeImages] = useState<boolean>(true);
  const [copied, setCopied] = useState(false);
  const [isLoadingExtras, setIsLoadingExtras] = useState(false);

  const [extraData, setExtraData] = useState<{
    orderMessages: Array<Message & { orderId: string }>;
    serviceRequestMessages: Array<Message & { requestId: string }>;
    transactions: Transaction[];
    notifications: AppNotification[];
    p2pRequests: any[];
  }>({
    orderMessages: [],
    serviceRequestMessages: [],
    transactions: [],
    notifications: [],
    p2pRequests: [],
  });

  const extrasLoadedRef = useRef(false);

  useEffect(() => {
    if (mode !== 'full' || extrasLoadedRef.current) return;
    extrasLoadedRef.current = true;
    let cancelled = false;

    const loadAllCollections = async () => {
      setIsLoadingExtras(true);
      try {
        const [txSnap, notifSnap, p2pSnap] = await Promise.all([
          getDocs(query(collection(db, 'transactions'), limit(500))).catch(() => null),
          getDocs(query(collection(db, 'notifications'), limit(500))).catch(() => null),
          getDocs(query(collection(db, 'p2pRequests'), limit(500))).catch(() => null),
        ]);

        const orderMsgs: Array<Message & { orderId: string }> = [];
        for (const o of orders) {
          if (!o.orderId) continue;
          try {
            const mSnap = await getDocs(query(collection(db, 'orders', o.orderId, 'messages'), limit(200)));
            mSnap.docs.forEach((d) => {
              orderMsgs.push({ ...(d.data() as Message), id: d.id, orderId: o.orderId });
            });
          } catch {
            // ignore inaccessible subcollection
          }
        }

        const reqMsgs: Array<Message & { requestId: string }> = [];
        for (const sr of serviceRequests) {
          if (!sr.id) continue;
          try {
            const mSnap = await getDocs(query(collection(db, 'serviceRequests', sr.id, 'messages'), limit(200)));
            mSnap.docs.forEach((d) => {
              reqMsgs.push({ ...(d.data() as Message), id: d.id, requestId: sr.id! });
            });
          } catch {
            // ignore inaccessible subcollection
          }
        }

        if (!cancelled) {
          setExtraData({
            orderMessages: orderMsgs,
            serviceRequestMessages: reqMsgs,
            transactions: txSnap
              ? txSnap.docs.map((d) => ({ ...(d.data() as Transaction), id: d.id }))
              : [],
            notifications: notifSnap
              ? notifSnap.docs.map((d) => ({ ...(d.data() as AppNotification), id: d.id }))
              : [],
            p2pRequests: p2pSnap
              ? p2pSnap.docs.map((d) => ({ ...d.data(), id: d.id }))
              : [],
          });
        }
      } finally {
        if (!cancelled) setIsLoadingExtras(false);
      }
    };

    loadAllCollections();
    return () => {
      cancelled = true;
    };
  }, [mode]);

  const fullData: FullDatabaseExportInput = useMemo(
    () => ({
      categories,
      products,
      accountCategories,
      heroSlides,
      users,
      orders,
      orderMessages: extraData.orderMessages,
      serviceRequests,
      serviceRequestMessages: extraData.serviceRequestMessages,
      giftCodes,
      transactions: extraData.transactions,
      notifications: extraData.notifications,
      p2pRequests: extraData.p2pRequests,
    }),
    [
      categories,
      products,
      accountCategories,
      heroSlides,
      users,
      orders,
      serviceRequests,
      giftCodes,
      extraData,
    ]
  );

  const sqlContent = useMemo(() => {
    if (mode === 'products') {
      return generateProductsSql(products, { dialect, includeImages, tableName, dropTable });
    }
    return generateFullDatabaseSql(fullData, { dialect, includeImages, dropTable });
  }, [mode, products, fullData, dialect, includeImages, tableName, dropTable]);

  const sizeKb = useMemo(() => {
    const bytes = new Blob([sqlContent]).size;
    return bytes > 1024 * 1024
      ? `${(bytes / (1024 * 1024)).toFixed(2)} MB`
      : `${(bytes / 1024).toFixed(1)} KB`;
  }, [sqlContent]);

  const totalRows = useMemo(() => {
    if (mode === 'products') return products.length;
    return (
      categories.length +
      products.length +
      accountCategories.length +
      heroSlides.length +
      users.length +
      orders.length +
      extraData.orderMessages.length +
      serviceRequests.length +
      extraData.serviceRequestMessages.length +
      giftCodes.length +
      extraData.transactions.length +
      extraData.notifications.length +
      extraData.p2pRequests.length
    );
  }, [
    mode,
    categories.length,
    products.length,
    accountCategories.length,
    heroSlides.length,
    users.length,
    orders.length,
    serviceRequests.length,
    giftCodes.length,
    extraData,
  ]);

  const handleDownload = () => {
    const blob = new Blob([sqlContent], { type: 'application/sql;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      mode === 'full'
        ? `touskie_full_database_${dialect}.sql`
        : `${tableName || 'products'}_${dialect}.sql`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`تم تحميل ملف SQL (${totalRows} سجل)`);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sqlContent);
      setCopied(true);
      toast.success('تم نسخ كود SQL');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('تعذر النسخ، جرب تحميل الملف');
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div
        className="relative bg-panel border border-fg/10 rounded-[2rem] w-full max-w-3xl max-h-[90vh] overflow-y-auto no-scrollbar p-6 md:p-8 text-right"
        dir="rtl"
      >
        <button
          onClick={onClose}
          className="absolute top-6 left-6 p-2 bg-fg/5 rounded-full hover:bg-fg/10"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-red-500/15 text-red-600 dark:text-red-400 flex items-center justify-center">
            {isLoadingExtras ? <Loader2 size={22} className="animate-spin" /> : <Database size={22} />}
          </div>
          <div>
            <h3 className="text-xl font-black">تصدير بيانات المنصة بصيغة SQL</h3>
            <p className="text-xs text-fg/50">
              {totalRows} سجل جاهز للتنفيذ ({sizeKb})
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-5">
          <button
            onClick={() => setMode('full')}
            className={`py-2.5 px-4 rounded-xl text-sm font-black border transition-all ${
              mode === 'full'
                ? 'bg-red-600 text-white border-red-500'
                : 'bg-fg/5 text-fg/70 border-fg/10 hover:bg-fg/10'
            }`}
          >
            كل قاعدة البيانات ({13} جدول)
          </button>
          <button
            onClick={() => setMode('products')}
            className={`py-2.5 px-4 rounded-xl text-sm font-black border transition-all ${
              mode === 'products'
                ? 'bg-red-600 text-white border-red-500'
                : 'bg-fg/5 text-fg/70 border-fg/10 hover:bg-fg/10'
            }`}
          >
            المنتجات فقط ({products.length})
          </button>
        </div>

        {mode === 'full' && (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-5 text-xs">
            {[
              ['الأصناف', categories.length],
              ['المنتجات', products.length],
              ['المستخدمين', users.length],
              ['الطلبات', orders.length],
              ['رسائل الطلبات', extraData.orderMessages.length],
              ['طلبات الخدمات', serviceRequests.length],
              ['رسائل الخدمات', extraData.serviceRequestMessages.length],
              ['كودات الهدايا', giftCodes.length],
              ['المعاملات', extraData.transactions.length],
              ['الإشعارات', extraData.notifications.length],
              ['حسابات P2P', extraData.p2pRequests.length],
              ['فئات الحسابات', accountCategories.length],
            ].map(([label, count]) => (
              <div key={String(label)} className="bg-fg/5 border border-fg/5 rounded-xl px-3 py-2 flex items-center justify-between">
                <span className="text-fg/60">{label}</span>
                <span className="font-black text-red-600 dark:text-red-400">{count}</span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block text-xs font-bold text-fg/60 mb-2">نوع قاعدة البيانات (SQL Dialect)</label>
            <select
              value={dialect}
              onChange={(e) => setDialect(e.target.value as SqlDialect)}
              className="w-full bg-fg/5 border border-fg/10 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-red-500"
            >
              <option value="mysql">MySQL / MariaDB (phpMyAdmin)</option>
              <option value="postgresql">PostgreSQL</option>
              <option value="sqlite">SQLite</option>
            </select>
          </div>

          {mode === 'products' ? (
            <div>
              <label className="block text-xs font-bold text-fg/60 mb-2">اسم الجدول (Table Name)</label>
              <input
                type="text"
                dir="ltr"
                value={tableName}
                onChange={(e) => setTableName(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                placeholder="products"
                className="w-full bg-fg/5 border border-fg/10 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-red-500"
              />
            </div>
          ) : (
            <div className="flex items-end">
              <div className="w-full bg-fg/5 border border-fg/10 rounded-xl px-4 py-2.5 text-xs text-fg/60">
                يشمل الجداول والعلاقات الكاملة للمنصة
              </div>
            </div>
          )}

          <div>
            <label className="flex items-center gap-3 w-full bg-fg/5 border border-fg/10 rounded-xl px-4 py-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeImages}
                onChange={(e) => setIncludeImages(e.target.checked)}
                className="w-4 h-4 accent-red-600 rounded"
              />
              <span className="text-sm font-bold">تضمين الصور (image_url / Base64)</span>
            </label>
          </div>

          <div>
            <label className="flex items-center gap-3 w-full bg-fg/5 border border-fg/10 rounded-xl px-4 py-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={dropTable}
                onChange={(e) => setDropTable(e.target.checked)}
                className="w-4 h-4 accent-rose-600 rounded"
              />
              <span className="text-sm font-bold">حذف وإعادة إنشاء الجداول (DROP TABLE)</span>
            </label>
          </div>
        </div>

        <div className="bg-black/40 border border-fg/10 rounded-2xl p-4 mb-6">
          <pre
            dir="ltr"
            className="text-xs font-mono text-emerald-300/90 overflow-x-auto max-h-64 whitespace-pre-wrap break-all"
          >
            {sqlContent.slice(0, 6000)}
            {sqlContent.length > 6000
              ? `\n\n-- ... (${sqlContent.length - 6000} caractères supplémentaires dans le téléchargement)`
              : ''}
          </pre>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleDownload}
            disabled={isLoadingExtras}
            className="flex-1 min-w-[180px] py-3.5 px-6 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-black rounded-xl transition-all shadow-lg shadow-red-600/20 flex items-center justify-center gap-2"
          >
            <Download size={18} />
            تحميل ملف (.sql)
          </button>
          <button
            onClick={handleCopy}
            disabled={isLoadingExtras}
            className="py-3.5 px-6 bg-fg/10 hover:bg-fg/15 disabled:opacity-50 text-fg font-bold rounded-xl transition-all flex items-center justify-center gap-2"
          >
            {copied ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
            {copied ? 'تم النسخ' : 'نسخ SQL'}
          </button>
        </div>
      </div>
    </div>
  );
}
