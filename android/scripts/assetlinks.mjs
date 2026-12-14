/* Writes .well-known/assetlinks.json — the file that lets Android open
   WeKids full screen, with no address bar — from the signing-key
   fingerprints listed in android/twa-manifest.json.

     node android/scripts/assetlinks.mjs      (npm run android:assetlinks)

   List every key that signs a copy users can install: the upload key
   you build with, and the "App signing key certificate" Google Play
   shows under Setup → App signing once Play App Signing is on. A copy
   signed by a key that is not listed opens with an address bar. */
import { readFileSync, writeFileSync } from 'node:fs';

const root = new URL('../../', import.meta.url);
const twa = JSON.parse(readFileSync(new URL('android/twa-manifest.json', root), 'utf8'));

/* Bubblewrap stores them as { name, value }; a bare string is accepted too. */
const prints = (twa.fingerprints || []).map((f) => (typeof f === 'string' ? f : f.value).toUpperCase());
for (const p of prints) {
  if (!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(p)) throw new Error(`not a SHA-256 certificate fingerprint: ${p}`);
}

const statements = prints.length ? [{
  relation: ['delegate_permission/common.handle_all_urls'],
  target: { namespace: 'android_app', package_name: twa.packageId, sha256_cert_fingerprints: prints },
}] : [];

writeFileSync(new URL('.well-known/assetlinks.json', root), `${JSON.stringify(statements, null, 2)}\n`);
console.log(prints.length
  ? `.well-known/assetlinks.json: ${twa.packageId}, ${prints.length} key(s)`
  : '.well-known/assetlinks.json is empty: add fingerprints to android/twa-manifest.json first');
