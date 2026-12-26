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

export type SqlDialect = 'postgresql' | 'mysql' | 'sqlite';

export interface SqlExportOptions {
  dialect?: SqlDialect;
  includeImages?: boolean;
  tableName?: string;
  dropTable?: boolean;
}

export interface FullDatabaseExportInput {
  categories: Category[];
  products: Product[];
  accountCategories: AccountCategory[];
  heroSlides: any[];
  users?: UserProfile[];
  orders?: Order[];
  orderMessages?: Array<Message & { orderId: string }>;
  serviceRequests?: ServiceRequest[];
  serviceRequestMessages?: Array<Message & { requestId: string }>;
  giftCodes?: GiftCode[];
  transactions?: Transaction[];
  notifications?: AppNotification[];
  p2pRequests?: any[];
}

function formatTimestamp(val: any): string | null {
  if (!val) return null;
  let date: Date | null = null;
  if (val instanceof Date) {
    date = val;
  } else if (typeof val?.toDate === 'function') {
    date = val.toDate();
  } else if (typeof val?.seconds === 'number') {
    date = new Date(val.seconds * 1000 + Math.floor((val.nanoseconds || 0) / 1e6));
  } else if (typeof val === 'string' || typeof val === 'number') {
    const parsed = new Date(val);
    if (!isNaN(parsed.getTime())) date = parsed;
  }
  if (!date || isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 19).replace('T', ' ');
}

function escapeSqlString(value: string, dialect: SqlDialect): string {
  if (dialect === 'mysql') {
    return (
      "'" +
      value
        .replace(/\\/g, '\\\\')
        .replace(/\0/g, '\\0')
        .replace(/\n/g, '\\n')
        .replace(/\r/g, '\\r')
        .replace(/'/g, "''") +
      "'"
    );
  }
  // Standard SQL (PostgreSQL & SQLite)
  return "'" + value.replace(/'/g, "''") + "'";
}

function sqlVal(val: string | number | boolean | null | undefined, dialect: SqlDialect): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'boolean') {
    return dialect === 'sqlite' ? (val ? '1' : '0') : val ? 'TRUE' : 'FALSE';
  }
  if (typeof val === 'number') {
    return Number.isFinite(val) ? String(val) : 'NULL';
  }
  return escapeSqlString(String(val), dialect);
}

function tblRef(name: string, dialect: SqlDialect): string {
  return dialect === 'mysql' ? `\`${name}\`` : name;
}

function colList(cols: string[], dialect: SqlDialect): string {
  return '(' + cols.map((c) => (dialect === 'mysql' ? `\`${c}\`` : c)).join(', ') + ')';
}

export function generateProductsSql(
  products: Product[],
  options: SqlExportOptions = {}
): string {
  const dialect: SqlDialect = options.dialect || 'mysql';
  const includeImages = options.includeImages !== false;
  const tableName = (options.tableName || 'products').replace(/[^a-zA-Z0-9_]/g, '') || 'products';
  const dropTable = options.dropTable === true;

  const lines: string[] = [];
  lines.push(`-- Export des produits (${products.length} produits)`);
  lines.push(`-- Généré le: ${new Date().toISOString()}`);
  lines.push(`-- Dialecte SQL: ${dialect.toUpperCase()}`);
  lines.push('');

  if (dialect === 'mysql') {
    lines.push('SET NAMES utf8mb4;');
    if (dropTable) {
      lines.push(`DROP TABLE IF EXISTS \`${tableName}\`;`);
    } else {
      lines.push(`-- Si une ancienne table '${tableName}' existe déjà sans la colonne 'category', décommentez la ligne suivante :`);
      lines.push(`-- DROP TABLE IF EXISTS \`${tableName}\`;`);
    }
    lines.push('');
    lines.push(`CREATE TABLE IF NOT EXISTS \`${tableName}\` (`);
    lines.push('  `id` BIGINT NOT NULL PRIMARY KEY,');
    lines.push('  `name` VARCHAR(500) NOT NULL,');
    lines.push('  `price` DECIMAL(12, 3) NOT NULL DEFAULT 0.000,');
    lines.push('  `category` VARCHAR(255) NOT NULL,');
    lines.push('  `sub_category_l1` VARCHAR(255) NULL,');
    lines.push('  `sub_category_l2` VARCHAR(255) NULL,');
    lines.push('  `image` VARCHAR(100) NULL,');
    lines.push('  `image_url` LONGTEXT NULL,');
    lines.push('  `rating` DECIMAL(3, 2) NOT NULL DEFAULT 5.00,');
    lines.push('  `description` TEXT NULL,');
    lines.push('  `features` LONGTEXT NULL,');
    lines.push('  `options` LONGTEXT NULL,');
    lines.push('  `duration` VARCHAR(255) NULL,');
    lines.push('  `badge` VARCHAR(255) NULL,');
    lines.push('  `created_at` DATETIME NULL,');
    lines.push('  `updated_at` DATETIME NULL');
    lines.push(') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;');
  } else {
    if (dropTable) {
      lines.push(`DROP TABLE IF EXISTS ${tableName};`);
      lines.push('');
    }
    lines.push(`CREATE TABLE IF NOT EXISTS ${tableName} (`);
    lines.push('  id BIGINT PRIMARY KEY,');
    lines.push('  name VARCHAR(500) NOT NULL,');
    lines.push('  price DECIMAL(12, 3) NOT NULL DEFAULT 0,');
    lines.push('  category VARCHAR(255) NOT NULL,');
    lines.push('  sub_category_l1 VARCHAR(255),');
    lines.push('  sub_category_l2 VARCHAR(255),');
    lines.push('  image VARCHAR(100),');
    lines.push('  image_url TEXT,');
    lines.push('  rating DECIMAL(3, 2) NOT NULL DEFAULT 5,');
    lines.push('  description TEXT,');
    lines.push('  features TEXT,');
    lines.push('  options TEXT,');
    lines.push('  duration VARCHAR(255),');
    lines.push('  badge VARCHAR(255),');
    lines.push('  created_at TIMESTAMP,');
    lines.push('  updated_at TIMESTAMP');
    lines.push(');');
  }

  lines.push('');

  const sorted = [...products].sort((a, b) => {
    const idA = typeof a.id === 'number' ? a.id : parseFloat(String(a.id)) || 0;
    const idB = typeof b.id === 'number' ? b.id : parseFloat(String(b.id)) || 0;
    return idA - idB;
  });

  const cols = colList(
    [
      'id',
      'name',
      'price',
      'category',
      'sub_category_l1',
      'sub_category_l2',
      'image',
      'image_url',
      'rating',
      'description',
      'features',
      'options',
      'duration',
      'badge',
      'created_at',
      'updated_at',
    ],
    dialect
  );

  const tbl = tblRef(tableName, dialect);

  for (const p of sorted) {
    const rawId = typeof p.id === 'number' ? p.id : parseInt(String(p.id), 10);
    const idVal = Number.isFinite(rawId) ? rawId : 0;
    const priceVal = Number.isFinite(Number(p.price)) ? Number(p.price) : 0;
    const ratingVal = Number.isFinite(Number(p.rating)) ? Number(p.rating) : 5;
    const imageUrlVal = includeImages ? (p.imageUrl || null) : null;
    const featuresJson = Array.isArray(p.features) ? JSON.stringify(p.features) : '[]';
    const optionsJson = Array.isArray(p.options) ? JSON.stringify(p.options) : '[]';
    const createdAt = formatTimestamp((p as any).createdAt);
    const updatedAt = formatTimestamp((p as any).updatedAt);

    const values = [
      sqlVal(idVal, dialect),
      sqlVal(p.name || '', dialect),
      sqlVal(priceVal, dialect),
      sqlVal(p.category || '', dialect),
      sqlVal(p.subCategoryL1 || null, dialect),
      sqlVal(p.subCategoryL2 || null, dialect),
      sqlVal(p.image || null, dialect),
      sqlVal(imageUrlVal, dialect),
      sqlVal(ratingVal, dialect),
      sqlVal(p.description || null, dialect),
      sqlVal(featuresJson, dialect),
      sqlVal(optionsJson, dialect),
      sqlVal(p.duration || null, dialect),
      sqlVal(p.badge || null, dialect),
      sqlVal(createdAt, dialect),
      sqlVal(updatedAt, dialect),
    ];

    lines.push(`INSERT INTO ${tbl} ${cols} VALUES (${values.join(', ')});`);
  }

  lines.push('');
  return lines.join('\n');
}

export function generateFullDatabaseSql(
  data: FullDatabaseExportInput,
  options: SqlExportOptions = {}
): string {
  const dialect: SqlDialect = options.dialect || 'mysql';
  const includeImages = options.includeImages !== false;
  const dropTable = options.dropTable === true;

  const lines: string[] = [];
  const longText = dialect === 'mysql' ? 'LONGTEXT' : 'TEXT';
  const dtType = dialect === 'mysql' ? 'DATETIME NULL' : 'TIMESTAMP';
  const tblOpts =
    dialect === 'mysql'
      ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;'
      : ';';

  lines.push('-- =====================================================================');
  lines.push('-- Touskié - Export complet de la base de données');
  lines.push(`-- Généré le: ${new Date().toISOString()}`);
  lines.push(`-- Dialecte SQL: ${dialect.toUpperCase()}`);
  lines.push('-- =====================================================================');
  lines.push('');

  if (dialect === 'mysql') {
    lines.push('SET NAMES utf8mb4;');
    lines.push('SET FOREIGN_KEY_CHECKS = 0;');
    lines.push('');
  }

  const allTables = [
    'p2p_requests',
    'notifications',
    'transactions',
    'gift_codes',
    'service_request_messages',
    'service_requests',
    'order_messages',
    'orders',
    'users',
    'hero_slides',
    'account_categories',
    'products',
    'categories',
  ];

  if (dropTable) {
    lines.push('-- Suppression préalable des tables existantes');
    for (const t of allTables) {
      lines.push(`DROP TABLE IF EXISTS ${tblRef(t, dialect)};`);
    }
    lines.push('');
  }

  // 1. CATEGORIES
  lines.push('-- 1. Table: categories');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('categories', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`slug`' : 'slug'} VARCHAR(255) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`name`' : 'name'} VARCHAR(255) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`icon`' : 'icon'} VARCHAR(100),`);
  lines.push(`  ${dialect === 'mysql' ? '`image_url`' : 'image_url'} ${longText},`);
  lines.push(`  ${dialect === 'mysql' ? '`color`' : 'color'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`parent_id`' : 'parent_id'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`level`' : 'level'} INT NOT NULL DEFAULT 0`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  const sortedCats = [...(data.categories || [])].sort((a, b) => (a.level || 0) - (b.level || 0));
  for (const c of sortedCats) {
    const vals = [
      sqlVal(c.slug, dialect),
      sqlVal(c.name || '', dialect),
      sqlVal(c.icon || null, dialect),
      sqlVal(includeImages ? c.imageUrl || null : null, dialect),
      sqlVal(c.color || null, dialect),
      sqlVal(c.parentId || null, dialect),
      sqlVal(Number.isFinite(Number(c.level)) ? Number(c.level) : 0, dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('categories', dialect)} ${colList(['slug', 'name', 'icon', 'image_url', 'color', 'parent_id', 'level'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 2. PRODUCTS
  lines.push('-- 2. Table: products');
  lines.push(
    generateProductsSql(data.products || [], {
      dialect,
      includeImages,
      tableName: 'products',
      dropTable: false,
    })
  );

  // 3. ACCOUNT CATEGORIES
  lines.push('-- 3. Table: account_categories');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('account_categories', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`id`' : 'id'} VARCHAR(255) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`title`' : 'title'} VARCHAR(255) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`icon`' : 'icon'} VARCHAR(100),`);
  lines.push(`  ${dialect === 'mysql' ? '`image_url`' : 'image_url'} ${longText},`);
  lines.push(`  ${dialect === 'mysql' ? '`color`' : 'color'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`bg`' : 'bg'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`count`' : 'count'} INT NOT NULL DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`description`' : 'description'} TEXT,`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const ac of data.accountCategories || []) {
    const vals = [
      sqlVal(ac.id, dialect),
      sqlVal(ac.title || '', dialect),
      sqlVal(ac.icon || null, dialect),
      sqlVal(includeImages ? ac.imageUrl || null : null, dialect),
      sqlVal(ac.color || null, dialect),
      sqlVal(ac.bg || null, dialect),
      sqlVal(Number.isFinite(Number(ac.count)) ? Number(ac.count) : 0, dialect),
      sqlVal(ac.desc || null, dialect),
      sqlVal(formatTimestamp(ac.createdAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('account_categories', dialect)} ${colList(['id', 'title', 'icon', 'image_url', 'color', 'bg', 'count', 'description', 'created_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 4. HERO SLIDES
  lines.push('-- 4. Table: hero_slides');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('hero_slides', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`id`' : 'id'} VARCHAR(255) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`title`' : 'title'} VARCHAR(500) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`subtitle`' : 'subtitle'} TEXT,`);
  lines.push(`  ${dialect === 'mysql' ? '`emojis`' : 'emojis'} TEXT,`);
  lines.push(`  ${dialect === 'mysql' ? '`accent`' : 'accent'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`bg`' : 'bg'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`button_text`' : 'button_text'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`link`' : 'link'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`image_url`' : 'image_url'} ${longText}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const hs of data.heroSlides || []) {
    const vals = [
      sqlVal(hs.id || '', dialect),
      sqlVal(hs.title || '', dialect),
      sqlVal(hs.subtitle || null, dialect),
      sqlVal(Array.isArray(hs.emojis) ? JSON.stringify(hs.emojis) : '[]', dialect),
      sqlVal(hs.accent || null, dialect),
      sqlVal(hs.bg || null, dialect),
      sqlVal(hs.buttonText || null, dialect),
      sqlVal(hs.link || null, dialect),
      sqlVal(includeImages ? hs.imageUrl || null : null, dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('hero_slides', dialect)} ${colList(['id', 'title', 'subtitle', 'emojis', 'accent', 'bg', 'button_text', 'link', 'image_url'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 5. USERS
  lines.push('-- 5. Table: users');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('users', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`user_id`' : 'user_id'} VARCHAR(128) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`email`' : 'email'} VARCHAR(255) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`display_name`' : 'display_name'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`photo_url`' : 'photo_url'} ${longText},`);
  lines.push(`  ${dialect === 'mysql' ? '`phone_number`' : 'phone_number'} VARCHAR(64),`);
  lines.push(`  ${dialect === 'mysql' ? '`balance`' : 'balance'} DECIMAL(12, 3) NOT NULL DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`role`' : 'role'} VARCHAR(32) NOT NULL DEFAULT 'user',`);
  lines.push(`  ${dialect === 'mysql' ? '`is_admin`' : 'is_admin'} BOOLEAN NOT NULL DEFAULT FALSE,`);
  lines.push(`  ${dialect === 'mysql' ? '`is_super_admin`' : 'is_super_admin'} BOOLEAN NOT NULL DEFAULT FALSE,`);
  lines.push(`  ${dialect === 'mysql' ? '`fcm_token`' : 'fcm_token'} TEXT,`);
  lines.push(`  ${dialect === 'mysql' ? '`cart`' : 'cart'} ${longText},`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType},`);
  lines.push(`  ${dialect === 'mysql' ? '`updated_at`' : 'updated_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const u of data.users || []) {
    const resolvedRole = u.role || (u.isSuperAdmin ? 'superadmin' : u.isAdmin ? 'admin' : 'user');
    const vals = [
      sqlVal(u.userId, dialect),
      sqlVal(u.email || '', dialect),
      sqlVal(u.displayName || null, dialect),
      sqlVal(u.photoURL || null, dialect),
      sqlVal(u.phoneNumber || null, dialect),
      sqlVal(Number.isFinite(Number(u.balance)) ? Number(u.balance) : 0, dialect),
      sqlVal(resolvedRole, dialect),
      sqlVal(Boolean(u.isAdmin || resolvedRole === 'admin' || resolvedRole === 'superadmin'), dialect),
      sqlVal(Boolean(u.isSuperAdmin || resolvedRole === 'superadmin'), dialect),
      sqlVal(u.fcmToken || null, dialect),
      sqlVal(Array.isArray(u.cart) ? JSON.stringify(u.cart) : '[]', dialect),
      sqlVal(formatTimestamp(u.createdAt), dialect),
      sqlVal(formatTimestamp(u.updatedAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('users', dialect)} ${colList(['user_id', 'email', 'display_name', 'photo_url', 'phone_number', 'balance', 'role', 'is_admin', 'is_super_admin', 'fcm_token', 'cart', 'created_at', 'updated_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 6. ORDERS
  lines.push('-- 6. Table: orders');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('orders', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`order_id`' : 'order_id'} VARCHAR(128) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`user_id`' : 'user_id'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`user_email`' : 'user_email'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`items`' : 'items'} ${longText} NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`total`' : 'total'} DECIMAL(12, 3) NOT NULL DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`status`' : 'status'} VARCHAR(50) NOT NULL DEFAULT 'pending',`);
  lines.push(`  ${dialect === 'mysql' ? '`unread_messages_admin`' : 'unread_messages_admin'} INT DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`unread_messages_user`' : 'unread_messages_user'} INT DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType},`);
  lines.push(`  ${dialect === 'mysql' ? '`updated_at`' : 'updated_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const o of data.orders || []) {
    const sanitizedItems = includeImages
      ? o.items || []
      : (o.items || []).map(({ imageUrl, ...rest }) => rest);
    const vals = [
      sqlVal(o.orderId, dialect),
      sqlVal(o.userId || '', dialect),
      sqlVal(o.userEmail || null, dialect),
      sqlVal(JSON.stringify(sanitizedItems), dialect),
      sqlVal(Number.isFinite(Number(o.total)) ? Number(o.total) : 0, dialect),
      sqlVal(o.status || 'pending', dialect),
      sqlVal(o.unreadMessagesAdmin ?? 0, dialect),
      sqlVal(o.unreadMessagesUser ?? 0, dialect),
      sqlVal(formatTimestamp(o.createdAt), dialect),
      sqlVal(formatTimestamp(o.updatedAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('orders', dialect)} ${colList(['order_id', 'user_id', 'user_email', 'items', 'total', 'status', 'unread_messages_admin', 'unread_messages_user', 'created_at', 'updated_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 7. ORDER MESSAGES
  lines.push('-- 7. Table: order_messages');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('order_messages', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`id`' : 'id'} VARCHAR(128) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`order_id`' : 'order_id'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`text`' : 'text'} TEXT NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`sender_id`' : 'sender_id'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`is_admin`' : 'is_admin'} BOOLEAN NOT NULL DEFAULT FALSE,`);
  lines.push(`  ${dialect === 'mysql' ? '`attachment`' : 'attachment'} ${longText},`);
  lines.push(`  ${dialect === 'mysql' ? '`is_system_message`' : 'is_system_message'} BOOLEAN DEFAULT FALSE,`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const m of data.orderMessages || []) {
    const vals = [
      sqlVal(m.id, dialect),
      sqlVal(m.orderId, dialect),
      sqlVal(m.text || '', dialect),
      sqlVal(m.senderId || '', dialect),
      sqlVal(Boolean(m.isAdmin), dialect),
      sqlVal(m.attachment ? JSON.stringify(m.attachment) : null, dialect),
      sqlVal(Boolean(m.isSystemMessage), dialect),
      sqlVal(formatTimestamp(m.createdAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('order_messages', dialect)} ${colList(['id', 'order_id', 'text', 'sender_id', 'is_admin', 'attachment', 'is_system_message', 'created_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 8. SERVICE REQUESTS
  lines.push('-- 8. Table: service_requests');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('service_requests', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`id`' : 'id'} VARCHAR(128) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`user_id`' : 'user_id'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`user_email`' : 'user_email'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`title`' : 'title'} VARCHAR(255) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`description`' : 'description'} TEXT NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`status`' : 'status'} VARCHAR(50) NOT NULL DEFAULT 'pending',`);
  lines.push(`  ${dialect === 'mysql' ? '`unread_messages_admin`' : 'unread_messages_admin'} INT DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`unread_messages_user`' : 'unread_messages_user'} INT DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const sr of data.serviceRequests || []) {
    const vals = [
      sqlVal(sr.id || '', dialect),
      sqlVal(sr.userId || '', dialect),
      sqlVal(sr.userEmail || null, dialect),
      sqlVal(sr.title || '', dialect),
      sqlVal(sr.description || '', dialect),
      sqlVal(sr.status || 'pending', dialect),
      sqlVal(sr.unreadMessagesAdmin ?? 0, dialect),
      sqlVal(sr.unreadMessagesUser ?? 0, dialect),
      sqlVal(formatTimestamp(sr.createdAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('service_requests', dialect)} ${colList(['id', 'user_id', 'user_email', 'title', 'description', 'status', 'unread_messages_admin', 'unread_messages_user', 'created_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 9. SERVICE REQUEST MESSAGES
  lines.push('-- 9. Table: service_request_messages');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('service_request_messages', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`id`' : 'id'} VARCHAR(128) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`request_id`' : 'request_id'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`text`' : 'text'} TEXT NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`sender_id`' : 'sender_id'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`is_admin`' : 'is_admin'} BOOLEAN NOT NULL DEFAULT FALSE,`);
  lines.push(`  ${dialect === 'mysql' ? '`attachment`' : 'attachment'} ${longText},`);
  lines.push(`  ${dialect === 'mysql' ? '`is_system_message`' : 'is_system_message'} BOOLEAN DEFAULT FALSE,`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const m of data.serviceRequestMessages || []) {
    const vals = [
      sqlVal(m.id, dialect),
      sqlVal(m.requestId, dialect),
      sqlVal(m.text || '', dialect),
      sqlVal(m.senderId || '', dialect),
      sqlVal(Boolean(m.isAdmin), dialect),
      sqlVal(m.attachment ? JSON.stringify(m.attachment) : null, dialect),
      sqlVal(Boolean(m.isSystemMessage), dialect),
      sqlVal(formatTimestamp(m.createdAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('service_request_messages', dialect)} ${colList(['id', 'request_id', 'text', 'sender_id', 'is_admin', 'attachment', 'is_system_message', 'created_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 10. GIFT CODES
  lines.push('-- 10. Table: gift_codes');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('gift_codes', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`id`' : 'id'} VARCHAR(128) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`code`' : 'code'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`type`' : 'type'} VARCHAR(50) DEFAULT 'credit',`);
  lines.push(`  ${dialect === 'mysql' ? '`value`' : 'value'} DECIMAL(12, 3) NOT NULL DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`status`' : 'status'} VARCHAR(50) NOT NULL DEFAULT 'active',`);
  lines.push(`  ${dialect === 'mysql' ? '`used_by`' : 'used_by'} VARCHAR(128),`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const g of data.giftCodes || []) {
    const vals = [
      sqlVal(g.id, dialect),
      sqlVal(g.code || '', dialect),
      sqlVal(g.type || 'credit', dialect),
      sqlVal(Number.isFinite(Number(g.value)) ? Number(g.value) : 0, dialect),
      sqlVal(g.status || 'active', dialect),
      sqlVal(g.usedBy || null, dialect),
      sqlVal(formatTimestamp(g.createdAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('gift_codes', dialect)} ${colList(['id', 'code', 'type', 'value', 'status', 'used_by', 'created_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 11. TRANSACTIONS
  lines.push('-- 11. Table: transactions');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('transactions', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`id`' : 'id'} VARCHAR(128) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`user_id`' : 'user_id'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`amount`' : 'amount'} DECIMAL(12, 3) NOT NULL DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`type`' : 'type'} VARCHAR(50) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`description`' : 'description'} TEXT,`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const t of data.transactions || []) {
    const vals = [
      sqlVal(t.id, dialect),
      sqlVal(t.userId || '', dialect),
      sqlVal(Number.isFinite(Number(t.amount)) ? Number(t.amount) : 0, dialect),
      sqlVal(t.type || 'deposit', dialect),
      sqlVal(t.description || null, dialect),
      sqlVal(formatTimestamp(t.createdAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('transactions', dialect)} ${colList(['id', 'user_id', 'amount', 'type', 'description', 'created_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 12. NOTIFICATIONS
  lines.push('-- 12. Table: notifications');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('notifications', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`id`' : 'id'} VARCHAR(128) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`user_id`' : 'user_id'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`title`' : 'title'} VARCHAR(255) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`message`' : 'message'} TEXT NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`is_read`' : 'is_read'} BOOLEAN NOT NULL DEFAULT FALSE,`);
  lines.push(`  ${dialect === 'mysql' ? '`link`' : 'link'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const n of data.notifications || []) {
    const vals = [
      sqlVal(n.id || '', dialect),
      sqlVal(n.userId || '', dialect),
      sqlVal(n.title || '', dialect),
      sqlVal(n.message || '', dialect),
      sqlVal(Boolean(n.isRead), dialect),
      sqlVal(n.link || null, dialect),
      sqlVal(formatTimestamp(n.createdAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('notifications', dialect)} ${colList(['id', 'user_id', 'title', 'message', 'is_read', 'link', 'created_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  // 13. P2P REQUESTS
  lines.push('-- 13. Table: p2p_requests');
  lines.push(`CREATE TABLE IF NOT EXISTS ${tblRef('p2p_requests', dialect)} (`);
  lines.push(`  ${dialect === 'mysql' ? '`id`' : 'id'} VARCHAR(128) NOT NULL PRIMARY KEY,`);
  lines.push(`  ${dialect === 'mysql' ? '`user_id`' : 'user_id'} VARCHAR(128) NOT NULL,`);
  lines.push(`  ${dialect === 'mysql' ? '`user_email`' : 'user_email'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`account_type`' : 'account_type'} VARCHAR(255),`);
  lines.push(`  ${dialect === 'mysql' ? '`description`' : 'description'} TEXT,`);
  lines.push(`  ${dialect === 'mysql' ? '`price`' : 'price'} DECIMAL(12, 3) NOT NULL DEFAULT 0,`);
  lines.push(`  ${dialect === 'mysql' ? '`phone`' : 'phone'} VARCHAR(64),`);
  lines.push(`  ${dialect === 'mysql' ? '`proof_url`' : 'proof_url'} ${longText},`);
  lines.push(`  ${dialect === 'mysql' ? '`status`' : 'status'} VARCHAR(50) DEFAULT 'pending',`);
  lines.push(`  ${dialect === 'mysql' ? '`created_at`' : 'created_at'} ${dtType}`);
  lines.push(`)${tblOpts}`);
  lines.push('');

  for (const r of data.p2pRequests || []) {
    const vals = [
      sqlVal(r.id || '', dialect),
      sqlVal(r.userId || '', dialect),
      sqlVal(r.userEmail || null, dialect),
      sqlVal(r.accountType || null, dialect),
      sqlVal(r.description || null, dialect),
      sqlVal(Number.isFinite(Number(r.price)) ? Number(r.price) : 0, dialect),
      sqlVal(r.phone || null, dialect),
      sqlVal(includeImages ? r.proofUrl || null : null, dialect),
      sqlVal(r.status || 'pending', dialect),
      sqlVal(formatTimestamp(r.createdAt), dialect),
    ];
    lines.push(
      `INSERT INTO ${tblRef('p2p_requests', dialect)} ${colList(['id', 'user_id', 'user_email', 'account_type', 'description', 'price', 'phone', 'proof_url', 'status', 'created_at'], dialect)} VALUES (${vals.join(', ')});`
    );
  }
  lines.push('');

  if (dialect === 'mysql') {
    lines.push('SET FOREIGN_KEY_CHECKS = 1;');
    lines.push('');
  }

  return lines.join('\n');
}
