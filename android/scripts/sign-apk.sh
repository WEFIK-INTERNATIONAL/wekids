#!/usr/bin/env bash
# Builds the release APK people download from get.html and signs it with
# the upload key. apksigner asks for the keystore password itself, so it
# never sits in a file or a shell history.
#
#   npm run android:apk            (KEYSTORE=path/to/other.keystore to override)
#
# Writes android/dist/wekids.apk and prints its SHA-256 and the signing
# certificate's fingerprint (the one .well-known/assetlinks.json must list).
set -euo pipefail
cd "$(dirname "$0")/.."

sdk=$(sed -n 's/^sdk.dir=//p' local.properties)
bt=$(ls -d "$sdk"/build-tools/* | sort -V | tail -1)
ks=${KEYSTORE:-wekids-upload.keystore}
[ -f "$ks" ] || { echo "No keystore at android/$ks — see android/README.md, Signing." >&2; exit 1; }

./gradlew --quiet assembleRelease
mkdir -p dist
"$bt/zipalign" -p -f 4 app/build/outputs/apk/release/app-release-unsigned.apk dist/aligned.apk
"$bt/apksigner" sign --ks "$ks" --ks-key-alias wekids --out dist/wekids.apk dist/aligned.apk
rm -f dist/aligned.apk dist/wekids.apk.idsig

"$bt/apksigner" verify --print-certs dist/wekids.apk | grep 'SHA-256'
(cd dist && sha256sum wekids.apk | tee wekids.apk.sha256)
ls -l dist/wekids.apk
