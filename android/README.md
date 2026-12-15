# WeKids for Android

A Trusted Web Activity (TWA): the Android app is https://wekids.wefik.world, opened full screen by
Chrome (or another TWA-capable browser), with the WeKids launcher icon, splash screen, app
shortcuts and themed icon. Nothing about the app lives only in Android — update the website and the
app updates with it.

| | |
|---|---|
| Package | `com.wefik.wekids` |
| Version | 2.1.0 (version code 2) |
| Min / target SDK | 24 / 36 |
| Generated with | Bubblewrap 1.28 (`twa-manifest.json` is its config) |
| Library | `com.google.androidbrowserhelper:androidbrowserhelper:2.8.0` |

## Build

Needs JDK 17 or newer and the Android SDK (platform 36, build-tools 35). Point Gradle at the SDK
once with `local.properties` (not committed):

```properties
sdk.dir=/path/to/Android/Sdk
```

```bash
./gradlew assembleDebug      # app/build/outputs/apk/debug/app-debug.apk — installable, debug-signed
./gradlew bundleRelease      # app/build/outputs/bundle/release/app-release.aab — for Google Play
```

From the repository root, `npm run android:build` runs both.

## Signing

The release bundle is signed with the **upload key**. Create it once and keep the keystore and its
passwords in a password manager — never in the repository (`.gitignore` refuses `*.keystore`,
`*.jks` and `keystore.properties`):

```bash
keytool -genkeypair -v -keystore wekids-upload.keystore -alias wekids \
  -keyalg RSA -keysize 2048 -validity 10000
```

Then create `android/keystore.properties`:

```properties
storeFile=wekids-upload.keystore
storePassword=…
keyAlias=wekids
keyPassword=…
```

With that file present, `./gradlew bundleRelease` signs the bundle; without it the bundle is left
unsigned. (`npx @bubblewrap/cli build` signs too, using `signingKey` in `twa-manifest.json`.)

Use **Play App Signing** (the default for new apps): Google re-signs what users download with its
own app signing key, and the upload key can be reset if it is ever lost.

## Digital Asset Links

Android opens the site full screen only if the site vouches for the app. That is
`/.well-known/assetlinks.json` on wekids.wefik.world, listing the SHA-256 fingerprint of every key
that signs a copy users install. Until it does, the app opens with a browser address bar.

1. Get the fingerprints:
   - the upload key: `keytool -list -v -keystore wekids-upload.keystore -alias wekids` → `SHA256:`
   - Google's app signing key: Play Console → your app → Setup → App signing → *App signing key
     certificate* → SHA-256.
2. Add both to `fingerprints` in `android/twa-manifest.json`:
   ```json
   "fingerprints": [
     { "name": "upload", "value": "AB:CD:…" },
     { "name": "play", "value": "12:34:…" }
   ]
   ```
3. From the repository root: `npm run android:assetlinks` — writes `.well-known/assetlinks.json`.
4. Deploy the website, then check:
   ```bash
   curl -s https://wekids.wefik.world/.well-known/assetlinks.json
   ```
   and Google's checker:
   `https://digitalassetlinks.googleapis.com/v1/statements:list?source.web.site=https://wekids.wefik.world&relation=delegate_permission/common.handle_all_urls`

## Download from the website (APK)

Besides Google Play, the app is a direct download on https://wekids.wefik.world/get.html, from a
GitHub release. People who install it this way get the same app; the games update with the
website, so a new APK is only needed when this Android project changes (version, icons,
shortcuts).

1. Bump `appVersionName`/`appVersionCode` in `twa-manifest.json` and `versionName`/`versionCode`
   in `app/build.gradle`.
2. From the repository root: `npm run android:apk`. It builds the release APK, signs it with
   `wekids-upload.keystore` (`apksigner` asks for the password), and prints the signing
   certificate's SHA-256 and the file's SHA-256. The APK is `android/dist/wekids.apk`.
3. The certificate's SHA-256 must be in `fingerprints` here and in `.well-known/assetlinks.json`
   (`npm run android:assetlinks`), or the app opens with an address bar.
4. Publish it:
   ```bash
   gh release create android-v2.1.0 android/dist/wekids.apk android/dist/wekids.apk.sha256 \
     --title "WeKids for Android 2.1.0" --notes "Download page: https://wekids.wefik.world/get.html"
   ```
5. In `get.html`, point the download link at the new tag and update the version, size and
   SHA-256. Push; the site deploys from `main`.

Sign every APK with the **same key**: Android only installs an update signed like the copy that
is already there. A copy from Google Play is signed by Google's app signing key, so moving between
the Play copy and the downloaded one means uninstalling first (the progress stays in Chrome).

## Test on a device

```bash
adb install app/build/outputs/apk/debug/app-debug.apk
```

A debug build is signed with your machine's debug key, so for a full-screen test add its
fingerprint too (`keytool -list -v -keystore ~/.android/debug.keystore -alias androiddebugkey
-storepass android`) — and remove it again before release. Or, without touching the live file:
Chrome on the device → `chrome://flags` → *Enable command line on non-rooted devices*, then
`adb shell "echo '_ --disable-digital-asset-link-verification-for-url=\"https://wekids.wefik.world\"' > /data/local/tmp/chrome-command-line"`
and restart Chrome.

Check that: the splash screen shows the WeKids symbol on `#F4F7FA`; the app opens with no address
bar; the Android back gesture goes up one level and leaves the app from the home menu; long-pressing
the icon shows Play, Letters and বাংলা; the icon follows the wallpaper with themed icons on
(Android 13+); and the app opens with the network off after a first launch online.

## Google Play

- Category: Education. Target audience: ages 5 and under / 6–8 → the app is in the **Families**
  programme, so the Families policy applies (it already has no ads, no accounts, no data collection).
- Privacy policy URL: https://wekids.wefik.world/privacy.html
- Data safety: no data collected, no data shared.
- Store listing icon: `store_icon.png` (512 × 512). Screenshots: `../icons/shot2-phone-*.jpg` (phone)
  and `../icons/shot2-wide.jpg` (tablet), drawn by `npm run brand -- shots`.

## Updating the project

`twa-manifest.json` is the source of truth. After changing it (or the web manifest's icons),
regenerate with `npx @bubblewrap/cli update` in this folder. Bubblewrap rewrites the Gradle files
and icons, so re-apply anything it drops: the release `signingConfigs` block in `app/build.gradle`,
`mavenCentral()` in `build.gradle`, Java 17 in `compileOptions`, and the `<monochrome>` layer in
`app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml` (its PNGs come from `npm run brand`).
Bump `appVersionCode` for every upload to Play.
