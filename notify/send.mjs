// Sends phone notifications for Team XD while the app is closed.
// Runs every few minutes from GitHub Actions (.github/workflows/notify.yml).
// Needs the repository secret FIREBASE_SA (Firebase service-account JSON).
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

// Problems are reported as GitHub annotations (visible on the run page) without printing any secret content.
const fail = msg => { console.log('::error title=notify::' + String(msg).replace(/\r?\n/g, ' ')); process.exit(1); };
process.on('unhandledRejection', e => fail(`${e && e.code ? e.code + ': ' : ''}${e && e.message ? e.message : e}`));
const SA = (process.env.FIREBASE_SA || '').trim();
if (!SA) { console.log('::warning title=notify::FIREBASE_SA secret is not set yet - nothing to do.'); process.exit(0); }
let sa;
try { sa = JSON.parse(SA); } catch (e) { fail(`FIREBASE_SA is not valid JSON (length ${SA.length}, starts with "${SA[0]}", ends with "${SA[SA.length - 1]}"). Copy the whole service-account file from { to }.`); }
const missing = ['project_id', 'private_key', 'client_email'].filter(k => !sa[k]);
if (missing.length) fail('FIREBASE_SA is missing: ' + missing.join(', ') + '. Use the file from Project settings > Service accounts > Generate new private key.');
console.log('project:', sa.project_id);
try { initializeApp({ credential: cert(sa) }); } catch (e) { fail('Could not read the private key in FIREBASE_SA: ' + (e.code || e.message)); }
const db = getFirestore();
const now = Date.now();
const MAX_GAP = 60 * 60 * 1000; // after a long pause, only look back one hour

const T = {
  task: { th: 'งานใหม่ถึงคุณ', en: 'New task for you', zh: '你有新任务' },
  leaveReq: { th: 'ใบลารออนุมัติ', en: 'Leave request to approve', zh: '待批准的请假' },
  otReq: { th: 'คำขอ OT รออนุมัติ', en: 'OT request to approve', zh: '待批准的加班' },
  leaveOk: { th: 'ใบลาได้รับอนุมัติ', en: 'Leave approved', zh: '请假已批准' },
  leaveNo: { th: 'ใบลาไม่ได้รับอนุมัติ', en: 'Leave not approved', zh: '请假未批准' },
  otOk: { th: 'OT ได้รับอนุมัติ', en: 'OT approved', zh: '加班已批准' },
  otNo: { th: 'OT ไม่ได้รับอนุมัติ', en: 'OT not approved', zh: '加班未批准' },
  chat: { th: 'ข้อความใหม่', en: 'New message', zh: '新消息' },
  chatN: { th: 'ข้อความใหม่ {n} ข้อความ', en: '{n} new messages', zh: '{n} 条新消息' },
  post: { th: 'ประกาศใหม่', en: 'New announcement', zh: '新公告' },
  rep: { th: 'แจ้งซ่อมใหม่', en: 'New repair request', zh: '新报修' },
  repU: { th: '🚨 แจ้งซ่อมด่วน', en: '🚨 Urgent repair', zh: '🚨 紧急报修' },
  repDone: { th: 'ซ่อมเสร็จแล้ว', en: 'Repair finished', zh: '维修完成' },
  photo: { th: 'รูปภาพ', en: 'Photo', zh: '图片' },
  days: { th: 'วัน', en: 'days', zh: '天' },
  hours: { th: 'ชม.', en: 'h', zh: '小时' },
};
const t = (k, lang, n) => (T[k][lang] || T[k].th).replace('{n}', n);
const clip = (s, n = 120) => String(s || '').slice(0, n);

const metaRef = db.doc('meta/notify');
const meta = (await metaRef.get()).data();
if (!meta) { await metaRef.set({ last: now }); console.log('::notice title=notify::First run OK (project ' + sa.project_id + '). Starting from now.'); process.exit(0); }
const last = Math.max(Number(meta.last) || 0, now - MAX_GAP);

const since = async (col, field) =>
  (await db.collection(col).where(field, '>', last).where(field, '<=', now).get()).docs.map(d => ({ id: d.id, ...d.data() }));

const users = (await db.collection('users').get()).docs.map(d => ({ id: d.id, ...d.data() }));
const active = users.filter(u => ['staff', 'lead', 'admin'].includes(u.role));
const approvers = team => active.filter(u => u.role === 'admin' || (u.role === 'lead' && u.team === team));
const inRoom = room => active.filter(u => room === 'all' || u.team === room || u.role === 'admin');

const out = []; // {to, title(lang=>string), body(lang=>string), v, tag}
const add = (to, title, body, v, tag) => out.push({ to, title, body, v, tag });

for (const x of await since('tasks', 'createdAt'))
  if (x.assignee && x.assignee !== x.by)
    add(x.assignee, l => t('task', l), () => clip(x.title + (x.byName ? ' · ' + x.byName : '')), 'tasks', 'task');

for (const [col, req] of [['leaves', 'leaveReq'], ['ots', 'otReq']]) {
  const L = col === 'leaves';
  for (const x of await since(col, 'createdAt'))
    if (x.status === 'pending')
      for (const u of approvers(x.team)) if (u.id !== x.uid)
        add(u.id, l => t(req, l), l => `${x.name || ''} · ${L ? `${x.type} ${x.days} ${t('days', l)}` : `${x.hours} ${t('hours', l)}`}`, 'approve', 'appr');
  for (const x of await since(col, 'decidedAt'))
    if (x.uid && x.approver !== x.uid && ['approved', 'rejected'].includes(x.status)) {
      const k = (L ? 'leave' : 'ot') + (x.status === 'approved' ? 'Ok' : 'No');
      add(x.uid, l => t(k, l), () => L ? `${x.type} ${x.from}` : String(x.date || ''), L ? 'leave' : 'ot', col + x.id);
    }
}

for (const x of await since('repairs', 'createdAt'))
  for (const u of active.filter(u => u.team === x.team || u.role === 'admin')) if (u.id !== x.by)
    add(u.id, l => t(x.prio === 'urgent' ? 'repU' : 'rep', l), () => clip(`${x.mname}: ${x.problem}`), 'repair', 'rep-' + x.id);
for (const x of await since('repairs', 'doneAt'))
  if (x.by && x.tech !== x.by)
    add(x.by, l => t('repDone', l), () => clip(`${x.mname} · ${x.techName || ''}`), 'repair', 'rep-' + x.id);

// chat: one notification per person per room
const chat = await since('chat', 'createdAt');
const rooms = {};
for (const m of chat) (rooms[m.team] = rooms[m.team] || []).push(m);
for (const [room, msgs] of Object.entries(rooms))
  for (const u of inRoom(room)) {
    const mine = msgs.filter(m => m.uid !== u.id).sort((a, b) => a.createdAt - b.createdAt);
    if (!mine.length) continue;
    const m = mine[mine.length - 1];
    add(u.id, l => mine.length > 1 ? t('chatN', l, mine.length) : `${t('chat', l)} · ${m.name || ''}`,
      l => (mine.length > 1 ? (m.name || '') + ': ' : '') + (m.img ? '📷 ' + t('photo', l) : clip(m.text)), 'chat', 'chat-' + room);
  }

for (const p of await since('posts', 'createdAt'))
  for (const u of inRoom(p.team)) if (u.id !== p.by)
    add(u.id, l => t('post', l), () => clip(p.title || p.body), 'posts', 'post');

// deliver
let sent = 0, dropped = 0;
const tokCache = {};
for (const m of out) {
  if (!(m.to in tokCache)) tokCache[m.to] = (await db.doc('tokens/' + m.to).get()).data() || null;
  const tk = tokCache[m.to];
  if (!tk || !Array.isArray(tk.list) || !tk.list.length) continue;
  const lang = ['th', 'en', 'zh'].includes(tk.lang) ? tk.lang : 'th';
  const data = { title: m.title(lang), body: m.body(lang), v: m.v, tag: m.tag };
  const res = await getMessaging().sendEach(tk.list.map(token => ({ token, data, webpush: { headers: { Urgency: 'high', TTL: '86400' } } })));
  const bad = [];
  res.responses.forEach((r, i) => {
    if (r.success) sent++;
    else if (['messaging/registration-token-not-registered', 'messaging/invalid-registration-token', 'messaging/invalid-argument'].includes(r.error?.code)) bad.push(tk.list[i]);
  });
  if (bad.length) {
    dropped += bad.length;
    tk.list = tk.list.filter(x => !bad.includes(x));
    await db.doc('tokens/' + m.to).update({ list: FieldValue.arrayRemove(...bad) });
  }
}
// tidy up: party-game rooms older than two days
let removedRooms = 0;
try {
  const old = await db.collection('rooms').where('createdAt', '<', now - 2 * 864e5).limit(100).get();
  for (const d of old.docs) { await d.ref.delete(); removedRooms++; }
} catch (e) { console.log('::warning title=notify::room cleanup skipped: ' + (e.code || e.message)); }
await metaRef.set({ last: now, sent, at: new Date(now).toISOString() });
console.log(`::notice title=notify::events=${out.length} sent=${sent} removedTokens=${dropped} oldRooms=${removedRooms}`);
