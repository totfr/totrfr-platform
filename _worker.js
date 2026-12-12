// ============================================================================
//  Totrfr电竞平台 · 多店陪玩系统
//  Cloudflare Pages Functions — /api/*  |  D1 自动建表 + 演示数据
//  商家 / 打手 / 商家后台 / 顾客 / 超级管理  五端一体
//  总开发：Totrfr
// ============================================================================

                                                                                                                    
                               
                                                  
                                                             
                                           
                                           
 
                      
                                              
                                                                                
                                                                      
 
                                
               
                                                             
                                                                        
 
                      
                                                                                                     
                                                                                         
 
                       
                                                                                                       
                                                                       
 
                                                                              
                                
                                   

const BRAND = 'Totrfr电竞平台';
const DEV = 'Totrfr';
const QQ = '加入QQ频道：#腾讯频道：pd51699318';
const STORAGE_LIMIT = 100 * 1024 * 1024;
const AUDIO_FILES = [
  'bgm-1.mp3', 'bgm-2.mp3', 'bgm-3.mp3', 'bgm-4.mp3', 'bgm-5.mp3',
  'track-1.mp3', 'track-2.mp3', 'track-3.mp3', 'track-4.mp3', 'track-5.mp3',
  'track-6.mp3', 'track-7.mp3', 'track-8.mp3', 'track-9.mp3', 'track-10.mp3',
];
const AUDIO_NAMES = [
  '主题曲 01 · Totrfr', '主题曲 02 · 暖阳', '主题曲 03 · 出发', '主题曲 04 · 午后', '主题曲 05 · 归途',
  '氛围曲 01', '氛围曲 02', '氛围曲 03', '氛围曲 04', '氛围曲 05',
  '氛围曲 06', '氛围曲 07', '氛围曲 08', '氛围曲 09', '氛围曲 10',
];
const THEME_NAMES = ['苍蓝异瞳', '窗畔暖阳', '紫眸契约', '夜巡猫影', '粉团出击', '魔女小憩', '白翼誓约', '绿窗微风',
  '蓝帽少女', '手稿与她', '星夜背包', '夕照长发', '蓝裙轻舞', '晴空侧颜', '灰发剪影', '呆毛应援',
  '战火之翼', '抱鲨午睡', '茶会小憩', '灯夜回眸', '银发圆环', '紫夜低语', '窗格之约', '制服星光'];
const TEMPLATES                                     = [
  ['apple', '苹果浅蓝', 'linear-gradient(135deg,#cfe6ff,#8fb6ff)', '2'],
  ['orange', '独眼蛇橙', 'linear-gradient(135deg,#ffd7a8,#ff9d5c)', '14'],
  ['star', '星域紫粉', 'linear-gradient(135deg,#e9c6ff,#ff9bd2)', '3'],
  ['green', '经典绿', 'linear-gradient(135deg,#cfeede,#79c8a0)', '8'],
  ['monster', '怪兽风金', 'linear-gradient(135deg,#f7e3ae,#d8ac4e)', '19'],
  ['sunny', '晴远金', 'linear-gradient(135deg,#fff0c2,#e6bb62)', '23'],
  ['pinkblue', '粉蓝风', 'linear-gradient(135deg,#ffd0ee,#a9cbff)', '22'],
];
const CAT_VIDEO = './assets/video/cat.mp4';
const STATUSES = ['pending', 'accepted', 'completed', 'cancelled'];

const enc = new TextEncoder();
function hex(b             )         { return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join(''); }
function randomToken()         { const a = new Uint8Array(32); crypto.getRandomValues(a); return hex(a.buffer               ); }
async function hashPassword(pw        , salt        )                  {
  const key = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return hex(bits);
}
function safeEqual(a        , b        )          {
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function json(data         , status = 200, headers                         = {})           {
  return new Response(JSON.stringify(data), {
    status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });
}
const ok = (data                          = {}, status = 200, headers                         ) =>
  json({ ok: true, ...data }, status, headers);
const fail = (error        , status = 400) => json({ ok: false, error }, status);
function readCookie(h               , name        )                {
  if (!h) return null;
  for (const p of h.split(';')) {
    const i = p.indexOf('=');
    if (i >= 0 && p.slice(0, i).trim() === name) return decodeURIComponent(p.slice(i + 1).trim());
  }
  return null;
}
function accountCookie(req         , token               , age        )         {
  const secure = new URL(req.url).protocol === 'https:' ? '; Secure' : '';
  return `tfa_session=${token ?? ''}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure}`;
}
function customerCookie(req         , token               , age        )         {
  const secure = new URL(req.url).protocol === 'https:' ? '; Secure' : '';
  return `tfc_session=${token ?? ''}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure}`;
}
function publicAccount(a            ) {
  return { id: a.id, username: a.username, nickname: a.nickname, email: a.email, role: a.role,
    status: a.status, avatar: a.avatar, storage_used: a.storage_used, created_at: a.created_at };
}
function publicCustomer(c             ) {
  return { id: c.id, site_id: c.site_id, username: c.username, nickname: c.nickname,
    contact: c.contact, avatar: c.avatar, balance: c.balance, created_at: c.created_at };
}
function str(v         , f = '')         { return typeof v === 'string' ? v : f; }
function num(v         , f = 0)         { const n = Number(v); return Number.isFinite(n) ? n : f; }
function themeId(v         , f = '3')         { return String(Math.min(24, Math.max(1, Math.floor(num(v, Number(f)) || 3)))); }
function audioFile(v         , f = 'bgm-1.mp3')         { const s = str(v, f); return AUDIO_FILES.includes(s) || s.startsWith('upload:') ? s : f; }
function validEmail(s        )          { return /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(s.trim()); }
function validDomain(s        )          { return /^(?=.{4,120}$)[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?(\.[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)+$/i.test(s.trim()); }
function slugify(s        )         {
  const base = s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 18);
  return base || 'shop';
}
function uid()         { return Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
function orderNo()         { return 'TF' + String(Date.now()).slice(-8) + String(Math.floor(Math.random() * 90 + 10)); }
function decodeSlug(s        )         { try { return decodeURIComponent(s); } catch { return s; } }
async function body(req         )               {
  try { const d = await req.json(); return d && typeof d === 'object' ? (d       ) : {}; } catch { return {}; }
}
async function currentUser(env     , req         )                             {
  const t = readCookie(req.headers.get('cookie'), 'tfa_session');
  if (!t) return null;
  return await env.DB.prepare(
    `SELECT a.* FROM sessions s JOIN accounts a ON a.id=s.account_id
     WHERE s.token=? AND s.expires_at > datetime('now') AND a.status='active'`,
  ).bind(t).first            ();
}
async function currentCustomer(env     , req         )                              {
  const t = readCookie(req.headers.get('cookie'), 'tfc_session');
  if (!t) return null;
  return await env.DB.prepare(
    `SELECT c.* FROM cust_sessions s JOIN customers c ON c.id=s.customer_id
     WHERE s.token=? AND s.expires_at > datetime('now')`,
  ).bind(t).first             ();
}
function requireUser(u                   )                  { return u ? null : fail('请先登录', 401); }
function requireSuper(u                   )                  {
  if (!u) return fail('请先登录', 401);
  return u.role !== 'superadmin' ? fail('需要超级管理员权限', 403) : null;
}

const DDL = `
CREATE TABLE IF NOT EXISTS accounts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE, nickname TEXT NOT NULL, email TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL, salt TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user', status TEXT NOT NULL DEFAULT 'active',
  avatar TEXT NOT NULL DEFAULT '5', storage_used INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY, account_id INTEGER NOT NULL, expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_sessions_account ON sessions(account_id);
CREATE TABLE IF NOT EXISTS applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER NOT NULL, project_name TEXT NOT NULL, domain TEXT NOT NULL,
  email TEXT NOT NULL, note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending', admin_note TEXT NOT NULL DEFAULT '',
  template TEXT NOT NULL DEFAULT 'star', bg_image TEXT NOT NULL DEFAULT '3',
  site_id INTEGER NOT NULL DEFAULT 0, reviewed_at TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS sites (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  owner_id INTEGER NOT NULL, slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL, tagline TEXT NOT NULL DEFAULT '专业游戏护航陪玩 ✦',
  game_focus TEXT NOT NULL DEFAULT '无畏契约',
  custom_domain TEXT NOT NULL DEFAULT '',
  template TEXT NOT NULL DEFAULT 'star', bg_image TEXT NOT NULL DEFAULT '3',
  bg_video INTEGER NOT NULL DEFAULT 0, bg_video_url TEXT NOT NULL DEFAULT '',
  bgm_track TEXT NOT NULL DEFAULT 'bgm-1.mp3',
  bgm_enabled INTEGER NOT NULL DEFAULT 1, bgm_volume INTEGER NOT NULL DEFAULT 45,
  announcement_enabled INTEGER NOT NULL DEFAULT 1, announcement_text TEXT NOT NULL DEFAULT '',
  pay_enabled INTEGER NOT NULL DEFAULT 0, pay_api TEXT NOT NULL DEFAULT '',
  pay_pid TEXT NOT NULL DEFAULT '', pay_key TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'online', views INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (owner_id) REFERENCES accounts(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_sites_owner ON sites(owner_id);
CREATE TABLE IF NOT EXISTS site_staff (
  id INTEGER PRIMARY KEY AUTOINCREMENT, site_id INTEGER NOT NULL,
  name TEXT NOT NULL, game TEXT NOT NULL DEFAULT '无畏契约', rank TEXT NOT NULL DEFAULT '钻石',
  avatar TEXT NOT NULL DEFAULT '5', cover TEXT NOT NULL DEFAULT '14',
  tags TEXT NOT NULL DEFAULT '[]', intro TEXT NOT NULL DEFAULT '',
  price INTEGER NOT NULL DEFAULT 58, rating REAL NOT NULL DEFAULT 5,
  orders INTEGER NOT NULL DEFAULT 0, hot INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'on',
  FOREIGN KEY (site_id) REFERENCES sites(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_staff_site ON site_staff(site_id);
CREATE TABLE IF NOT EXISTS site_services (
  id INTEGER PRIMARY KEY AUTOINCREMENT, site_id INTEGER NOT NULL,
  name TEXT NOT NULL, game TEXT NOT NULL DEFAULT '全游戏',
  category TEXT NOT NULL DEFAULT '陪玩上分', unit TEXT NOT NULL DEFAULT '小时',
  price INTEGER NOT NULL DEFAULT 58, cover TEXT NOT NULL DEFAULT '14',
  description TEXT NOT NULL DEFAULT '',
  FOREIGN KEY (site_id) REFERENCES sites(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_services_site ON site_services(site_id);
CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY AUTOINCREMENT, site_id INTEGER NOT NULL,
  username TEXT NOT NULL, nickname TEXT NOT NULL,
  password_hash TEXT NOT NULL, salt TEXT NOT NULL,
  contact TEXT NOT NULL DEFAULT '', avatar TEXT NOT NULL DEFAULT '',
  balance REAL NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(site_id, username),
  FOREIGN KEY (site_id) REFERENCES sites(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_customers_site ON customers(site_id);
CREATE TABLE IF NOT EXISTS cust_sessions (
  token TEXT PRIMARY KEY, customer_id INTEGER NOT NULL, expires_at TEXT NOT NULL,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS site_orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT, site_id INTEGER NOT NULL,
  order_no TEXT NOT NULL UNIQUE, customer_id INTEGER NOT NULL DEFAULT 0,
  customer_name TEXT NOT NULL, contact TEXT NOT NULL DEFAULT '',
  staff_id INTEGER NOT NULL DEFAULT 0, staff_name TEXT NOT NULL DEFAULT '待打手抢单',
  service_name TEXT NOT NULL, unit TEXT NOT NULL DEFAULT '小时',
  quantity INTEGER NOT NULL DEFAULT 1, unit_price INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL DEFAULT 0, note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'pending', rating INTEGER NOT NULL DEFAULT 0,
  comment TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (site_id) REFERENCES sites(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_orders_site ON site_orders(site_id);
CREATE TABLE IF NOT EXISTS complaints (
  id INTEGER PRIMARY KEY AUTOINCREMENT, site_id INTEGER NOT NULL,
  customer_id INTEGER NOT NULL DEFAULT 0, customer_name TEXT NOT NULL,
  title TEXT NOT NULL, content TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open', created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (site_id) REFERENCES sites(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS uploads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  account_id INTEGER NOT NULL, site_id INTEGER NOT NULL DEFAULT 0,
  name TEXT NOT NULL, size INTEGER NOT NULL DEFAULT 0,
  type TEXT NOT NULL DEFAULT 'image', data TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (account_id) REFERENCES accounts(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_uploads_account ON uploads(account_id);
CREATE TABLE IF NOT EXISTS notices (
  id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`;

let ready = false;
async function ensureReady(env     )                {
  if (ready) return;
  await env.DB.exec(DDL);
  const c = await env.DB.prepare('SELECT COUNT(*) AS n FROM accounts').first          ();
  if ((c?.n ?? 0) === 0) {
    const s1 = randomToken().slice(0, 16), s2 = randomToken().slice(0, 16), s3 = randomToken().slice(0, 16);
    const h1 = await hashPassword('Admin@123456', s1);
    const h2 = await hashPassword('Owner@123456', s2);
    const h3 = await hashPassword('Demo@123456', s3);
    const p = (q        , ...v           ) => env.DB.prepare(q).bind(...v);
    await env.DB.batch([
      p('INSERT OR IGNORE INTO accounts (username,nickname,email,password_hash,salt,role,avatar,storage_used) VALUES (?,?,?,?,?,?,?,?)',
        'admin', '总开发', 'admin@totrfr.com', h1, s1, 'superadmin', '23', 0),
      p('INSERT OR IGNORE INTO accounts (username,nickname,email,password_hash,salt,role,avatar,storage_used) VALUES (?,?,?,?,?,?,?,?)',
        'owner', '阿柒', 'owner@example.com', h2, s2, 'user', '14', 2516582),
      p('INSERT OR IGNORE INTO accounts (username,nickname,email,password_hash,salt,role,avatar,storage_used) VALUES (?,?,?,?,?,?,?,?)',
        'demo', '小饼干', 'demo@example.com', h3, s3, 'user', '5', 0),
      p(`INSERT OR IGNORE INTO sites (owner_id,slug,name,tagline,custom_domain,template,bg_image,bg_video,bgm_track,bgm_enabled,announcement_text,views)
         VALUES (2,?,?,?,?,?,?,?,?,?,?,?)`, 'ace-esports', 'ACE电竞 · 旗舰店', '专业游戏护航陪玩 ✦', 'ace.example.com', 'star', '3', 0, 'bgm-2.mp3', 1,
        '欢迎来到本店！下单前请先填写联系方式，打手接单后会主动联系你～', 328),
      p(`INSERT OR IGNORE INTO sites (owner_id,slug,name,tagline,custom_domain,template,bg_image,bg_video,bgm_track,bgm_enabled,announcement_text,views)
         VALUES (2,?,?,?,?,?,?,?,?,?,?,?)`, 'sky-club', '苍穹陪玩社', '认真上分，也认真复盘 ✦', 'sky.example.com', 'apple', '2', 1, 'track-3.mp3', 1,
        '本店已开启动态视频背景，欢迎体验。', 176),
      p(`INSERT OR IGNORE INTO sites (owner_id,slug,name,tagline,custom_domain,template,bg_image,bg_video,bgm_track,bgm_enabled,announcement_text,views)
         VALUES (3,?,?,?,?,?,?,?,?,?,?,?)`, 'cat-house', '猫猫陪玩屋', '喵一声，这局就交给我 🐾', 'cat.example.com', 'pinkblue', '19', 0, 'bgm-5.mp3', 1,
        '点猫猫请在备注里写「要喵一声」。', 512),
      p(`INSERT OR IGNORE INTO applications (account_id,project_name,domain,email,note) VALUES (3,?,?,?,?)`,
        '第二家分店', 'two.example.com', 'demo@example.com', '想再开一个分店'),
      p(`INSERT OR IGNORE INTO notices (title,content) VALUES (?,?)`,
        'Totrfr电竞平台 开放商家入驻', '提交开站申请 → 超级管理员审核通过 → 即可拥有自己的独立陪玩站。'),
      p(`INSERT OR IGNORE INTO notices (title,content) VALUES (?,?)`,
        '每个商家总存储 100MB', '自己上传的图片 / 音乐 / 视频计入配额，系统内置 24 张插画、15 首 BGM 与猫猫视频不占额度，可随时清理。'),
    ]);
    const staffPool = [
      ['小鸟游', '无畏契约', '辐能战魂', '10', '14', 68, '["声音好听","耐心教学","不压力"]', '前职业青训，上分稳、会报点。'],
      ['白洲', '英雄联盟', '最强王者', '2', '8', 55, '["辅助专精","心态超好"]', '软辅硬辅都能玩，逆风也不摆烂。'],
      ['猫猫', '王者荣耀', '荣耀王者', '5', '19', 48, '["全能补位","话痨"]', '五个位置都能补，边打边聊。'],
      ['星野', '无畏契约', '不朽三', '4', '1', 88, '["残局大师","复盘党"]', '点单附赠赛后复盘。'],
    ];
    const svcPool = [
      ['甜蜜陪玩 · 按小时', '全游戏', '陪玩上分', '小时', 58, '14', '语音连麦，边打边聊'],
      ['排位上分 · 单局', '无畏契约', '陪玩上分', '局', 38, '17', '指定打手带你打排位'],
      ['一对一教学', '全游戏', '教学指导', '小时', 98, '8', '复盘 + 专项训练'],
      ['娱乐匹配局', '英雄联盟', '娱乐局', '局', 28, '2', '不卷胜率，快乐拉满'],
    ];
    const batch                        = [];
    for (let sid = 1; sid <= 3; sid++) {
      staffPool.slice(0, sid === 2 ? 3 : 4).forEach((s, i) => {
        batch.push(p('INSERT INTO site_staff (site_id,name,game,rank,avatar,cover,price,tags,intro,rating,orders,hot) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
          sid, s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7], 4.8 + i * 0.05, 120 + i * 37, i === 0 ? 1 : 0));
      });
      svcPool.forEach((v) => batch.push(p('INSERT INTO site_services (site_id,name,game,category,unit,price,cover,description) VALUES (?,?,?,?,?,?,?,?)',
        sid, v[0], v[1], v[2], v[3], v[4], v[5], v[6])));
    }
    const cs1 = randomToken().slice(0, 16), cs2 = randomToken().slice(0, 16), cs3 = randomToken().slice(0, 16);
    const ch1 = await hashPassword('123456', cs1), ch2 = await hashPassword('123456', cs2), ch3 = await hashPassword('123456', cs3);
    batch.push(
      p('INSERT INTO customers (site_id,username,nickname,password_hash,salt,contact,balance) VALUES (1,?,?,?,?,?,?)', 'user8025', '用户8025', ch1, cs1, 'QQ 4834_1', 98),
      p('INSERT INTO customers (site_id,username,nickname,password_hash,salt,contact,balance) VALUES (1,?,?,?,?,?,?)', 'aze', '阿泽', ch2, cs2, '微信 aze_77', 240),
      p('INSERT INTO customers (site_id,username,nickname,password_hash,salt,contact,balance) VALUES (3,?,?,?,?,?,?)', 'pudding', '布丁', ch3, cs3, 'QQ 556677', 56),
      p(`INSERT INTO site_orders (site_id,order_no,customer_id,customer_name,contact,staff_id,staff_name,service_name,unit,quantity,unit_price,total,note,status,rating,comment,created_at)
         VALUES (1,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, 'TF20261208001', 2, '阿泽', '微信 aze_77', 1, '小鸟游', '甜蜜陪玩 · 按小时', '小时', 2, 68, 136, '我玩哨位', 'completed', 5, '报点超清楚！', '2026-12-08 20:10'),
      p(`INSERT INTO site_orders (site_id,order_no,customer_id,customer_name,contact,staff_id,staff_name,service_name,unit,quantity,unit_price,total,note,status,rating,comment,created_at)
         VALUES (1,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, 'TF20261210002', 1, '用户8025', 'QQ 4834_1', 3, '猫猫', '娱乐匹配局', '局', 1, 48, 48, '随便玩', 'pending', 0, '', '2026-12-10 19:30'),
      p(`INSERT INTO site_orders (site_id,order_no,customer_id,customer_name,contact,staff_id,staff_name,service_name,unit,quantity,unit_price,total,note,status,rating,comment,created_at)
         VALUES (2,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, 'TF20261211003', 2, '阿泽', '微信 aze_77', 5, '小鸟游', '排位上分 · 单局', '局', 3, 68, 204, '想练决斗', 'accepted', 0, '', '2026-12-11 14:02'),
      p(`INSERT INTO site_orders (site_id,order_no,customer_id,customer_name,contact,staff_id,staff_name,service_name,unit,quantity,unit_price,total,note,status,rating,comment,created_at)
         VALUES (3,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`, 'TF20261207004', 3, '布丁', 'QQ 556677', 9, '猫猫', '甜蜜陪玩 · 按小时', '小时', 1, 48, 48, '要喵一声', 'completed', 5, '真的喵了哈哈', '2026-12-07 15:20'),
      p('INSERT INTO complaints (site_id,customer_id,customer_name,title,content,status,created_at) VALUES (1,?,?,?,?,?,?)',
        1, '用户8025', '打手迟到', '约好 8 点，8 点 20 才上线，希望能改时间。', 'open', '2026-12-09 22:10'),
      p('INSERT INTO uploads (account_id,site_id,name,size,type,data,created_at) VALUES (2,?,?,?,?,?,?)', 1, '店招-示例.png', 1258291, 'image', '', '2026-12-02 11:00'),
      p('INSERT INTO uploads (account_id,site_id,name,size,type,data,created_at) VALUES (2,?,?,?,?,?,?)', 1, '店内BGM示例.mp3', 1258291, 'audio', '', '2026-12-03 11:00'),
    );
    await env.DB.batch(batch);
  }
  ready = true;
}

// ---- 视图
const SITE_VIEW = `SELECT s.*, a.nickname AS owner_name,
  (SELECT COUNT(*) FROM site_staff t WHERE t.site_id=s.id) AS staff_count,
  (SELECT COUNT(*) FROM site_services v WHERE v.site_id=s.id) AS service_count,
  (SELECT COUNT(*) FROM site_orders o WHERE o.site_id=s.id) AS order_count,
  (SELECT COUNT(*) FROM customers c WHERE c.site_id=s.id) AS customer_count,
  (SELECT COUNT(*) FROM complaints p WHERE p.site_id=s.id) AS complaint_count
  FROM sites s JOIN accounts a ON a.id=s.owner_id`;
function shapeStaff(r     )      {
  let tags           = [];
  try { tags = JSON.parse(str(r.tags, '[]'))            ; } catch { tags = []; }
  return { ...r, tags };
}
async function siteFull(env     , siteId        ) {
  const [site, staff, services, orders, customers, complaints, uploads] = await Promise.all([
    env.DB.prepare(SITE_VIEW + ' WHERE s.id=?').bind(siteId).first     (),
    env.DB.prepare('SELECT * FROM site_staff WHERE site_id=? ORDER BY id ASC').bind(siteId).all     (),
    env.DB.prepare('SELECT id,site_id,name,game,category,unit,price,cover,description AS "desc" FROM site_services WHERE site_id=? ORDER BY id ASC').bind(siteId).all     (),
    env.DB.prepare('SELECT * FROM site_orders WHERE site_id=? ORDER BY id DESC').bind(siteId).all     (),
    env.DB.prepare('SELECT id,site_id,username,nickname,contact,avatar,balance,created_at FROM customers WHERE site_id=? ORDER BY id ASC').bind(siteId).all     (),
    env.DB.prepare('SELECT * FROM complaints WHERE site_id=? ORDER BY id DESC').bind(siteId).all     (),
    env.DB.prepare('SELECT * FROM uploads WHERE account_id=(SELECT owner_id FROM sites WHERE id=?) ORDER BY id DESC').bind(siteId).all     (),
  ]);
  return { site: site ?? {}, staff: (staff.results ?? []).map(shapeStaff), services: services.results ?? [],
    orders: orders.results ?? [], customers: customers.results ?? [], complaints: complaints.results ?? [], uploads: uploads.results ?? [] };
}
async function ownedSite(env     , user            , siteId        )                      {
  const s = await env.DB.prepare('SELECT * FROM sites WHERE id=?').bind(siteId).first     ();
  if (!s) return null;
  if (user.role !== 'superadmin' && num(s.owner_id) !== user.id) return null;
  return s;
}
function assetsPayload() {
  return {
    images: THEME_NAMES.map((n, i) => ({ id: i + 1, name: n })),
    audio: AUDIO_FILES.map((f, i) => ({ file: f, name: AUDIO_NAMES[i] })),
    video: [{ file: CAT_VIDEO, name: '猫猫视频 · 系统素材，不占存储' }],
    templates: TEMPLATES.map((t) => ({ key: t[0], name: t[1], bg: t[2] })),
    note: '系统内置素材不计入商家 100MB 配额',
  };
}

async function onRequest(ctx     )                    {
  const { request, env } = ctx;
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  if (path !== '/api' && !path.startsWith('/api/')) return ctx.next();

  const method = request.method.toUpperCase();
  const seg = path.slice('/api'.length).split('/').filter(Boolean);
  const head = seg[0] ?? '', a = seg[1] ?? '', b = seg[2] ?? '', c = seg[3] ?? '';

  try {
    await ensureReady(env);
    const user = await currentUser(env, request);
    const cust = await currentCustomer(env, request);

    // -------------------------------------------------- 商家认证
    if (head === 'auth') {
      if (method === 'POST' && a === 'register') {
        const d = await body(request);
        const un = str(d.username).trim().toLowerCase(), em = str(d.email).trim();
        const nick = str(d.nickname).trim(), pw = str(d.password);
        if (!/^[a-z0-9_]{3,20}$/.test(un)) return fail('账号需为 3-20 位小写字母、数字或下划线');
        if (!validEmail(em)) return fail('邮箱格式不正确，请填写正规邮箱');
        if (nick.length < 1 || nick.length > 24) return fail('昵称长度需在 1-24 字');
        if (pw.length < 6 || pw.length > 64) return fail('密码长度需在 6-64 位');
        if (await env.DB.prepare('SELECT id FROM accounts WHERE username=?').bind(un).first()) return fail('该账号已被注册', 409);
        if (await env.DB.prepare('SELECT id FROM accounts WHERE email=?').bind(em).first()) return fail('该邮箱已被使用', 409);
        const salt = randomToken().slice(0, 16), hash = await hashPassword(pw, salt);
        const res = await env.DB.prepare('INSERT INTO accounts (username,nickname,email,password_hash,salt) VALUES (?,?,?,?,?)')
          .bind(un, nick, em, hash, salt).run();
        const accountId = num(res.meta?.last_row_id, 0), token = randomToken();
        await env.DB.prepare("INSERT INTO sessions (token,account_id,expires_at) VALUES (?,?,datetime('now','+7 days'))")
          .bind(token, accountId).run();
        const fresh = await env.DB.prepare('SELECT * FROM accounts WHERE id=?').bind(accountId).first            ();
        return ok({ user: publicAccount(fresh              ) }, 200, { 'set-cookie': accountCookie(request, token, 604800) });
      }
      if (method === 'POST' && a === 'login') {
        const d = await body(request);
        const row = await env.DB.prepare('SELECT * FROM accounts WHERE username=?').bind(str(d.username).trim().toLowerCase()).first            ();
        if (!row) return fail('账号或密码不正确', 401);
        if (row.status !== 'active') return fail('该账号已被停用', 403);
        if (!safeEqual(await hashPassword(str(d.password), row.salt), row.password_hash)) return fail('账号或密码不正确', 401);
        const token = randomToken();
        await env.DB.prepare("INSERT INTO sessions (token,account_id,expires_at) VALUES (?,?,datetime('now','+7 days'))")
          .bind(token, row.id).run();
        return ok({ user: publicAccount(row) }, 200, { 'set-cookie': accountCookie(request, token, 604800) });
      }
      if (method === 'POST' && a === 'logout') {
        const t = readCookie(request.headers.get('cookie'), 'tfa_session');
        if (t) await env.DB.prepare('DELETE FROM sessions WHERE token=?').bind(t).run();
        return ok({}, 200, { 'set-cookie': accountCookie(request, null, 0) });
      }
      if (method === 'GET' && a === 'me') return ok({ user: user ? publicAccount(user) : null });
      if (method === 'PUT' && a === 'profile') {
        const guard = requireUser(user); if (guard) return guard;
        const d = await body(request);
        const em = str(d.email, user .email);
        if (!validEmail(em)) return fail('邮箱格式不正确');
        await env.DB.prepare('UPDATE accounts SET nickname=?,email=?,avatar=? WHERE id=?')
          .bind(str(d.nickname, user .nickname).trim().slice(0, 24), em, themeId(d.avatar, user .avatar), user .id).run();
        const fresh = await env.DB.prepare('SELECT * FROM accounts WHERE id=?').bind(user .id).first            ();
        return ok({ user: publicAccount(fresh              ) });
      }
    }

    // -------------------------------------------------- 平台首页 / 素材
    if (head === 'platform' && method === 'GET') {
      const [stats, notices] = await Promise.all([
        env.DB.prepare(`SELECT (SELECT COUNT(*) FROM accounts WHERE role='user') AS accounts,
          (SELECT COUNT(*) FROM sites) AS sites, (SELECT COUNT(*) FROM site_orders) AS orders,
          (SELECT COUNT(*) FROM customers) AS customers`).first     (),
        env.DB.prepare('SELECT * FROM notices ORDER BY id DESC LIMIT 8').all     (),
      ]);
      return ok({ user: user ? publicAccount(user) : null, brand: BRAND, dev: DEV, qq: QQ,
        storage_limit: STORAGE_LIMIT, stats: { ...(stats ?? {}), templates: TEMPLATES.length, images: 24, audio: AUDIO_FILES.length, video: 1 },
        notices: notices.results ?? [] });
    }
    if (head === 'assets' && method === 'GET') return ok(assetsPayload());

    // -------------------------------------------------- 开站申请（审核制）
    if (head === 'applications') {
      if (method === 'GET' && !a) {
        const guard = requireUser(user); if (guard) return guard;
        const all = url.searchParams.get('all') === '1' && user .role === 'superadmin';
        const r = all
          ? await env.DB.prepare('SELECT p.*, a.nickname AS account_name, a.email AS email_real FROM applications p JOIN accounts a ON a.id=p.account_id ORDER BY p.id DESC').all     ()
          : await env.DB.prepare('SELECT p.*, a.nickname AS account_name, a.email AS email_real FROM applications p JOIN accounts a ON a.id=p.account_id WHERE p.account_id=? ORDER BY p.id DESC').bind(user .id).all     ();
        return ok({ applications: r.results ?? [] });
      }
      if (method === 'POST' && a === 'super-add') {
        const guard = requireSuper(user); if (guard) return guard;
        const d = await body(request);
        const acc = await env.DB.prepare('SELECT * FROM accounts WHERE id=?').bind(num(d.account_id)).first            ();
        if (!acc) return fail('请选择商家账号');
        const res = await env.DB.prepare('INSERT INTO applications (account_id,project_name,domain,email,note) VALUES (?,?,?,?,?)')
          .bind(acc.id, str(d.project_name, '新店铺').slice(0, 30), str(d.domain, 'new.example.com'), acc.email, '由超级管理员代为添加').run();
        return ok({ id: num(res.meta?.last_row_id, 0) }, 201);
      }
      if (method === 'POST' && !a) {
        const guard = requireUser(user); if (guard) return guard;
        const d = await body(request);
        const pn = str(d.project_name).trim().slice(0, 30), dm = str(d.domain).trim().toLowerCase(), em = str(d.email).trim();
        if (!pn) return fail('请填写项目名称');
        if (!validDomain(dm)) return fail('专属域名格式不正确，例如 shop.example.com');
        if (!validEmail(em)) return fail('邮箱必须是正规格式，例如 name@example.com');
        if (await env.DB.prepare("SELECT id FROM applications WHERE domain=? AND status!='rejected'").bind(dm).first()) return fail('该域名已被申请');
        const res = await env.DB.prepare('INSERT INTO applications (account_id,project_name,domain,email,note) VALUES (?,?,?,?,?)')
          .bind(user .id, pn, dm, em, str(d.note).slice(0, 200)).run();
        return ok({ application: { id: num(res.meta?.last_row_id, 0) } }, 201);
      }
      if (method === 'PUT' && a) {
        const guard = requireSuper(user); if (guard) return guard;
        const d = await body(request);
        const ap = await env.DB.prepare('SELECT * FROM applications WHERE id=?').bind(num(a)).first     ();
        if (!ap) return fail('申请不存在', 404);
        if (str(ap.status) !== 'pending') return fail('该申请已处理');
        const dm = str(d.domain, str(ap.domain)), tpl = str(d.template, 'star'), bg = themeId(d.bg_image, '3');
        let siteId = 0;
        if (str(d.status) === 'approved') {
          const res = await env.DB.prepare(
            `INSERT INTO sites (owner_id,slug,name,tagline,custom_domain,template,bg_image,announcement_text)
             VALUES (?,?,?,?,?,?,?,?)`,
          ).bind(num(ap.account_id), slugify(str(ap.project_name)) + '-' + uid().slice(-4), str(ap.project_name),
            '欢迎来到 ' + str(ap.project_name) + ' ✦', dm, tpl, bg, '欢迎来到本店！下单前请先填写联系方式～').run();
          siteId = num(res.meta?.last_row_id, 0);
          const q = (sql        , ...v           ) => env.DB.prepare(sql).bind(...v);
          await env.DB.batch([
            q('INSERT INTO site_staff (site_id,name,game,rank,avatar,cover,price,tags,intro,rating,orders,hot) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
              siteId, '小鸟游', '无畏契约', '辐能战魂', '10', '14', 68, '["声音好听","耐心教学"]', '前职业青训，上分稳。', 4.9, 128, 1),
            q('INSERT INTO site_staff (site_id,name,game,rank,avatar,cover,price,tags,intro,rating,orders,hot) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
              siteId, '白洲', '英雄联盟', '最强王者', '2', '8', 55, '["辅助专精"]', '软辅硬辅都能玩。', 4.9, 165, 0),
            q('INSERT INTO site_staff (site_id,name,game,rank,avatar,cover,price,tags,intro,rating,orders,hot) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
              siteId, '猫猫', '王者荣耀', '荣耀王者', '5', '19', 48, '["全能补位"]', '五个位置都能补。', 5.0, 203, 0),
            q('INSERT INTO site_staff (site_id,name,game,rank,avatar,cover,price,tags,intro,rating,orders,hot) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
              siteId, '星野', '无畏契约', '不朽三', '4', '1', 88, '["复盘党"]', '点单附赠赛后复盘。', 4.8, 96, 0),
            q('INSERT INTO site_services (site_id,name,game,category,unit,price,cover,description) VALUES (?,?,?,?,?,?,?,?)',
              siteId, '甜蜜陪玩 · 按小时', '全游戏', '陪玩上分', '小时', 58, '14', '语音连麦，边打边聊'),
            q('INSERT INTO site_services (site_id,name,game,category,unit,price,cover,description) VALUES (?,?,?,?,?,?,?,?)',
              siteId, '排位上分 · 单局', '无畏契约', '陪玩上分', '局', 38, '17', '指定打手带你打排位'),
            q('INSERT INTO site_services (site_id,name,game,category,unit,price,cover,description) VALUES (?,?,?,?,?,?,?,?)',
              siteId, '一对一教学', '全游戏', '教学指导', '小时', 98, '8', '复盘 + 专项训练'),
            q('INSERT INTO site_services (site_id,name,game,category,unit,price,cover,description) VALUES (?,?,?,?,?,?,?,?)',
              siteId, '娱乐匹配局', '英雄联盟', '娱乐局', '局', 28, '2', '不卷胜率，快乐拉满'),
          ]);
        } else if (str(d.status) !== 'rejected') return fail('请选择通过或驳回');
        await env.DB.prepare("UPDATE applications SET status=?,admin_note=?,template=?,bg_image=?,domain=?,site_id=?,reviewed_at=datetime('now') WHERE id=?")
          .bind(str(d.status), str(d.admin_note).slice(0, 200), tpl, bg, dm, siteId, num(a)).run();
        return ok({ application: { id: num(a), status: str(d.status), site_id: siteId } });
      }
    }

    // -------------------------------------------------- 我的店铺
    if (head === 'sites') {
      if (method === 'GET' && !a) {
        const guard = requireUser(user); if (guard) return guard;
        const all = url.searchParams.get('all') === '1' && user .role === 'superadmin';
        const r = all
          ? await env.DB.prepare(SITE_VIEW + ' ORDER BY s.id DESC').all     ()
          : await env.DB.prepare(SITE_VIEW + ' WHERE s.owner_id=? ORDER BY s.id DESC').bind(user .id).all     ();
        return ok({ sites: r.results ?? [], storage_limit: STORAGE_LIMIT, storage_used: user .storage_used });
      }
      if (a && !b && method === 'GET') {
        const guard = requireUser(user); if (guard) return guard;
        const s = await ownedSite(env, user , num(a)); if (!s) return fail('店铺不存在或无权访问', 404);
        return ok(await siteFull(env, num(a)));
      }
      if (a && !b && method === 'DELETE') {
        const guard = requireUser(user); if (guard) return guard;
        const s = await ownedSite(env, user , num(a)); if (!s) return fail('无权删除', 404);
        await env.DB.prepare('DELETE FROM sites WHERE id=?').bind(num(a)).run();
        return ok({});
      }
      if (a && !b && method === 'PUT') {
        const guard = requireUser(user); if (guard) return guard;
        const s = await ownedSite(env, user , num(a)); if (!s) return fail('无权修改', 404);
        const d = await body(request);
        const KEYS                                                        = {
          name: (v, o) => str(v, str(o)).slice(0, 30), tagline: (v, o) => str(v, str(o)).slice(0, 60),
          game_focus: (v, o) => str(v, str(o, '无畏契约')), custom_domain: (v, o) => str(v, str(o)).slice(0, 120),
          template: (v, o) => str(v, str(o, 'star')), bg_image: (v, o) => themeId(v, str(o, '3')),
          bg_video: (v, o) => v !== undefined ? (v ? 1 : 0) : num(o, 0),
          bg_video_url: (v, o) => str(v, str(o)).slice(0, 300),
          bgm_track: (v, o) => audioFile(v, str(o, 'bgm-1.mp3')),
          bgm_enabled: (v, o) => v !== undefined ? (v ? 1 : 0) : num(o, 1),
          bgm_volume: (v, o) => Math.min(100, Math.max(0, num(v, num(o, 45)))),
          announcement_enabled: (v, o) => v !== undefined ? (v ? 1 : 0) : num(o, 1),
          announcement_text: (v, o) => str(v, str(o)).slice(0, 500),
          pay_enabled: (v, o) => v !== undefined ? (v ? 1 : 0) : num(o, 0),
          pay_api: (v, o) => str(v, str(o)).slice(0, 200), pay_pid: (v, o) => str(v, str(o)).slice(0, 100),
          pay_key: (v, o) => str(v, str(o)).slice(0, 200),
          status: (v, o) => str(v, str(o, 'online')) === 'offline' ? 'offline' : 'online',
        };
        const sets           = [], vals            = [];
        Object.keys(KEYS).forEach((k) => {
          if (d[k] !== undefined) { sets.push(k + '=?'); vals.push(KEYS[k](d[k], s[k])); }
        });
        if (sets.length) await env.DB.prepare('UPDATE sites SET ' + sets.join(',') + ' WHERE id=?').bind(...vals, num(a)).run();
        const fresh = await env.DB.prepare(SITE_VIEW + ' WHERE s.id=?').bind(num(a)).first     ();
        return ok({ site: fresh ?? {} });
      }
      // 打手 / 商品 / 订单 / 投诉
      if (a && b === 'staff' && c === 'save' && method === 'POST') {
        const guard = requireUser(user); if (guard) return guard;
        const s = await ownedSite(env, user , num(a)); if (!s) return fail('无权操作', 404);
        const d = await body(request);
        const tags = JSON.stringify(Array.isArray(d.tags) ? (d.tags             ).map((x) => str(x)) : []);
        if (num(d.id) > 0) {
          await env.DB.prepare('UPDATE site_staff SET name=?,game=?,rank=?,avatar=?,cover=?,price=?,tags=?,intro=?,hot=?,status=? WHERE id=? AND site_id=?')
            .bind(str(d.name), str(d.game, '无畏契约'), str(d.rank, '钻石'), themeId(d.avatar, '5'), themeId(d.cover, '14'),
              num(d.price, 58), tags, str(d.intro), d.hot ? 1 : 0, str(d.status, 'on') === 'off' ? 'off' : 'on', num(d.id), num(a)).run();
        } else {
          await env.DB.prepare('INSERT INTO site_staff (site_id,name,game,rank,avatar,cover,price,tags,intro,hot,status) VALUES (?,?,?,?,?,?,?,?,?,?,?)')
            .bind(num(a), str(d.name), str(d.game, '无畏契约'), str(d.rank, '钻石'), themeId(d.avatar, '5'), themeId(d.cover, '14'),
              num(d.price, 58), tags, str(d.intro), d.hot ? 1 : 0, str(d.status, 'on') === 'off' ? 'off' : 'on').run();
        }
        return ok({});
      }
      if (a && b === 'staff' && c && method === 'DELETE') {
        const guard = requireUser(user); if (guard) return guard;
        const s = await ownedSite(env, user , num(a)); if (!s) return fail('无权操作', 404);
        await env.DB.prepare('DELETE FROM site_staff WHERE id=? AND site_id=?').bind(num(c), num(a)).run();
        return ok({});
      }
      if (a && b === 'services' && c === 'save' && method === 'POST') {
        const guard = requireUser(user); if (guard) return guard;
        const s = await ownedSite(env, user , num(a)); if (!s) return fail('无权操作', 404);
        const d = await body(request);
        if (num(d.id) > 0) {
          await env.DB.prepare('UPDATE site_services SET name=?,game=?,category=?,unit=?,price=?,cover=?,description=? WHERE id=? AND site_id=?')
            .bind(str(d.name), str(d.game, '全游戏'), str(d.category, '陪玩上分'), str(d.unit, '小时'),
              num(d.price, 58), themeId(d.cover, '14'), str(d.desc), num(d.id), num(a)).run();
        } else {
          await env.DB.prepare('INSERT INTO site_services (site_id,name,game,category,unit,price,cover,description) VALUES (?,?,?,?,?,?,?,?)')
            .bind(num(a), str(d.name), str(d.game, '全游戏'), str(d.category, '陪玩上分'), str(d.unit, '小时'),
              num(d.price, 58), themeId(d.cover, '14'), str(d.desc)).run();
        }
        return ok({});
      }
      if (a && b === 'services' && c && method === 'DELETE') {
        const guard = requireUser(user); if (guard) return guard;
        const s = await ownedSite(env, user , num(a)); if (!s) return fail('无权操作', 404);
        await env.DB.prepare('DELETE FROM site_services WHERE id=? AND site_id=?').bind(num(c), num(a)).run();
        return ok({});
      }
      if (a && b === 'orders' && c && method === 'PUT') {
        const guard = requireUser(user); if (guard) return guard;
        const s = await ownedSite(env, user , num(a)); if (!s) return fail('无权操作', 404);
        const d = await body(request);
        if (!STATUSES.includes(str(d.status))) return fail('状态不合法');
        await env.DB.prepare('UPDATE site_orders SET status=? WHERE id=? AND site_id=?').bind(str(d.status), num(c), num(a)).run();
        return ok({});
      }
      if (a && b === 'complaints' && c && method === 'PUT') {
        const guard = requireUser(user); if (guard) return guard;
        const s = await ownedSite(env, user , num(a)); if (!s) return fail('无权操作', 404);
        const d = await body(request);
        await env.DB.prepare('UPDATE complaints SET status=? WHERE id=? AND site_id=?')
          .bind(str(d.status) === 'closed' ? 'closed' : 'open', num(c), num(a)).run();
        return ok({});
      }
    }

    // -------------------------------------------------- 上传 / 清理（100MB）
    if (head === 'uploads') {
      if (method === 'GET') {
        const guard = requireUser(user); if (guard) return guard;
        const r = await env.DB.prepare('SELECT * FROM uploads WHERE account_id=? ORDER BY id DESC').bind(user .id).all     ();
        return ok({ uploads: r.results ?? [], storage_limit: STORAGE_LIMIT, storage_used: user .storage_used });
      }
      if (method === 'POST') {
        const guard = requireUser(user); if (guard) return guard;
        const d = await body(request), size = num(d.size, 0);
        if (size <= 0) return fail('文件无效');
        if ((user .storage_used || 0) + size > STORAGE_LIMIT) return fail('总存储已达 100MB 上限，请先清理自己的文件');
        const res = await env.DB.prepare('INSERT INTO uploads (account_id,site_id,name,size,type,data) VALUES (?,?,?,?,?,?)')
          .bind(user .id, num(d.site_id), str(d.name, '未命名').slice(0, 60), size, str(d.type, 'image'), str(d.data).slice(0, 900000)).run();
        const used = (user .storage_used || 0) + size;
        await env.DB.prepare('UPDATE accounts SET storage_used=? WHERE id=?').bind(used, user .id).run();
        return ok({ upload: { id: num(res.meta?.last_row_id, 0) }, storage_used: used }, 201);
      }
      if (method === 'DELETE' && a) {
        const guard = requireUser(user); if (guard) return guard;
        const up = await env.DB.prepare('SELECT * FROM uploads WHERE id=? AND account_id=?').bind(num(a), user .id).first     ();
        if (!up) return fail('文件不存在', 404);
        await env.DB.prepare('DELETE FROM uploads WHERE id=?').bind(num(a)).run();
        const used = Math.max(0, (user .storage_used || 0) - num(up.size));
        await env.DB.prepare('UPDATE accounts SET storage_used=? WHERE id=?').bind(used, user .id).run();
        return ok({ storage_used: used });
      }
    }

    // -------------------------------------------------- 公开店铺 + 顾客系统
    if (head === 's' && a) {
      const slug = decodeSlug(a);
      const ps = await env.DB.prepare("SELECT * FROM sites WHERE slug=? AND status='online'").bind(slug).first     ();
      if (!ps) return fail('店铺不存在或已下线', 404);
      const sid = num(ps.id);
      const myCust = cust && num(cust.site_id) === sid ? cust : null;

      if (method === 'GET' && !b) {
        await env.DB.prepare('UPDATE sites SET views=views+1 WHERE id=?').bind(sid).run();
        const [staff, services, reviews, myOrders, myComplaints, hall, uploads] = await Promise.all([
          env.DB.prepare("SELECT * FROM site_staff WHERE site_id=? AND status='on' ORDER BY hot DESC, orders DESC").bind(sid).all     (),
          env.DB.prepare('SELECT * FROM site_services WHERE site_id=? ORDER BY id ASC').bind(sid).all     (),
          env.DB.prepare("SELECT * FROM site_orders WHERE site_id=? AND status='completed' AND rating>0 ORDER BY id DESC LIMIT 5").bind(sid).all     (),
          myCust ? env.DB.prepare('SELECT * FROM site_orders WHERE site_id=? AND customer_id=? ORDER BY id DESC').bind(sid, myCust.id).all     () : Promise.resolve({ results: [] }),
          myCust ? env.DB.prepare('SELECT * FROM complaints WHERE site_id=? AND customer_id=? ORDER BY id DESC').bind(sid, myCust.id).all     () : Promise.resolve({ results: [] }),
          env.DB.prepare("SELECT * FROM site_orders WHERE site_id=? AND status='pending' ORDER BY id DESC").bind(sid).all     (),
          env.DB.prepare('SELECT id,name,size,type,data FROM uploads WHERE account_id=?').bind(num(ps.owner_id)).all     (),
        ]);
        return ok({
          site: { ...ps, views: num(ps.views, 0) + 1 }, brand: BRAND, dev: DEV, qq: QQ,
          staff: (staff.results ?? []).map(shapeStaff), services: services.results ?? [],
          reviews: reviews.results ?? [], customer: myCust ? publicCustomer(myCust) : null,
          my_orders: myOrders.results ?? [], my_complaints: myComplaints.results ?? [],
          hall: hall.results ?? [], uploads: uploads.results ?? [],
        });
      }
      if (b === 'auth' && c === 'register' && method === 'POST') {
        const d = await body(request);
        const un = str(d.username).trim().toLowerCase(), pw = str(d.password);
        if (!/^[a-z0-9_]{3,20}$/.test(un)) return fail('账号需为 3-20 位小写字母、数字或下划线');
        if (pw.length < 6) return fail('密码至少 6 位');
        if (await env.DB.prepare('SELECT id FROM customers WHERE site_id=? AND username=?').bind(sid, un).first()) return fail('该账号已被注册');
        const salt = randomToken().slice(0, 16), hash = await hashPassword(pw, salt);
        const res = await env.DB.prepare('INSERT INTO customers (site_id,username,nickname,password_hash,salt,contact) VALUES (?,?,?,?,?,?)')
          .bind(sid, un, str(d.nickname, un), hash, salt, str(d.contact).slice(0, 100)).run();
        const cid = num(res.meta?.last_row_id, 0), token = randomToken();
        await env.DB.prepare("INSERT INTO cust_sessions (token,customer_id,expires_at) VALUES (?,?,datetime('now','+7 days'))").bind(token, cid).run();
        const fresh = await env.DB.prepare('SELECT * FROM customers WHERE id=?').bind(cid).first             ();
        return ok({ customer: publicCustomer(fresh               ) }, 200, { 'set-cookie': customerCookie(request, token, 604800) });
      }
      if (b === 'auth' && c === 'login' && method === 'POST') {
        const d = await body(request);
        const row = await env.DB.prepare('SELECT * FROM customers WHERE site_id=? AND username=?')
          .bind(sid, str(d.username).trim().toLowerCase()).first             ();
        if (!row || !safeEqual(await hashPassword(str(d.password), row.salt), row.password_hash)) return fail('账号或密码不正确', 401);
        const token = randomToken();
        await env.DB.prepare("INSERT INTO cust_sessions (token,customer_id,expires_at) VALUES (?,?,datetime('now','+7 days'))").bind(token, row.id).run();
        return ok({ customer: publicCustomer(row) }, 200, { 'set-cookie': customerCookie(request, token, 604800) });
      }
      if (b === 'auth' && c === 'logout' && method === 'POST') {
        const t = readCookie(request.headers.get('cookie'), 'tfc_session');
        if (t) await env.DB.prepare('DELETE FROM cust_sessions WHERE token=?').bind(t).run();
        return ok({}, 200, { 'set-cookie': customerCookie(request, null, 0) });
      }
      if (b === 'auth' && c === 'me' && method === 'GET') return ok({ customer: myCust ? publicCustomer(myCust) : null });
      if (b === 'profile' && method === 'PUT') {
        if (!myCust) return fail('请先登录', 401);
        const d = await body(request);
        await env.DB.prepare('UPDATE customers SET nickname=?,contact=?,avatar=? WHERE id=?')
          .bind(str(d.nickname, myCust.nickname).slice(0, 24), str(d.contact, myCust.contact).slice(0, 100), str(d.avatar, myCust.avatar).slice(0, 900000), myCust.id).run();
        const fresh = await env.DB.prepare('SELECT * FROM customers WHERE id=?').bind(myCust.id).first             ();
        return ok({ customer: publicCustomer(fresh               ) });
      }
      if (b === 'recharge' && method === 'POST') {
        if (!myCust) return fail('请先登录', 401);
        const d = await body(request), amt = Math.min(9999, Math.max(1, num(d.amount, 0)));
        const bal = (myCust.balance || 0) + amt;
        await env.DB.prepare('UPDATE customers SET balance=? WHERE id=?').bind(bal, myCust.id).run();
        return ok({ balance: bal });
      }
      if (b === 'order' && method === 'POST') {
        if (!myCust) return fail('请先登录后再点单', 401);
        const d = await body(request);
        const svc = await env.DB.prepare('SELECT * FROM site_services WHERE id=? AND site_id=?').bind(num(d.service_id), sid).first     ();
        if (!svc) return fail('请选择商品');
        const stf = await env.DB.prepare('SELECT * FROM site_staff WHERE id=? AND site_id=?').bind(num(d.staff_id), sid).first     ();
        const price = stf ? num(stf.price, 58) : num(svc.price, 58);
        const qty = Math.min(20, Math.max(1, num(d.quantity, 1))), no = orderNo();
        await env.DB.prepare(
          `INSERT INTO site_orders (site_id,order_no,customer_id,customer_name,contact,staff_id,staff_name,service_name,unit,quantity,unit_price,total,note)
           VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        ).bind(sid, no, myCust.id, myCust.nickname, myCust.contact, stf ? num(stf.id) : 0,
          stf ? str(stf.name) : '待打手抢单', str(svc.name), str(svc.unit, '小时'), qty, price, price * qty,
          str(d.note).slice(0, 300)).run();
        return ok({ order_no: no, total: price * qty }, 201);
      }
      if (b === 'grab' && method === 'POST') {
        const d = await body(request);
        const o = await env.DB.prepare('SELECT * FROM site_orders WHERE id=? AND site_id=?').bind(num(d.order_id), sid).first     ();
        if (!o) return fail('订单不存在', 404);
        if (str(o.status) !== 'pending') return fail('该订单已被接走');
        const stf = await env.DB.prepare('SELECT * FROM site_staff WHERE id=? AND site_id=?').bind(num(d.staff_id), sid).first     ();
        if (!stf) return fail('请选择打手身份');
        await env.DB.prepare("UPDATE site_orders SET staff_id=?,staff_name=?,status='accepted' WHERE id=?")
          .bind(num(stf.id), str(stf.name), num(o.id)).run();
        return ok({});
      }
      if (b === 'complaint' && method === 'POST') {
        if (!myCust) return fail('请先登录', 401);
        const d = await body(request);
        const res = await env.DB.prepare('INSERT INTO complaints (site_id,customer_id,customer_name,title,content) VALUES (?,?,?,?,?)')
          .bind(sid, myCust.id, myCust.nickname, str(d.title, '投诉').slice(0, 40), str(d.content).slice(0, 500)).run();
        return ok({ complaint: { id: num(res.meta?.last_row_id, 0) } }, 201);
      }
    }

    // -------------------------------------------------- 超级管理后台
    if (head === 'super') {
      const guard = requireSuper(user); if (guard) return guard;
      if (a === 'overview' && method === 'GET') {
        const [s, notices] = await Promise.all([
          env.DB.prepare(`SELECT (SELECT COUNT(*) FROM accounts WHERE role='user') AS accounts,
            (SELECT COUNT(*) FROM sites) AS sites,
            (SELECT COUNT(*) FROM applications WHERE status='pending') AS applications,
            (SELECT COUNT(*) FROM site_staff) AS staff,
            (SELECT COUNT(*) FROM site_services) AS services,
            (SELECT COUNT(*) FROM site_orders) AS orders,
            (SELECT COUNT(*) FROM customers) AS customers,
            (SELECT COUNT(*) FROM complaints) AS complaints,
            (SELECT COALESCE(SUM(total),0) FROM site_orders WHERE status!='cancelled') AS revenue,
            (SELECT COUNT(*) FROM uploads) AS uploads,
            (SELECT COALESCE(SUM(storage_used),0) FROM accounts) AS storage_used`).first     (),
          env.DB.prepare('SELECT * FROM notices ORDER BY id DESC LIMIT 5').all     (),
        ]);
        return ok({ stats: s ?? {}, notices: notices.results ?? [] });
      }
      if (a === 'applications' && method === 'GET') {
        const [r, acc] = await Promise.all([
          env.DB.prepare('SELECT p.*, a.nickname AS account_name, a.email AS email_real FROM applications p JOIN accounts a ON a.id=p.account_id ORDER BY p.id DESC').all     (),
          env.DB.prepare("SELECT id,username,nickname,email,role,status,avatar,storage_used,created_at FROM accounts WHERE role='user' ORDER BY id ASC").all     (),
        ]);
        return ok({ applications: r.results ?? [], accounts: acc.results ?? [] });
      }
      if (a === 'sites' && method === 'GET') {
        const r = await env.DB.prepare(SITE_VIEW + ' ORDER BY s.id DESC LIMIT 200').all     ();
        return ok({ sites: r.results ?? [] });
      }
      if (a === 'accounts' && method === 'GET') {
        const r = await env.DB.prepare(`SELECT a.id,a.username,a.nickname,a.email,a.role,a.status,a.avatar,a.storage_used,a.created_at,
          (SELECT COUNT(*) FROM sites s WHERE s.owner_id=a.id) AS site_count FROM accounts a ORDER BY a.id ASC LIMIT 200`).all     ();
        return ok({ accounts: r.results ?? [] });
      }
      if (a === 'accounts' && b && method === 'PUT') {
        const d = await body(request);
        if (num(b) === user .id) return fail('不能修改自己的超管账号');
        await env.DB.prepare('UPDATE accounts SET role=?, status=? WHERE id=?')
          .bind(str(d.role) === 'superadmin' ? 'superadmin' : 'user', str(d.status) === 'banned' ? 'banned' : 'active', num(b)).run();
        return ok({});
      }
      if (a === 'orders' && method === 'GET') {
        const r = await env.DB.prepare('SELECT o.*, s.name AS site_name FROM site_orders o JOIN sites s ON s.id=o.site_id ORDER BY o.id DESC LIMIT 200').all     ();
        return ok({ orders: r.results ?? [] });
      }
      if (a === 'customers' && method === 'GET') {
        const r = await env.DB.prepare('SELECT c.id,c.site_id,c.username,c.nickname,c.contact,c.avatar,c.balance,c.created_at, s.name AS site_name FROM customers c JOIN sites s ON s.id=c.site_id ORDER BY c.id DESC LIMIT 200').all     ();
        return ok({ customers: r.results ?? [] });
      }
      if (a === 'complaints' && method === 'GET') {
        const r = await env.DB.prepare('SELECT p.*, s.name AS site_name FROM complaints p JOIN sites s ON s.id=p.site_id ORDER BY p.id DESC LIMIT 200').all     ();
        return ok({ complaints: r.results ?? [] });
      }
      if (a === 'complaints' && b && method === 'PUT') {
        const d = await body(request);
        await env.DB.prepare('UPDATE complaints SET status=? WHERE id=?')
          .bind(str(d.status) === 'closed' ? 'closed' : 'open', num(b)).run();
        return ok({});
      }
      if (a === 'sites' && b && method === 'PUT') {
        const d = await body(request);
        await env.DB.prepare('UPDATE sites SET status=? WHERE id=?')
          .bind(str(d.status) === 'offline' ? 'offline' : 'online', num(b)).run();
        return ok({});
      }
      if (a === 'sites' && b && method === 'DELETE') {
        await env.DB.prepare('DELETE FROM sites WHERE id=?').bind(num(b)).run();
        return ok({});
      }
      if (a === 'notices' && method === 'POST') {
        const d = await body(request), title = str(d.title).trim();
        if (!title) return fail('公告标题不能为空');
        await env.DB.prepare('INSERT INTO notices (title,content) VALUES (?,?)').bind(title, str(d.content).slice(0, 500)).run();
        return ok({}, 201);
      }
    }

    return fail('接口不存在', 404);
  } catch (err) {
    return fail(`服务异常：${err instanceof Error ? err.message : '未知错误'}`, 500);
  }
}


// ---- Cloudflare Pages Advanced Mode 入口 ----
// 静态文件（index.html）走 ASSETS；/api/* 走上面的 D1 后端
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '');
    if (path !== '/api' && !path.startsWith('/api/')) {
      if (env && env.ASSETS && typeof env.ASSETS.fetch === 'function') {
        return env.ASSETS.fetch(request);
      }
      return new Response('Not found', { status: 404 });
    }
    return onRequest({
      request,
      env,
      params: {},
      waitUntil: (p) => ctx.waitUntil(p),
      next: () => new Response('Not found', { status: 404 }),
    });
  },
};
