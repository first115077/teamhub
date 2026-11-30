// Publishes firestore.rules to Firebase, so rule changes go live without opening the Firebase console.
// Runs from GitHub Actions (.github/workflows/rules.yml) whenever firestore.rules changes on main.
// Uses the same repository secret as the notifications: FIREBASE_SA (Firebase service-account JSON).
import { readFileSync } from 'node:fs';
import { initializeApp, cert } from 'firebase-admin/app';
import { getSecurityRules } from 'firebase-admin/security-rules';

// Problems are reported as GitHub annotations without printing any secret content.
const fail = msg => { console.log('::error title=rules::' + String(msg).replace(/\r?\n/g, ' ')); process.exit(1); };
process.on('unhandledRejection', e => fail(`${e && e.code ? e.code + ': ' : ''}${e && e.message ? e.message : e}`));
const SA = (process.env.FIREBASE_SA || '').trim();
if (!SA) fail('FIREBASE_SA secret is not set.');
let sa;
try { sa = JSON.parse(SA); } catch (e) { fail('FIREBASE_SA is not valid JSON.'); }
if (!sa.project_id || !sa.private_key || !sa.client_email) fail('FIREBASE_SA is not a complete service-account file.');
try { initializeApp({ credential: cert(sa) }); } catch (e) { fail('Could not read the private key in FIREBASE_SA: ' + (e.code || e.message)); }

const source = readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
try {
  const rs = await getSecurityRules().releaseFirestoreRulesetFromSource(source);
  console.log(`::notice title=rules::Published Firestore rules to ${sa.project_id} (ruleset ${rs.name.split('/').pop()}, ${source.length} chars)`);
} catch (e) {
  const m = `${e.code || ''} ${e.message || e}`;
  if (/permission|PERMISSION_DENIED|403/i.test(m))
    fail('The service account may not publish rules. In Google Cloud console > IAM, give the firebase-adminsdk service account the role "Firebase Rules Admin", then run this workflow again. Details: ' + m);
  if (/not been used|disabled|SERVICE_DISABLED/i.test(m))
    fail('The Firebase Rules API is turned off for this project. Turn on "Firebase Rules API" in Google Cloud console > APIs & Services, then run this workflow again. Details: ' + m);
  fail('Rules were not published (the live rules are unchanged): ' + m);
}
