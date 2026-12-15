<p align="center">
  <img src="brand/wekids-logo.svg" alt="WeKids — A WEFIK Product" width="420">
</p>

# WeKids

**A learning garden for children aged 3–9: first words in five languages, and maths, reading,
science, puzzles, stories, art and music.**
WeKids is a calm, tap-to-hear learning board — real photographs, real voices, no ads, no
accounts — built for a child with a grown-up nearby. It installs as an app on phones, tablets
and computers, works without a signal, and ships to Android as a Trusted Web Activity.

WeKids is a WEFIK product. Live at **https://wekids.wefik.in**.

## What makes it different

Most learning apps are built to be opened as often and for as long as possible. WeKids is built to
be **finished**. Each day brings a short adventure of three stops — a warm-up game chosen from
whatever needs practice, something new, and a **quest that sends the child off the screen** with a
grown-up ("Count the shoes by the door", "Find something that floats in the bath"). Then Pip, the
WeKids star, says see you tomorrow. What the child learns grows a **garden that never wilts**: seven
beds, one for each area of the early-years framework, that only ever grow. A grown-up can set a
daily limit, and when it is up Pip finishes the game in hand and goes to sleep.

## What's in it

### Learn & play (ages 3–4, 5–6 and 7–9, picked by a grown-up)

| | |
|---|---|
| **Pip and today's adventure** | Pip greets the child on the home screen and shares a fun fact when tapped. The adventure is three stops on a path, a sun lands on the week when they play, and a prize at the end. Missing a day loses nothing. |
| **The Journey** | Worlds of levels that never run out — Sunny Meadow, Bubble Bay, Jumbo Jungle, Star Station, Dino Valley and more. Every level is a different game at the child's age, worth one to three stars; the last level of each world brings its animal friend. |
| **Eggs and friends** | Every star fills the egg in Pip's arms; a full egg hatches one of twenty animal friends, each with a real fact, kept in a friend book. |
| **Maths** | Counting, more or fewer, adding and taking away with pictures, missing numbers, a number line, telling the time, times tables, fractions, number bubbles, tracing numbers and a beat-your-best sprint. |
| **Reading** | First sounds, rhymes, ABC order, spelling with letter tiles, reading a word to find its picture, the missing letter, letter bubbles and tracing letters with a finger. |
| **Science** | Weather, animal homes, float or sink, alive or not, everyday and sometimes food, a fact finder about animals, space and the body, "who lives here?" bubbles and a mystery photo that comes into focus. |
| **Puzzles** | Patterns, odd one out, pairs (pictures, letters, words or times tables), "what comes first?", photo jigsaws and dot to dot. |
| **Stories** | Seven short animated explanations — how a seed grows, egg to chicken, washing hands, being a good friend, day and night, where rain comes from, the Sun and the planets — each ending with one question. |
| **Create** | A drawing board with a rainbow brush and stickers that puts pictures "on the fridge", a colouring book, story dice, and big-idea questions for brainstorming out loud. |
| **Music** | A xylophone, four old songs to learn bar by bar, and "Copy Pip", a listening and memory game. |
| **Calm & move** | Breathing with Pip ("smell the flower, blow out the candle"), a feelings check-in that answers kindly, and wiggles. |
| **My garden · Stickers · Quests** | The garden's seven beds, a sticker book that says how to earn each one, and quests to do together. |
| **Children** | Several children on one device — siblings, or a classroom's tablet. Each has their own stars, garden, stickers, age and play time; with more than one, WeKids opens on "Who is playing?" and Pip greets the child by name. Added, named and deleted under ⚙. |
| **Move to a new device** | ⚙ saves everything — every child, drawing and setting — as one small file, and opens it on the new device. |

A page for grown-ups and schools, ready to share or advertise, is at
[`welcome.html`](https://wekids.wefik.in/welcome.html).

Every game gets a little harder after a set that was nearly all right first time, and a little
easier after one that wasn't. Pip watches every answer — a jump for a right one, an "oops" face
and a kind word for a wrong one, a flame for three in a row — and on phones that can, each answer
has its own gentle vibration.

### Sound, touch and screens

The device's most natural voice is chosen automatically (a grown-up can pick another and hear it
under ⚙), speech is paced for the child's age, and sound effects step back while a voice is
talking. Optional soft music plays on the menus only. Every screen is checked from a 320-point
phone to a 4K television, upright and on its side; TV remotes and keyboards can drive the whole
app, and iPhones and iPads get proper launch screens. A wrong answer costs nothing; twice wrong and Pip helps; and the
answer glows before a child can get upset.

### First words (the fridge door)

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
| **Grown-ups** (hold ⚙) | The week (days played, minutes each day), the garden, what the child is doing well and is ready to practise, the child's age, a daily play-time limit, wiggle breaks, a **printable progress report** in the words of the early-years framework, plus languages, the offline download, install, an optional "record your own voice" for any tile, reset, version, privacy and credits. |

Why each of these works the way it does is written down in [docs/DESIGN.md](docs/DESIGN.md).

## Privacy

No accounts, no analytics, no advertising, no cookies, nothing loaded from another company's
servers, no notifications. Progress, settings, play time, drawings, downloads and optional
grown-up recordings stay in the browser's storage on the device. The full policy ships with the app at [`privacy.html`](privacy.html).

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
| `app.js` | The board: content, the language table, speech and recordings, the games, navigation, offline download — and, in its second half, the learning garden: Pip, the subjects and their games, stories, drawing, music, the adventure, stickers, the time limit and the grown-up's report. Plain JavaScript, no dependencies. |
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

- **Saved data is an API.** Progress lives in `localStorage` under `wekids-v1`, the learning
  garden (age, play time, game results, stickers, the day's adventure) under `wekids-journey`,
  drawings under `wekids-drawings` — those three are the first child's; every other child's carry
  a suffix (`wekids-v1:p2`), and the list of children is `wekids-profiles` — recordings in the
  IndexedDB database `wekids-voice`,
  downloads in the `wekids-media` cache. Tile ids (`LA`, `BL3`,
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
names — including opening offline afterwards. `tests/e2e/learn.spec.js` covers the learning
garden: the subjects follow the age, a game plays through and is remembered, spelling, pairs, a
story, the day's adventure, the garden and stickers, the daily limit (and that it waits for the
game in hand), the printed report and reset. `tests/e2e/profiles.spec.js` covers children: the
first keeps the original keys, a second starts fresh, the start-up picker, deleting one child's
data only, and names that are only ever text. `tests/e2e/polish.spec.js` covers voices (choice,
pacing, the offline retry), haptics, Pip's reactions, the remote control, install help, the iOS
launch images, and every screen at a small phone, a phone on its side and a television.
`tests/e2e/play.spec.js` covers the Journey (every level playable at every age, unlocking, a
world's friend), hatching, each new game finishing, backup and restore, and the welcome page.

WebKit on Linux needs system libraries once: `sudo npx playwright install-deps webkit`. WebKit is
not iOS: before a release, check on a real iPhone and iPad that sound plays on the first tap after
a cold start, that a Bangla letter's word plays after the letter, that Add to Home Screen opens in
flight mode after the download, and that nothing sits under the Dynamic Island in landscape.

If content changes on purpose, refresh the snapshot with
`UPDATE_SNAPSHOT=1 npx playwright test -g snapshot`.

## Installable app (PWA)

- **Manifest** — name, icons in every size Chrome, Edge, Android and desktop installers pick from
  (plus maskable and monochrome), screenshots for the install sheet, shortcuts (Today's adventure, Journey,
  Letters, বাংলা) and `launch_handler`, so opening WeKids again focuses the window that is already open.
- **Service worker** (`app/src/sw.ts`) — precaches the page, script, styles, fonts, icons and the
  two grown-up pages, so the app opens with no signal. Photographs and recordings are cached as they
  are used, and **Grown-ups → Download the photos and sounds** fetches the rest on purpose, with a
  progress bar, for the languages that are switched on.
- **Updates** — a new release installs in the background and takes over at once. The open page
  reloads itself the next time it goes out of sight, never in the middle of a child's tap. A page
  left open for hours checks for a new release when it comes back into view, at most once an hour.
- **Install** — Chrome, Edge and Android offer it themselves; Grown-ups → Add to home screen
  triggers the same prompt. On iPhone and iPad it is Share → Add to Home Screen.
  [`get.html`](https://wekids.wefik.in/get.html) lists every way — the Android app, installing
  from the browser, iPhone and iPad, the browser, TVs — and marks the one for the visitor's device.

## Android app

`android/` is a Trusted Web Activity generated with Bubblewrap: the Android app is the website,
full screen, verified by Digital Asset Links. Package `com.wefik.wekids`. It is a direct download
from `get.html` (a GitHub release) and can go on Google Play. Building, signing, the asset-links
file, publishing a download and the Play Store steps are in [android/README.md](android/README.md).

```bash
npm run android:build    # debug APK and release bundle (needs the Android SDK and JDK 17+)
npm run android:apk      # the signed release APK for the download page
```

## Deploying

**The front door.** Someone opening the site in a browser for the first time is sent to
`welcome.html` by `first.js`, the first script in the page; anyone who has played, an installed app
(PWA or the Android app), a shortcut (`?screen=`) and "Play" on the welcome page (`?play`, which is
remembered) go straight to the app at `/`.

Every push to `main` deploys: Vercel's Git integration builds the site with `vercel.json`
(`npm --prefix app ci`, `npm --prefix app run build`, serving `dist/` with the same headers as
`_headers`). The live address is **https://wekids.wefik.in**, the custom domain on that Vercel
project.

Cloudflare Workers static assets is set up as well (`wrangler.jsonc`), for a move there; Wrangler
runs the build itself before uploading.

```bash
npx wrangler login
WRANGLER_LOG=debug npx wrangler deploy --dry-run 2>&1 | grep -i "ignoring asset"   # expect nothing from .well-known
npx wrangler deploy
```

- The `wefik.in` zone must be on the Cloudflare account; the custom-domain route creates the
  DNS record and certificate.
- `_headers` sets the Content-Security-Policy (the page loads nothing from any other origin), HSTS,
  `nosniff`, a no-referrer policy, a camera/location-free Permissions-Policy, and the caching rules:
  hashed assets, photos, sounds and icons for a year; the page, `sw.js` and the manifest never
  pinned.
- The domain is written in `index.html` (canonical and `og:` tags), `robots.txt`, `sitemap.xml`,
  `privacy.html`, `welcome.html`, `get.html`, `wrangler.jsonc`, `android/twa-manifest.json` and
  `android/app/build.gradle`. Moving it means changing all of them, redrawing `og.png`
  (`brand/og.html` has the address on it), and a new signed Android APK (the address is built in).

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
Open Font License. The welcome page scrolls with [Lenis](https://github.com/darkroomengineering/lenis)
(MIT) and [GSAP](https://gsap.com) with ScrollTrigger (GSAP's no-charge Standard License), served
from the site itself under `vendor/`.

WeKids' own code, design and brand are © WEFIK. All rights reserved.
