/**
 * Aşiyan Evleri Portalı · sunucu (Google Apps Script)
 *
 * Bu kod "Aşiyan Portal Veri" e-tablosunun Uzantılar > Apps Script bölümüne yapıştırılır
 * (ayrı bir Apps Script projesine yapıştırılırsa tabloyu ve klasörü kendisi bulur ya da oluşturur).
 * Veriler e-tablonun bulunduğu Drive klasöründe "portal-veri.json" dosyasında tutulur,
 * okunabilir kopyası e-tablonun sayfalarına (Daireler, Hareketler, Giderler, Alacak Verecek) yazılır.
 * Dosyalar (belge, fatura, dekont, talep fotoğrafı, yedek) aynı klasörün alt klasörlerine kaydedilir.
 *
 * Kurulum:
 *  1) Üstteki işlev listesinden "ilkCalistir"ı seçip Çalıştır'a basın, Google'ın istediği izinleri verin.
 *  2) Dağıt > Yeni dağıtım > Web uygulaması: Yürüten "Ben", Erişimi olan "Herkes" > Dağıt.
 *  3) Çıkan web uygulaması adresini portala bağlayın (portal ilk açılışta yönetim şifresini sorar).
 */

const VERI_DOSYA = 'portal-veri.json';
const TABLO_AD = 'Aşiyan Portal Veri';
const KLASOR_AD = 'Aşiyan Evleri Portal';
const KLASOR = { belge: 'Belgeler', fatura: 'Faturalar', dekont: 'Dekontlar', talep: 'Talep fotoğrafları', yedek: 'Yedekler', rapor: 'Aylık raporlar' };
const OTURUM_GUN = 30;      // yönetim oturumu: kullanıldıkça 30 gün uzar
const SAKIN_GUN = 3650;     // daire oturumu: kendisi "Çıkış yap" demedikçe kapanmaz
const SAKIN_OTURUM_MAX = 10; // bir dairenin aynı anda açık kalabilecek cihaz sayısı
const TZ = 'Europe/Istanbul';
const N = 63;

const P = () => PropertiesService.getScriptProperties();

/* ---------- Giriş noktaları ---------- */
function doGet() {
  return cikti({ ok: true, ad: 'Aşiyan Evleri Portal sunucusu', kurulu: !!P().getProperty('ADMIN_H') });
}

function doPost(e) {
  let q;
  try { q = JSON.parse(e.postData.contents); } catch (err) { return cikti({ ok: false, hata: 'Geçersiz istek' }); }
  try {
    const f = ISLEM[q.op];
    if (!f) return cikti({ ok: false, hata: 'Bilinmeyen işlem' });
    return cikti(f(q) || { ok: true });
  } catch (err) {
    return cikti({ ok: false, kod: err && err.kod || '', hata: String(err && err.message || err) });
  }
}

function cikti(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function kodlu(kod, mesaj) { const e = new Error(mesaj || kod); e.kod = kod; return e; }

/* ---------- Kurulum (editörden bir kez çalıştırılır) ---------- */
function ilkCalistir() {
  const ss = veriTablosu();
  P().setProperty('SS_ID', ss.getId());
  P().deleteProperty('KLASOR_ID');
  Object.keys(KLASOR).forEach(altKlasor);
  veriDosya();
  tetikleyiciler();
  Logger.log('Hazır. Veri tablosu: ' + ss.getUrl());
  Logger.log('Portal klasörü: ' + klasor().getUrl());
  Logger.log('Şimdi Dağıt > Yeni dağıtım > Web uygulaması ile yayına alın.');
}

/* Kod e-tablodan açıldıysa o tablo; değilse Drive'daki "Aşiyan Portal Veri" tablosu; o da yoksa yenisi oluşturulur. */
function veriTablosu() {
  let ss = null;
  try { ss = SpreadsheetApp.getActiveSpreadsheet(); } catch (e) { }
  if (ss) return ss;
  const it = DriveApp.getFilesByName(TABLO_AD);
  while (it.hasNext()) {
    const f = it.next();
    if (f.getMimeType() === MimeType.GOOGLE_SHEETS && !f.isTrashed()) return SpreadsheetApp.openById(f.getId());
  }
  ss = SpreadsheetApp.create(TABLO_AD);
  const kit = DriveApp.getFoldersByName(KLASOR_AD);
  const k = kit.hasNext() ? kit.next() : DriveApp.createFolder(KLASOR_AD);
  DriveApp.getFileById(ss.getId()).moveTo(k);
  return ss;
}

function tetikleyiciler() {
  const var_ = ScriptApp.getProjectTriggers().map(t => t.getHandlerFunction());
  if (var_.indexOf('aylikYedek') < 0) ScriptApp.newTrigger('aylikYedek').timeBased().onMonthDay(1).atHour(6).create();
  if (var_.indexOf('aynaZamanli') < 0) ScriptApp.newTrigger('aynaZamanli').timeBased().everyMinutes(30).create();
}

/* ---------- Depolama ---------- */
function tablo() {
  const id = P().getProperty('SS_ID');
  return id ? SpreadsheetApp.openById(id) : veriTablosu();
}

function klasor() {
  const id = P().getProperty('KLASOR_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) { } }
  const it = DriveApp.getFileById(tablo().getId()).getParents();
  const k = it.hasNext() ? it.next() : DriveApp.getRootFolder();
  P().setProperty('KLASOR_ID', k.getId());
  return k;
}

function altKlasor(tur) {
  const ad = KLASOR[tur] || 'Diğer';
  const anahtar = 'K_' + tur;
  const id = P().getProperty(anahtar);
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) { } }
  const ana = klasor(), it = ana.getFoldersByName(ad);
  const k = it.hasNext() ? it.next() : ana.createFolder(ad);
  P().setProperty(anahtar, k.getId());
  return k;
}

function veriDosya() {
  const id = P().getProperty('VERI_ID');
  if (id) { try { return DriveApp.getFileById(id); } catch (e) { } }
  const k = klasor(), it = k.getFilesByName(VERI_DOSYA);
  const f = it.hasNext() ? it.next() : k.createFile(VERI_DOSYA, '{}', MimeType.PLAIN_TEXT);
  P().setProperty('VERI_ID', f.getId());
  return f;
}

function oku() {
  const s = veriDosya().getBlob().getDataAsString('UTF-8');
  return s ? JSON.parse(s) : {};
}

function yaz(d) {
  veriDosya().setContent(JSON.stringify(d));
  P().setProperties({ V: String(d._v || 0), IV: String(d._iv || 0) });
}

function kilitle(fn) {
  const L = LockService.getScriptLock();
  L.waitLock(25000);
  try { return fn(); } finally { L.releaseLock(); }
}

/* ---------- Şifre ve oturum ---------- */
function ozet(pw, tuz) {
  let h = tuz + '|' + pw;
  for (let i = 0; i < 400; i++) h = Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, h, Utilities.Charset.UTF_8));
  return h;
}
function rid(n) { return (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').slice(0, n || 24); }
function kucuk(s) { return String(s || '').trim().toLocaleLowerCase('tr-TR'); }
function sifreAyarla(n, pw) { const s = rid(16); P().setProperty('a_' + n, JSON.stringify({ s: s, h: ozet(pw, s) })); }
function sifreKaydi(n) { const a = P().getProperty('a_' + n); return a ? JSON.parse(a) : null; }

function oturumGun(rol) { return rol === 'daire' ? SAKIN_GUN : OTURUM_GUN; }

function oturumAc(rol, n) {
  temizle();
  if (rol === 'daire') {
    // Aynı dairenin çok eski oturumlarını sınırla (en eskisi kapanır)
    const all = P().getProperties(), es = [];
    Object.keys(all).forEach(k => { if (k.indexOf('s_') === 0) { try { const o = JSON.parse(all[k]); if (o.r === 'daire' && o.n === n) es.push({ k: k, exp: o.exp }); } catch (e) { } } });
    es.sort((a, b) => a.exp - b.exp).slice(0, Math.max(0, es.length - SAKIN_OTURUM_MAX + 1)).forEach(x => P().deleteProperty(x.k));
  }
  const tok = rid(40);
  P().setProperty('s_' + tok, JSON.stringify({ r: rol, n: n || 0, exp: Date.now() + oturumGun(rol) * 864e5 }));
  return tok;
}

function oturum(q, rol) {
  const s = q.tok && P().getProperty('s_' + q.tok);
  if (!s) throw kodlu('oturum', 'Oturumun süresi doldu, yeniden giriş yapın.');
  const o = JSON.parse(s);
  if (o.exp < Date.now()) { P().deleteProperty('s_' + q.tok); throw kodlu('oturum', 'Oturumun süresi doldu, yeniden giriş yapın.'); }
  if (rol && o.r !== rol) throw kodlu('yetki', 'Bu işlem için yetkiniz yok.');
  const hedef = Date.now() + oturumGun(o.r) * 864e5;
  if (hedef - o.exp > 5 * 864e5) { o.exp = hedef; P().setProperty('s_' + q.tok, JSON.stringify(o)); }
  return o;
}

function temizle() {
  const t = Date.now(), all = P().getProperties();
  Object.keys(all).forEach(k => {
    if (k.indexOf('s_') === 0 || k.indexOf('r_') === 0) {
      try { if (JSON.parse(all[k]).exp < t) P().deleteProperty(k); } catch (e) { P().deleteProperty(k); }
    }
  });
}

function daireBul(d, u) {
  u = kucuk(u);
  if (!u) return 0;
  const us = d.users || {};
  for (let i = 1; i <= N; i++) if (us[i] && us[i].kadi && kucuk(us[i].kadi) === u) return i;
  const m = u.match(/(\d+)(?!.*\d)/);
  const n = m ? parseInt(m[1], 10) : 0;
  return n >= 1 && n <= N && us[n] ? n : 0;
}

function denemeSay(anahtar, artir) {
  const c = CacheService.getScriptCache(), k = 'f_' + anahtar, v = +(c.get(k) || 0);
  if (artir) c.put(k, String(v + 1), 900);
  return v;
}

/* ---------- Veri görünümleri ---------- */
function temizKopya(d) {
  const y = JSON.parse(JSON.stringify(d));
  delete y._ayna;
  Object.keys(y.users || {}).forEach(n => { delete y.users[n].pass; delete y.users[n].hp; });
  return y;
}

function yonetimVeri(d) {
  const y = temizKopya(d);
  const pr = P().getProperties();
  Object.keys(y.users || {}).forEach(n => { y.users[n].hp = !!pr['a_' + n]; });
  return { veri: y, v: d._v || 0, iv: d._iv || 0, ts: Date.now() };
}

/* Sakin yalnızca kendi dairesini, harcamaların kalem/açıklamasını ve toplu kasa hareketlerini görür. */
function sakinVeri(d, n) {
  const us = d.users || {}, u = us[n] || {};
  const users = {};
  for (let i = 1; i <= N; i++) users[i] = {};
  users[n] = { ad: u.ad || '', kiraci: u.kiraci || '', hitap: u.hitap || '', kadi: u.kadi || '', email: u.email || '', status: u.status || '', tel: u.tel || '', ktel: u.ktel || '' };
  const rows = {}, tuk = {};
  for (let i = 1; i <= N; i++) { rows[i] = []; tuk[i] = []; }
  rows[n] = (d.rows || {})[n] || [];
  tuk[n] = (d.tuk || {})[n] || [];
  const gider = (d.gider || []).map(g => ({ id: g.id, p: g.p, d: g.d, k: g.k, a: g.a || '', t: g.t, hm: g.hm || 0, mk: g.mk || 0, br: g.br || '' }));
  const veri = {
    users: users, rows: rows, tuk: tuk, gider: gider,
    docs: d.docs || [], duyuru: d.duyuru || [],
    talep: (d.talep || []).filter(x => x.n === n),
    bildirim: (d.bildirim || []).filter(x => x.n === n),
    kasaE: d.kasaE || [], kasa0: d.kasa0 || 0, aidat: d.aidat, ek: d.ek, finV: d.finV || '', pushIstek: d.pushIstek || 0,
    haric: [], bankSeen: {}, bankPending: [], bankBatches: [], giderPending: [], giderMap: {}, bankMap: {}, maps: {}, resets: {}, sms: []
  };
  return { veri: veri, v: d._v || 0, iv: d._iv || 0, ts: Date.now() };
}

/* ---------- İşlemler ---------- */
const ISLEM = {};

ISLEM.durum = () => ({ ok: true, kurulu: !!P().getProperty('ADMIN_H') });

ISLEM.kurulum = q => kilitle(() => {
  if (P().getProperty('ADMIN_H')) return { ok: false, hata: 'Kurulum daha önce yapılmış. Yönetim girişini kullanın.' };
  const u = kucuk(q.u || 'yonetim'), pw = String(q.p || '');
  if (!/^[a-z0-9._çğıöşü-]{3,30}$/.test(u)) return { ok: false, hata: 'Kullanıcı adı 3-30 karakter olmalı.' };
  if (pw.length < 8) return { ok: false, hata: 'Şifre en az 8 karakter olmalı.' };
  const s = rid(16);
  P().setProperties({ ADMIN_U: u, ADMIN_S: s, ADMIN_H: ozet(pw, s), PORTAL_URL: String(q.url || '') });
  Object.keys(KLASOR).forEach(altKlasor);
  if (q.veri && q.veri.users && q.veri.rows) {
    const y = temizKopya(q.veri);
    y._v = 1; y._iv = 0; y._ts = Date.now();
    yaz(y);
  }
  try { tetikleyiciler(); } catch (e) { }
  const d = oku();
  return Object.assign({ ok: true, tok: oturumAc('admin', 0), rol: 'admin' }, yonetimVeri(d));
});

ISLEM.giris = q => {
  const u = kucuk(q.u), pw = String(q.p || '');
  if (denemeSay(u) >= 5) return { ok: false, hata: 'Çok fazla hatalı deneme. 15 dakika sonra tekrar deneyin.' };
  const hatali = () => { denemeSay(u, true); return { ok: false, hata: 'Kullanıcı adı veya şifre hatalı.' }; };
  if (u === (P().getProperty('ADMIN_U') || 'yonetim')) {
    const h = P().getProperty('ADMIN_H');
    if (!h || ozet(pw, P().getProperty('ADMIN_S')) !== h) return hatali();
    CacheService.getScriptCache().remove('f_' + u);
    if (q.url) P().setProperty('PORTAL_URL', String(q.url));
    return Object.assign({ ok: true, tok: oturumAc('admin', 0), rol: 'admin' }, yonetimVeri(oku()));
  }
  const d = oku(), n = daireBul(d, u);
  if (!n) return hatali();
  const us = d.users[n];
  if (us.status === 'kilitli') return { ok: false, hata: 'Bu hesap yönetim tarafından kilitlendi. Yönetime başvurun.' };
  const a = sifreKaydi(n);
  if (!a) return { ok: false, hata: 'Daire ' + n + ' henüz hesabını oluşturmadı. Yönetimin gönderdiği davet linkini kullanın.' };
  if (ozet(pw, a.s) !== a.h) return hatali();
  CacheService.getScriptCache().remove('f_' + u);
  return Object.assign({ ok: true, tok: oturumAc('daire', n), rol: 'daire', n: n }, sakinVeri(d, n));
};

ISLEM.cikis = q => { if (q.tok) P().deleteProperty('s_' + q.tok); return { ok: true }; };

ISLEM.veri = q => {
  const o = oturum(q), d = oku();
  if (o.r === 'admin') return Object.assign({ ok: true, rol: 'admin' }, yonetimVeri(d));
  if ((d.users[o.n] || {}).status === 'kilitli') throw kodlu('oturum', 'Bu hesap yönetim tarafından kilitlendi.');
  return Object.assign({ ok: true, rol: 'daire', n: o.n }, sakinVeri(d, o.n));
};

ISLEM.yokla = q => { oturum(q); return { ok: true, v: +(P().getProperty('V') || 0), iv: +(P().getProperty('IV') || 0) }; };

ISLEM.kaydet = q => {
  oturum(q, 'admin');
  return kilitle(() => {
    const d = oku(), v = d._v || 0;
    if (q.base !== v) return { ok: false, kod: 'cakisma', hata: 'Başka bir yönetici bu arada kaydetti.' };
    const y = q.veri;
    if (!y || !y.users || !y.rows) throw new Error('Eksik veri gönderildi.');
    const ts = +q.ts || 0;
    let birlesti = false;
    // Yönetim bu veriyi yükledikten sonra sakinlerden gelen bildirim ve talepler korunur
    ['bildirim', 'talep'].forEach(k => {
      const ids = {};
      (y[k] || []).forEach(x => ids[x.id] = 1);
      (d[k] || []).forEach(x => { if ((x.ts || 0) > ts && !ids[x.id]) { (y[k] = y[k] || []).push(x); birlesti = true; } });
    });
    Object.keys(d.users || {}).forEach(n => {
      const su = d.users[n], yu = y.users[n];
      if (su && yu && (su.uts || 0) > ts) { ['email', 'status', 'invite', 'uts'].forEach(f => yu[f] = su[f]); birlesti = true; }
    });
    // Yeni davet linki üretilen dairenin eski şifresi geçersiz olur
    Object.keys(y.users).forEach(n => {
      const yu = y.users[n], su = (d.users || {})[n];
      delete yu.pass; delete yu.hp;
      if (yu.invite && (!su || su.invite !== yu.invite)) P().deleteProperty('a_' + n);
    });
    y._v = v + 1; y._iv = d._iv || 0; y._ts = Date.now();
    if (!q.ayna) y._ayna = d._ayna;
    yaz(y);
    aynaBelki(y);
    const r = { ok: true, v: y._v, ts: y._ts };
    if (birlesti) r.veri = yonetimVeri(y).veri;
    return r;
  });
};

ISLEM.sifreBelirle = q => {
  oturum(q, 'admin');
  const n = +q.n, pw = String(q.p || '');
  if (!(n >= 1 && n <= N)) throw new Error('Daire bulunamadı.');
  if (pw.length < 6) return { ok: false, hata: 'Şifre en az 6 karakter olmalı.' };
  sifreAyarla(n, pw);
  return { ok: true };
};

ISLEM.sifreDegistir = q => {
  const o = oturum(q), eski = String(q.eski || ''), yeni = String(q.yeni || '');
  if (yeni.length < 8) return { ok: false, hata: 'Yeni şifre en az 8 karakter olmalı.' };
  if (o.r === 'admin') {
    if (ozet(eski, P().getProperty('ADMIN_S')) !== P().getProperty('ADMIN_H')) return { ok: false, hata: 'Mevcut şifre hatalı.' };
    const s = rid(16); P().setProperties({ ADMIN_S: s, ADMIN_H: ozet(yeni, s) });
    return { ok: true };
  }
  const a = sifreKaydi(o.n);
  if (!a || ozet(eski, a.s) !== a.h) return { ok: false, hata: 'Mevcut şifre hatalı.' };
  sifreAyarla(o.n, yeni);
  return { ok: true };
};

ISLEM.davetBilgi = q => {
  const d = oku(), n = +q.n, u = (d.users || {})[n];
  if (!u || !u.invite || u.invite !== q.davet || u.status === 'kilitli') return { ok: false };
  return { ok: true, n: n, email: u.email || '' };
};

ISLEM.davet = q => kilitle(() => {
  const d = oku(), n = +q.n, u = (d.users || {})[n];
  if (!u || !u.invite || u.invite !== q.davet || u.status === 'kilitli') return { ok: false, hata: 'Bu davet linki geçersiz. Yönetimden yeni link isteyin.' };
  const em = kucuk(q.email), pw = String(q.p || '');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) return { ok: false, hata: 'Geçerli bir e-posta adresi yazın.' };
  if (pw.length < 8) return { ok: false, hata: 'Şifre en az 8 karakter olmalı.' };
  sifreAyarla(n, pw);
  u.email = em; u.status = 'aktif'; u.invite = null; u.uts = Date.now();
  d._iv = (d._iv || 0) + 1;
  yaz(d);
  return Object.assign({ ok: true, tok: oturumAc('daire', n), rol: 'daire', n: n }, sakinVeri(d, n));
});

ISLEM.unuttum = q => {
  const genel = { ok: true };
  const d = oku(), n = daireBul(d, q.u), em = kucuk(q.email);
  if (!n) return genel;
  const u = d.users[n];
  if (u.status !== 'aktif' || !u.email || kucuk(u.email) !== em || !sifreKaydi(n)) return genel;
  const c = CacheService.getScriptCache();
  if (c.get('m_' + n)) return genel;
  c.put('m_' + n, '1', 600);
  const tok = rid(32);
  P().setProperty('r_' + tok, JSON.stringify({ n: n, exp: Date.now() + 3600e3 }));
  const link = (P().getProperty('PORTAL_URL') || '') + '#sifirla-' + tok;
  MailApp.sendEmail({
    to: u.email, name: 'Aşiyan Evleri Yönetimi', subject: 'Aşiyan Evleri portalı · şifre sıfırlama',
    body: 'Merhaba,\n\nDaire ' + n + ' için şifre sıfırlama isteği aldık. Yeni şifrenizi 1 saat içinde bu linkten belirleyebilirsiniz:\n\n' + link + '\n\nBu isteği siz yapmadıysanız bu e-postayı dikkate almayın.\n\nAşiyan Evleri Yönetimi'
  });
  return genel;
};

ISLEM.sifirlaBilgi = q => {
  const r = P().getProperty('r_' + q.kod);
  if (!r) return { ok: false };
  const o = JSON.parse(r);
  if (o.exp < Date.now()) return { ok: false };
  const u = (oku().users || {})[o.n] || {};
  return { ok: true, n: o.n, email: u.email || '' };
};

ISLEM.sifirla = q => {
  const r = P().getProperty('r_' + q.kod);
  if (!r) return { ok: false, hata: 'Bu link kullanılmış ya da süresi dolmuş.' };
  const o = JSON.parse(r);
  if (o.exp < Date.now()) return { ok: false, hata: 'Bu link kullanılmış ya da süresi dolmuş.' };
  const pw = String(q.p || '');
  if (pw.length < 8) return { ok: false, hata: 'Şifre en az 8 karakter olmalı.' };
  sifreAyarla(o.n, pw);
  P().deleteProperty('r_' + q.kod);
  const d = oku();
  return Object.assign({ ok: true, tok: oturumAc('daire', o.n), rol: 'daire', n: o.n }, sakinVeri(d, o.n));
};

function sakinDosyasi(fid, n) {
  if (!fid) return null;
  const f = DriveApp.getFileById(fid);
  if (f.getDescription() !== 'daire:' + n) throw kodlu('yetki', 'Dosya bu daireye ait değil.');
  return fid;
}

function gelenKutusu(o, fn) {
  return kilitle(() => {
    const d = oku();
    fn(d);
    d._iv = (d._iv || 0) + 1;
    yaz(d);
    return Object.assign({ ok: true, rol: 'daire', n: o.n }, sakinVeri(d, o.n));
  });
}

ISLEM.bildirim = q => {
  const o = oturum(q, 'daire'), x = q.x || {};
  const t = +x.t;
  if (!(t > 0)) return { ok: false, hata: 'Tutarı yazın.' };
  const fid = sakinDosyasi(x.fid, o.n);
  return gelenKutusu(o, d => {
    (d.bildirim = d.bildirim || []).push({
      id: rid(8), n: o.n, t: Math.round(t * 100) / 100, d: String(x.d || '').slice(0, 10), tur: String(x.tur || 'aidat').slice(0, 10),
      fid: fid, fname: String(x.fname || '').slice(0, 120), not: String(x.not || '').slice(0, 300), status: 'bekliyor',
      at: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), ts: Date.now()
    });
  });
};

ISLEM.talep = q => {
  const o = oturum(q, 'daire'), x = q.x || {};
  const m = String(x.m || '').trim().slice(0, 1000);
  if (!m) return { ok: false, hata: 'Açıklama yazın.' };
  const fid = sakinDosyasi(x.fid, o.n);
  return gelenKutusu(o, d => {
    (d.talep = d.talep || []).push({
      id: rid(8), n: o.n, d: Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd'), kat: String(x.kat || 'Diğer').slice(0, 40),
      m: m, fid: fid, status: 'yeni', yanit: '', ts: Date.now()
    });
  });
};

ISLEM.yukle = q => {
  const o = oturum(q);
  const izin = o.r === 'admin' ? ['belge', 'fatura', 'dekont', 'talep', 'yedek', 'rapor'] : ['dekont', 'talep'];
  if (izin.indexOf(q.tur) < 0) throw kodlu('yetki', 'Bu dosya türü yüklenemez.');
  const bayt = Utilities.base64Decode(String(q.b64 || ''));
  if (bayt.length > 15e6) return { ok: false, hata: 'Dosya 15 MB\'tan büyük olamaz.' };
  const ad = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd') + ' ' + (o.r === 'daire' ? 'Daire ' + o.n + ' ' : '') + String(q.ad || 'dosya').slice(0, 120);
  const f = altKlasor(q.tur).createFile(Utilities.newBlob(bayt, String(q.mime || 'application/octet-stream'), ad));
  if (o.r === 'daire') f.setDescription('daire:' + o.n);
  if (q.tur === 'rapor' && q.eposta) {
    try {
      MailApp.sendEmail({ to: Session.getEffectiveUser().getEmail(), name: 'Aşiyan Evleri Portalı', subject: 'Aşiyan Evleri · ' + String(q.baslik || 'aylık rapor'), body: 'Portalın hazırladığı rapor ektedir. Bir kopyası Drive\'daki "' + KLASOR.rapor + '" klasöründe.', attachments: [f.getBlob()] });
    } catch (e) { }
  }
  return { ok: true, fid: f.getId() };
};

function bizimDosya(f) {
  const kokler = Object.keys(KLASOR).map(t => P().getProperty('K_' + t)).filter(Boolean);
  const it = f.getParents();
  while (it.hasNext()) if (kokler.indexOf(it.next().getId()) >= 0) return true;
  return false;
}

ISLEM.dosya = q => {
  const o = oturum(q), id = String(q.fid || '');
  if (o.r !== 'admin') {
    const d = oku();
    const izinli = (d.docs || []).some(x => x.fid === id) ||
      (d.talep || []).some(x => x.n === o.n && x.fid === id) ||
      (d.bildirim || []).some(x => x.n === o.n && x.fid === id);
    if (!izinli) throw kodlu('yetki', 'Bu dosyayı görme yetkiniz yok.');
  }
  const f = DriveApp.getFileById(id);
  if (!bizimDosya(f)) throw kodlu('yetki', 'Dosya portal klasöründe değil.');
  const b = f.getBlob();
  return { ok: true, ad: f.getName().replace(/^\d{4}-\d{2}-\d{2} (Daire \d+ )?/, ''), mime: b.getContentType(), b64: Utilities.base64Encode(b.getBytes()) };
};

ISLEM.raporVar = q => {
  oturum(q, 'admin');
  const it = altKlasor('rapor').getFilesByName(String(q.ad || ''));
  return { ok: true, var: it.hasNext() };
};

/* ---------- Telefon bildirimleri (Web Push) ----------
 * Bildirim içeriği yönetimin tarayıcısında şifrelenip imzalanır; sunucu yalnızca
 * cihaz aboneliklerini saklar ve hazır bildirimleri Apple / Google bildirim servisine iletir. */
const PUSH_DOSYA = 'push-aboneler.json';
const PUSH_HOST = /^https:\/\/([a-z0-9-]+\.)*(push\.apple\.com|googleapis\.com|mozilla\.com|windows\.com)\//i;

function pushDosya() {
  const id = P().getProperty('PUSH_ID');
  if (id) { try { return DriveApp.getFileById(id); } catch (e) { } }
  const k = klasor(), it = k.getFilesByName(PUSH_DOSYA);
  const f = it.hasNext() ? it.next() : k.createFile(PUSH_DOSYA, '[]', MimeType.PLAIN_TEXT);
  P().setProperty('PUSH_ID', f.getId());
  return f;
}
function pushOku() { try { return JSON.parse(pushDosya().getBlob().getDataAsString('UTF-8') || '[]'); } catch (e) { return []; } }
function pushYaz(a) { pushDosya().setContent(JSON.stringify(a)); }
const PUSH_GECMIS = 'push-gecmis.json';
function pushGecmisDosya() {
  const id = P().getProperty('PUSHG_ID');
  if (id) { try { return DriveApp.getFileById(id); } catch (e) { } }
  const k = klasor(), it = k.getFilesByName(PUSH_GECMIS);
  const f = it.hasNext() ? it.next() : k.createFile(PUSH_GECMIS, '[]', MimeType.PLAIN_TEXT);
  P().setProperty('PUSHG_ID', f.getId());
  return f;
}
function pushGecmisOku() { try { return JSON.parse(pushGecmisDosya().getBlob().getDataAsString('UTF-8') || '[]'); } catch (e) { return []; } }
function pushGecmisYaz(a) { pushGecmisDosya().setContent(JSON.stringify(a.slice(-200))); }
function pushSir() {
  let s = P().getProperty('PUSH_SIR');
  if (!s) { s = rid(32); P().setProperty('PUSH_SIR', s); }
  return s;
}
function pushImza(b, s) {
  return Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(b + '.' + s, pushSir(), Utilities.Charset.UTF_8)).slice(0, 16);
}
/* Telefonlardan gelen "ulaştı/açıldı" bilgilerini geçmiş dosyasına işler */
function pushIzBirlestir() {
  const all = P().getProperties(), ks = Object.keys(all).filter(k => k.indexOf('pi_') === 0);
  if (!ks.length) return;
  kilitle(() => {
    const g = pushGecmisOku(), byB = {};
    g.forEach(x => byB[x.b] = x);
    ks.forEach(k => {
      const m = k.match(/^pi_([A-Za-z0-9]+)\.([A-Za-z0-9_-]+)\.([ua])$/);
      if (m && byB[m[1]]) { const x = byB[m[1]], f = m[3] === 'u' ? 'ulasti' : 'acildi'; x[f] = x[f] || {}; if (!x[f][m[2]]) x[f][m[2]] = +all[k] || Date.now(); }
    });
    pushGecmisYaz(g);
    ks.forEach(k => P().deleteProperty(k));
  });
}

function pushId(ep) { return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, ep, Utilities.Charset.UTF_8)).slice(0, 22); }

ISLEM.pushPub = () => ({ ok: true, pub: P().getProperty('VAPID_PUB') || '' });

ISLEM.pushAbone = q => {
  const o = oturum(q), s = q.sub || {}, k = s.keys || {};
  const ep = String(s.endpoint || '');
  if (!PUSH_HOST.test(ep) || !k.p256dh || !k.auth) return { ok: false, hata: 'Bu cihazın bildirim adresi tanınmadı.' };
  return kilitle(() => {
    const a = pushOku().filter(x => x.endpoint !== ep);
    a.push({ id: pushId(ep), n: o.r === 'admin' ? 0 : o.n, rol: o.r, endpoint: ep, p256dh: String(k.p256dh).slice(0, 200), auth: String(k.auth).slice(0, 60), cihaz: String(q.cihaz || '').slice(0, 40), ts: Date.now() });
    pushYaz(a);
    return { ok: true, id: pushId(ep) };
  });
};

ISLEM.pushSil = q => {
  oturum(q);
  const ep = String(q.endpoint || '');
  return kilitle(() => { pushYaz(pushOku().filter(x => x.endpoint !== ep)); return { ok: true }; });
};

ISLEM.pushAnahtar = q => {
  oturum(q, 'admin');
  return kilitle(() => {
    if (P().getProperty('VAPID_PUB')) return { ok: true, pub: P().getProperty('VAPID_PUB'), zaten: true };
    if (!/^[A-Za-z0-9_-]{80,90}$/.test(String(q.pub || '')) || !q.jwk || !q.jwk.d) return { ok: false, hata: 'Bildirim anahtarı geçersiz.' };
    P().setProperties({ VAPID_PUB: String(q.pub), VAPID_JWK: JSON.stringify(q.jwk) });
    return { ok: true, pub: q.pub };
  });
};

ISLEM.pushListe = q => {
  oturum(q, 'admin');
  const j = P().getProperty('VAPID_JWK');
  return { ok: true, pub: P().getProperty('VAPID_PUB') || '', jwk: j ? JSON.parse(j) : null, sir: pushSir(), aboneler: pushOku() };
};

ISLEM.pushGonder = q => {
  oturum(q, 'admin');
  const byId = {};
  pushOku().forEach(x => byId[x.id] = x);
  const items = (q.items || []).filter(it => byId[it.id]).slice(0, 500);
  const reqs = items.map(it => ({
    url: byId[it.id].endpoint, method: 'post', contentType: 'application/octet-stream',
    payload: Utilities.base64Decode(String(it.b64 || '')),
    headers: { Authorization: String(it.vapid || ''), 'Content-Encoding': 'aes128gcm', TTL: String(+q.ttl || 86400), Urgency: 'high' },
    muteHttpExceptions: true
  }));
  const sonuc = [], olu = {};
  for (let i = 0; i < reqs.length; i += 50) {
    UrlFetchApp.fetchAll(reqs.slice(i, i + 50)).forEach((r, j) => {
      const c = r.getResponseCode(), it = items[i + j];
      sonuc.push({ id: it.id, kod: c, hata: c >= 300 ? String(r.getContentText() || '').slice(0, 200) : '' });
      if (c === 404 || c === 410) olu[it.id] = 1;
    });
  }
  if (Object.keys(olu).length) kilitle(() => pushYaz(pushOku().filter(x => !olu[x.id])));
  const k = q.kayit || {};
  if (/^[A-Za-z0-9]{8,24}$/.test(String(k.b || ''))) {
    kilitle(() => {
      const g = pushGecmisOku();
      g.push({ b: String(k.b), ts: Date.now(), tur: String(k.tur || '').slice(0, 20), hedef: String(k.hedef || '').slice(0, 20), baslik: String(k.baslik || '').slice(0, 120), metin: String(k.metin || '').slice(0, 400),
        items: sonuc.map(x => ({ s: x.id, n: byId[x.id].n || 0, rol: byId[x.id].rol, cihaz: byId[x.id].cihaz || '', kod: x.kod })), ulasti: {}, acildi: {} });
      pushGecmisYaz(g);
    });
  }
  return { ok: true, sonuc: sonuc, gonderilen: sonuc.filter(x => x.kod < 300).length, silinen: Object.keys(olu).length };
};

/* Telefon bildirimi aldığında / bildirime dokunulduğunda (oturumsuz, imzalı) */
ISLEM.pushIz = q => {
  const b = String(q.b || ''), s = String(q.s || ''), t = q.t === 'a' ? 'a' : 'u';
  if (!/^[A-Za-z0-9]{8,24}$/.test(b) || !/^[A-Za-z0-9_-]{10,30}$/.test(s) || String(q.r || '') !== pushImza(b, s)) return { ok: false };
  const k = 'pi_' + b + '.' + s + '.' + t;
  if (!P().getProperty(k)) P().setProperty(k, String(Date.now()));
  return { ok: true };
};

ISLEM.pushGecmis = q => {
  oturum(q, 'admin');
  pushIzBirlestir();
  return { ok: true, gecmis: pushGecmisOku().slice(-60).reverse() };
};

/* ---------- E-tablo sayfaları (okunabilir kopya) ---------- */
function aynaBelki(d) {
  const son = +(P().getProperty('AYNA_T') || 0);
  if (d._ayna && Date.now() - son > 10 * 60e3) { try { aynaYaz(d._ayna); } catch (e) { P().setProperty('AYNA_KIRLI', '1'); } }
  else if (d._ayna) P().setProperty('AYNA_KIRLI', '1');
}

function aynaZamanli() {
  try { pushIzBirlestir(); } catch (e) { }
  if (P().getProperty('AYNA_KIRLI') !== '1') return;
  const d = oku();
  if (d._ayna) aynaYaz(d._ayna);
}

function aynaYaz(a) {
  const ss = tablo();
  Object.keys(a).forEach(ad => {
    const aoa = a[ad] || [];
    const sh = ss.getSheetByName(ad) || ss.insertSheet(ad);
    sh.clearContents();
    if (!aoa.length) return;
    const w = Math.max.apply(null, aoa.map(r => r.length));
    const rows = aoa.map(r => { const x = r.slice(); while (x.length < w) x.push(''); return x.map(v => v == null ? '' : v); });
    sh.getRange(1, 1, rows.length, w).setValues(rows);
    sh.getRange(1, 1, 1, w).setFontWeight('bold').setBackground('#1F4E78').setFontColor('#FFFFFF');
    sh.setFrozenRows(1);
  });
  ['Sayfa1', 'Sheet1'].forEach(ad => { const s = ss.getSheetByName(ad); if (s && ss.getSheets().length > 1 && s.getLastRow() === 0) ss.deleteSheet(s); });
  P().setProperties({ AYNA_T: String(Date.now()), AYNA_KIRLI: '0' });
}

/* ---------- Aylık yedek (her ayın 1'i 06:00) ---------- */
function aylikYedek() {
  const d = oku();
  if (!d.users) return;
  if (d._ayna) aynaYaz(d._ayna);
  const ay = Utilities.formatDate(new Date(Date.now() - 2 * 864e5), TZ, 'yyyy-MM');
  const k = altKlasor('yedek');
  const json = k.createFile('asiyan-yedek-' + ay + '.json', JSON.stringify({ tur: 'asiyan-portal-yedek', surum: 1, tarih: ay, veri: temizKopya(d) }), MimeType.PLAIN_TEXT);
  const ek = [json.getBlob()];
  try {
    const r = UrlFetchApp.fetch('https://docs.google.com/spreadsheets/d/' + tablo().getId() + '/export?format=xlsx', { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() } });
    const x = k.createFile(r.getBlob().setName('asiyan-tablo-' + ay + '.xlsx'));
    ek.unshift(x.getBlob());
  } catch (e) { }
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(), name: 'Aşiyan Evleri Portalı', subject: 'Aşiyan Evleri · ' + ay + ' aylık yedek',
    body: 'Portal verilerinin ' + ay + ' sonu yedeği ektedir. Kopyaları Drive\'daki "' + KLASOR.yedek + '" klasöründe.\n\nJSON dosyası portalda Raporlar > Tam yedek > Geri yükle ile geri yüklenebilir.',
    attachments: ek
  });
}
