# Changelog

All notable changes to WeKids. Versions follow [Semantic Versioning](https://semver.org/).

## 1.0.0 — 2026-12-14

The first release as **WeKids — A WEFIK Product**, at https://wekids.wefik.world. WeKids grows
out of an earlier learning board: everything a child used there is still here, and a device that
used it keeps its progress, downloads and recordings.

### Brand
- New name, logo and identity: the WeKids symbol (two magnet tiles — a blue W and an amber star),
  wordmark, favicon (SVG, PNG and ICO), PWA icons in ten sizes plus maskable and monochrome,
  Apple touch icon, Android launcher, adaptive, themed and splash icons, and a new social card.
- The brand appears in the header on the home screen, and the Grown-ups panel shows the version,
  "A WEFIK product", and links to Privacy and to Photo and sound credits.
- All page metadata, the web app manifest, the 404 page and the documentation carry the new
  identity; structured data (schema.org `SoftwareApplication`) added for search.

### Added
- **Android app** (`android/`): a Trusted Web Activity for `com.wefik.wekids`, with release
  signing from a local, uncommitted `keystore.properties`, a Digital Asset Links generator
  (`npm run android:assetlinks`) and a CI build.
- **Privacy policy** (`privacy.html`), written for a children's app and linked from the app.
- **Photo and sound credits** (`credits.html`), built from the credit files at release time.
  Most of the media is CC BY / CC BY-SA / GFDL, and the attribution now ships with the app.
- **Quiet updates**: a new release is picked up the next time the app goes out of sight, never
  mid-tap, and a board left open checks for one when it comes back into view (hourly at most).
- **Data carried across the rename**: progress, settings, grown-up recordings and the offline
  download saved under the old names move to the new ones once, on the device.
- `robots.txt`, `sitemap.xml`, `launch_handler` and new app shortcuts (Play, Letters, বাংলা).
- Security headers: a strict Content-Security-Policy, HSTS, `nosniff`, `no-referrer`,
  a Permissions-Policy that allows only the microphone, and frame blocking.
- GitHub Actions CI (`.github/workflows/ci.yml`): unit tests, type check, build, end-to-end
  tests on iPhone, iPad and Chromium, and the Android build.

### Changed
- The script is now minified by the build: 191 kB → 102 kB (62 kB → 33 kB gzipped).
- Home menu: five cards a row on wide and landscape screens, two large cards a row on a tablet
  held upright, cards that grow with the screen — no more single card stranded on its own row.
- Grown-ups panel: progress shown two to a row, so the settings below it are reachable without
  scrolling through nineteen rows.
- The end-to-end suite runs against the production build only, on ports 4180/4181 rather than
  8080/8081; tests moved to `tests/e2e/`.
- The Android project uses Maven Central (not the retired JCenter) and Java 17.

### Fixed
- On screens 640 px and wider, a late CSS rule overrode every grid: photo shelves shrank to six
  small tiles a row, and the Body screen's words ("Shoulders", "Fingers", "Elbows") overflowed
  their tiles. The rule now applies only to the letter and number grids.
- After a service-worker update the offline download sent its messages to the old, retired
  worker and never started. It now follows the worker in control.
- A browser with site storage switched off threw while reading two settings at start-up, which
  left a blank board. Settings now fall back to their defaults.
- The upgrade test depended on a git commit from the previous repository; it now seeds the old
  data itself.

### Removed
- The unused Vue + Pinia scaffolding (a hidden mount that rendered nothing, 70 kB of
  JavaScript on every visit) and its dependencies.
- The old duplicate service worker at the repo root, `?v=` cache-busting, and the macOS-only
  artwork scripts (replaced by the cross-platform `brand/render.mjs`).
- The previous owner's Cloudflare account id and domain from the hosting config.

### Before publishing
- **Media licences**: 16 vehicle photos (ambulance, bike, boat, bus, car, fire-truck,
  helicopter, motorbike, plane, rickshaw, scooter, ship, tractor, train, truck, van) have no
  credit, and 8 clothes photos (pants, shorts, cap, hat, sandal, sock, jacket, sweater) have no
  author or licence in `photos/CREDITS.md`. Find their sources and add them, or replace them.
- **Android signing**: create the upload key, add its fingerprint and Play's app signing
  fingerprint to `android/twa-manifest.json`, and run `npm run android:assetlinks` before the
  release (see `android/README.md`).
- **Privacy policy**: have it reviewed, and add a WEFIK contact address if wanted.
