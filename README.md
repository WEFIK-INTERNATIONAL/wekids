<<<<<<< HEAD
# wekids
=======
<p align="center">
  <img src="brand/wekids-logo.svg" alt="WeKids — A WEFIK Product" width="420">
</p>

# WeKids

**Letters, numbers and first words for children aged 3–6, in five languages.**
WeKids is a calm, tap-to-hear learning board — real photographs, real voices, no ads, no
accounts — built for a child with a grown-up nearby. It installs as an app on phones, tablets
and computers, works without a signal, and ships to Android as a Trusted Web Activity.

WeKids is a WEFIK product. Live at **https://wekids.wefik.world**.

## What's in it

| | |
|---|---|
| **Letters** | English, বাংলা, Español, Français and العربية, one alphabet at a time, each letter with a word and a picture. English has a letter-sounds mode ("buh, buh, ball"). |
| **Numbers** | 1 to 20 in every language, with that many pictures counted out beside the numeral. |
| **Pictures** | 160+ real photographs on nine shelves: fruits, vegetables, clothes, vehicles, animals, birds, flowers, things at home and jobs. Animals and birds play real recordings of their sounds. |
| **Colors, Shapes** | Tap a colour and the whole board turns that colour; tap a shape and it draws itself, corner by corner. |
| **Body** | A drawn child to tap — nose, elbows, toes — in any of the languages. |
| **Actions, Feelings, Opposites, Where?** | First verbs, feelings, eight pairs of opposites and six places a ball can be. |
| **Play** | "Find the lion": ten rounds, four big choices, no way to lose. Plus a listening game for animal sounds. |
| **🐢 Say it slowly · 🎤 Say it with me** | Clap a word out in beats, then hear it slowly; record yourself and hear it next to the model. Nothing is scored, nothing is uploaded. |
| **Grown-ups** (hold ⚙) | Progress, languages, the offline download, install, an optional "record your own voice" for any tile, reset, version, privacy and credits. |

Why each of these works the way it does is written down in [docs/DESIGN.md](docs/DESIGN.md).

## Privacy

No accounts, no analytics, no advertising, no cookies, nothing loaded from another company's
servers. Progress, settings, downloads and optional grown-up recordings stay in the browser's
storage on the device. The full policy ships with the app at [`privacy.html`](privacy.html).

## Quick start

Node 20.19 or newer.

```bash
npm run setup        # installs both packages and the Playwright browsers
npm run dev          # http://localhost:5173 with live reload
npm run build        # type check, then the production build in dist/
npm run preview      # serves dist/ on http://localhost:4181, service worker included
```

`index.html` also opens straight off the disk with no build at all — handy for a quick look,
but without the service worker, the self-hosted fonts or the microphone (those need http).

## How it is built

WeKids is deliberately small: one page, one stylesheet, one script, no framework.

| Path | What it is |
|---|---|
| `index.html` | The page: every screen, the grown-ups panel, metadata. |
| `styles.css` | The whole look — the door, the magnet tiles, every screen, every breakpoint. |
| `app.js` | The board: content, the language table, speech and recordings, the games, navigation, offline download. Plain JavaScript, no dependencies. |
| `app/` | Build tooling only. `vite.config.ts` turns the page into `dist/`: self-hosted fonts, a minified and content-hashed script and stylesheet, the version stamped into the panel, and `credits.html` generated from the credit files. `src/sw.ts` is the service worker. |
| `photos/`, `sounds/` | The photographs and recordings, with their credits (`CREDITS.md`, `credits.json`). |
| `icons/`, `favicon.ico`, `apple-touch-icon.png`, `og.png` | Generated from `brand/` — do not edit by hand. |
| `brand/` | The logo sources (SVG) and `render.mjs`, which draws every PNG. Not deployed. |
| `privacy.html`, `doc.css`, `404.html`, `robots.txt`, `sitemap.xml` | Static pages and files served as they are. |
| `.well-known/assetlinks.json` | Digital Asset Links for the Android app. Generated — see [android/README.md](android/README.md). |
| `manifest.webmanifest`, `_headers`, `wrangler.jsonc` | Install metadata, HTTP headers (security and caching), hosting config. |
| `android/` | The Android app (Trusted Web Activity). |
| `tests/e2e/` | Playwright end-to-end tests against the production build. |
| `docs/DESIGN.md` | Design notes: why the board behaves the way it does. |

A few rules the code depends on:

- **Saved data is an API.** Progress lives in `localStorage` under `wekids-v1`, recordings in the
  IndexedDB database `wekids-voice`, downloads in the `wekids-media` cache. Tile ids (`LA`, `BL3`,
  `F0`, …) are what progress remembers — renaming one silently forgets every child's tick on it.
  Data saved under the board's names from before WeKids is moved across once, automatically.
- **The tests read `app.js`'s top-level names** (`state`, `byId`, `mediaUrls`, …). The build
  minifies the script but deliberately keeps those names.
- **A missing file is a 404, never the app page**, on every host and in the service worker — or a
  missing sound gets cached as a web page forever.

## Testing

```bash
npm test                 # unit tests, then the end-to-end suite
npm run test:unit        # Vitest: the media cache rule and the credits page builder
npm run test:chromium    # end-to-end on desktop Chrome only (fastest)
npm run test:ios         # iPhone 15 Pro Max and iPad Air (WebKit), portrait and landscape
npm run typecheck
```

The end-to-end suite builds the app and runs it on `vite preview`. It covers navigation, every
module, the games, content snapshots (`tests/e2e/fixtures/items.json`), tap-target sizes, layouts
on every screen without sideways scrolling, the install metadata, the offline download, a missing
file never being cached as a page, and the upgrade path from the pre-WeKids storage and cache
names — including opening offline afterwards.

WebKit on Linux needs system libraries once: `sudo npx playwright install-deps webkit`. WebKit is
not iOS: before a release, check on a real iPhone and iPad that sound plays on the first tap after
a cold start, that a Bangla letter's word plays after the letter, that Add to Home Screen opens in
flight mode after the download, and that nothing sits under the Dynamic Island in landscape.

If content changes on purpose, refresh the snapshot with
`UPDATE_SNAPSHOT=1 npx playwright test -g snapshot`.

## Installable app (PWA)

- **Manifest** — name, icons in every size Chrome, Edge, Android and desktop installers pick from
  (plus maskable and monochrome), screenshots for the install sheet, shortcuts (Play, Letters,
  বাংলা) and `launch_handler`, so opening WeKids again focuses the window that is already open.
- **Service worker** (`app/src/sw.ts`) — precaches the page, script, styles, fonts, icons and the
  two grown-up pages, so the app opens with no signal. Photographs and recordings are cached as they
  are used, and **Grown-ups → Download the photos and sounds** fetches the rest on purpose, with a
  progress bar, for the languages that are switched on.
- **Updates** — a new release installs in the background and takes over at once. The open page
  reloads itself the next time it goes out of sight, never in the middle of a child's tap. A page
  left open for hours checks for a new release when it comes back into view, at most once an hour.
- **Install** — Chrome, Edge and Android offer it themselves; Grown-ups → Add to home screen
  triggers the same prompt. On iPhone and iPad it is Share → Add to Home Screen.

## Android app

`android/` is a Trusted Web Activity generated with Bubblewrap: the Play Store app is the website,
full screen, verified by Digital Asset Links. Package `com.wefik.wekids`. Building, signing, the
asset-links file and the Play Store steps are in [android/README.md](android/README.md).

```bash
npm run android:build    # debug APK and release bundle (needs the Android SDK and JDK 17+)
```

## Deploying

The site is the static `dist/` folder on Cloudflare Workers static assets, at
`wekids.wefik.world` (`wrangler.jsonc`). Wrangler runs the build itself before uploading.

```bash
npx wrangler login
WRANGLER_LOG=debug npx wrangler deploy --dry-run 2>&1 | grep -i "ignoring asset"   # expect nothing from .well-known
npx wrangler deploy
```

- The `wefik.world` zone must be on the Cloudflare account; the custom-domain route creates the
  DNS record and certificate.
- `_headers` sets the Content-Security-Policy (the page loads nothing from any other origin), HSTS,
  `nosniff`, a no-referrer policy, a camera/location-free Permissions-Policy, and the caching rules:
  hashed assets, photos, sounds and icons for a year; the page, `sw.js` and the manifest never
  pinned.
- The domain is written in `index.html` (canonical and `og:` tags), `robots.txt`, `sitemap.xml`,
  `privacy.html`, `wrangler.jsonc` and `android/twa-manifest.json`. Moving it means changing all of
  them and redrawing `og.png` (`brand/og.html` has the address on it).

Any other static host works too, as long as it serves `dist/` with real 404s for missing files,
applies the headers in `_headers`, and serves `/.well-known/assetlinks.json` as `application/json`.

## Releasing

1. Bump `version` in `package.json` (the build stamps it into the app and the credits page).
2. For the Android app, bump `appVersionCode` and `appVersionName` in `android/twa-manifest.json`
   and `versionCode`/`versionName` in `android/app/build.gradle`.
3. Add an entry to [CHANGELOG.md](CHANGELOG.md).
4. `npm test` and `npm run android:build`.
5. Deploy the web app first, then upload the Android bundle — the app opens whatever the site
   serves.

Redrawing artwork: edit the SVGs in `brand/`, run `npm run brand` (and
`npm run brand -- shots http://localhost:4181` with `npm run preview` running, for the install-sheet
screenshots), then rebuild the Android icons with `npx @bubblewrap/cli update` in `android/`. New
icon files must get new names: `/icons/*` is cached for a year.

## Brand

The symbol is two magnet tiles leaning on each other — a big blue one carrying a hand-drawn **W**
(the grown-up: *We*) and a small amber one carrying a star (the child, and the stars they earn).
Sources in [`brand/`](brand/): `wekids-mark.svg` (symbol), `wekids-logo.svg` and
`wekids-logo-dark.svg` (lockup with "A WEFIK PRODUCT"), `wekids-favicon.svg` (the W tile alone, for
16–64 px) and `wekids-monochrome.svg`. The wordmark is Baloo 2 ExtraBold, outlined. Colours: blue
`#2E6BD4`, amber `#F2A122`, ink `#21252C`, door `#F4F7FA`.

## Credits and licences

The photographs and recordings come from Wikimedia Commons, Lingua Libre and Openverse under
CC BY, CC BY-SA, GFDL, CC0 and public domain, and the English/Spanish/French spoken-name fallbacks
were made with Piper (MIT). Attribution is in [photos/CREDITS.md](photos/CREDITS.md) and
[sounds/CREDITS.md](sounds/CREDITS.md), and ships inside the app as `credits.html`, linked from the
Grown-ups panel. The typefaces (Baloo 2, Baloo Da 2, Baloo Bhaijaan 2, Andika) are under the SIL
Open Font License.

WeKids' own code, design and brand are © WEFIK. All rights reserved.
>>>>>>> 2372332 (feat: release WeKids 1.0.0, a WEFIK product)
