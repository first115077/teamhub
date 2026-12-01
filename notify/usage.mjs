// Reports how much Firestore space Team XD uses, as totals only (no document content is printed).
// Run by hand from GitHub Actions: .github/workflows/usage.yml
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

const fail = m => { console.log('::error title=usage::' + String(m).replace(/\r?\n/g, ' ')); process.exit(1); };
let sa; try { sa = JSON.parse((process.env.FIREBASE_SA || '').trim()); } catch (e) { fail('FIREBASE_SA is missing or not valid JSON.'); }
initializeApp({ credential: cert(sa) });
const db = getFirestore();

// Rough Firestore storage size of a value, following Google's published rules (strings = bytes + 1, numbers 8, etc.)
const size = v => {
  if (v === null || v === undefined) return 1;
  if (typeof v === 'string') return Buffer.byteLength(v) + 1;
  if (typeof v === 'number') return 8;
  if (typeof v === 'boolean') return 1;
  if (v instanceof Date || (v && typeof v.toDate === 'function')) return 8;
  if (Array.isArray(v)) return v.reduce((t, x) => t + size(x), 0);
  if (typeof v === 'object') return Object.entries(v).reduce((t, [k, x]) => t + Buffer.byteLength(k) + 1 + size(x), 0);
  return 8;
};
const LIMIT = 1024 ** 3; // Spark (free) plan: 1 GiB stored
let total = 0, docs = 0; const rows = [];
for (const col of await db.listCollections()) {
  let n = 0, b = 0;
  for (const d of (await col.get()).docs) { n++; b += Buffer.byteLength(d.ref.path) + 1 + size(d.data()) + 32; }
  docs += n; total += b; rows.push([col.id, n, b]);
}
rows.sort((a, b) => b[2] - a[2]);
const mb = b => (b / 1024 / 1024).toFixed(2) + ' MB';
console.log(`::notice title=usage::Firestore about ${mb(total)} of 1024 MB used (${(total / LIMIT * 100).toFixed(2)}%), ${docs} documents. Biggest: ${rows.slice(0, 6).map(r => `${r[0]} ${mb(r[2])} (${r[1]} docs)`).join(', ')}`);
