# Changelog

All notable changes to WeKids. Versions follow [Semantic Versioning](https://semver.org/).

## 2.4.0 — 2026-12-15

**The Android app opens, and Pip talks like a person, only when it helps.**

### Fixed
- **The Android app closed the moment it opened** (1.0 to 2.2). After handing off to Chrome,
  androidbrowserhelper 2.8 switches its `ManageDataLauncherActivity` on or off; the app never
  declared that activity, so Android threw and the app died. It is declared now (also as the app's
  "Manage storage" page) and `enableSiteSettingsShortcut` is on, so Bubblewrap keeps it. Found and
  checked on an Android 15 emulator with Chrome. App 2.4.0, version code 4.
- **Vibration you can feel.** Pulses were 6–22 ms, below what most phone motors can turn into a
  buzz. Now one meaning each, 25–160 ms: a double pulse for a right answer, one soft bump for a
  wrong one, a flourish for a finished game, a sparkle for a sticker, the biggest for the egg, a
  short tick for a right step. Taps, paint strokes and dice rolls no longer vibrate.

### Changed
- **A natural voice.** Every line at the voice's own pitch and close to its own pace (0.9–1.0 by
  age, never below 0.8 except the 🐢 button). The cheers were said at half speed and 1.4× pitch —
  the robot sound — and are no longer spoken at all: a right answer is a chime, Pip's jump and the
  word on screen.
- **Pip talks only when it helps.** A question is read when it changes, not again each round. "Try
  again" is said once a game. The why ("5 is bigger than 3") is said after a mistake, when it
  teaches; right first time it is on screen to read. The end of a game says its title only.
- **The best voice, in a familiar accent.** Among equally good voices, the device's own English
  (en-IN on an Indian phone), then US, then UK. Android's Chrome marks none as default, so Pip used
  to speak whichever came first — Australian.
- **Sound and touch, under ⚙**, one switch each: Pip's voice (with the voice picker), sound
  effects, menu music and vibration. Effects off keeps the voice and the buzz. Voice off quiets
  recorded words too, but not the animals. The vibration note says what was measured: a phone on
  Silent, or with touch vibration off, won't vibrate.

### Removed
- The four spoken cheer clips (`yaaay`, `woohoo`, `hooray`, `yippee`) from the offline download.

## 2.3.0 — 2026-12-15

**A front door.** Someone opening wekids.wefik.in in a browser for the first time now meets WeKids
on its welcome page, rebuilt to feel like the product it introduces.

### Added
- **The welcome page first** for new visitors (`first.js`, the first script in the app's page).
  Anyone who has played, an installed app (PWA or the Android app), a shortcut, and "Play" on the
  welcome page go straight in; "Play" is remembered.
- **"Try WeKids"**: one chooser with two ways in for the device in hand — on Android, the app or the
  browser; on iPhone and iPad, Safari now and how to keep it on the Home Screen; on a computer, the
  browser and installing (where the browser offers it) or putting it on a phone; on a TV, the
  browser. "All the ways" leads to the download page.
- **The welcome page, rebuilt**: smooth scrolling with Lenis, and a scroll-driven 3D tour with GSAP
  ScrollTrigger — the phone turns to face you and comes closer, a finger taps Maths, taps the right
  answer, Pip cheers, then the Journey and the friends, a step and a caption at a time. Then the
  subjects as a bento, the numbers, grown-ups, schools, "Free", questions and a last call. It all
  reads without a script, and with reduced motion the tour is simply its five steps.
- `npm run brand -- tour URL` draws the tour's frames from the real app and prints where the taps land.

### Changed
- The grown-ups' voice list shows the five best voices (and the one chosen), not every voice the
  device has — Edge on Windows lists dozens — with the "hear it" button beside it and a one-line
  note, hidden when there are no voices to pick.
- The download page's "Open WeKids" links open the app (`?play`) rather than the front door.

## 2.2.0 — 2026-12-15

**wekids.wefik.in, and a smoother start.** WeKids lives at https://wekids.wefik.in; it opens with
its own animated preloader, and every screen eases in.

### Added
- **A preloader** drawn from the page itself, so it shows at the first paint: the W tile drops in,
  the star pops into place, the name slides in, and three dots appear only if loading takes over a
  second. It picks up exactly where an installed app's launch screen leaves off, never takes a tap,
  and fades over the finished home screen. The first opening of a visit lets the mark land
  (0.65 s); a reload fades at once; it is gone after twelve seconds whatever happens.
- **Motion**: each screen's content rises in as it opens; the Journey, eggs, friends, jigsaw, dot
  to dot and backup controls answer a press; with a mouse, cards lift under the pointer. Reduced
  motion turns it all off.
- `icons/wekids-wordmark.svg`, the name on its own, for the preloader.

### Changed
- The address is now **https://wekids.wefik.in** everywhere: canonical and sharing tags, sitemap,
  robots, the welcome, download and privacy pages, and the Android app.
- **Android app 2.2.0** (version code 3) opens wekids.wefik.in. Same signing key, so it updates
  2.1.0 in place.
- The sharing card says what WeKids is now: a learning garden for ages 3–9, at the new address.
- The Journey button's gradient is a little deeper, so its small label reads at 4.5:1.

### Fixed
- **Pip's greeting** on the home screen (and in the garden, stickers, map, friends and today's
  adventure) had become a scatter of words over the week's suns since 2.0: the bubbles game's
  bubbles shared its class name, `.bubble`. They are `.pop-bubble` now.
- On tablets held upright and phones on their side, the home header gave the greeting 75–150 px;
  the adventure and Journey buttons now have a row of their own until 980 px.
- Dot to dot: a dot at the edge of the board no longer pokes past it, and the fish's tail and the
  boat's sail no longer have two dots on top of each other.
- The grown-ups panel's link to the download page is a full-size button.
- New store screenshots (`icons/shot3-*`): the 2.0 ones showed the broken greeting.

## 2.1.0 — 2026-12-15

**Every way to get it.** WeKids can now be downloaded as an Android app straight from its own
site, as well as installed from the browser, added to an iPhone or iPad, or played in a browser.

### Added
- **get.html**, the download page: the Android app (APK), installing from Chrome, Edge or Safari
  (with a real Install button where the browser offers one), iPhone and iPad, playing in the
  browser, TVs, and a class of tablets — the best one for the visitor's device marked — with a
  side-by-side comparison and answers about safety, "unknown apps" and moving progress. Linked
  from the welcome page, the grown-ups panel and the sitemap.
- **The Android app as a download**: `npm run android:apk` builds the release APK and signs it
  with the upload key (`apksigner` asks for the password; it is never written down), and prints
  the SHA-256 shown on the download page and the fingerprint `.well-known/assetlinks.json` lists.
- `site.css`, shared by the welcome and download pages.

### Changed
- Android app 2.1.0 (version code 2): long-press shortcuts are now Today's adventure, Journey,
  Letters and বাংলা, the same as the installed web app's (Journey replaces Play in both).
- The welcome page's second button is now "Get the app".

### Fixed
- On an iPad on its side (and any screen shorter than its letters), the speak buttons sat below the
  screen and couldn't be reached: the screens' slide-in left a transform behind, which made each
  screen the box the "fixed" bar was placed in. Screens now fade in without moving.
- The welcome page scrolled sideways on 320-point phones (the footer links now wrap).
- CI's web job has 40 minutes, enough for four WebKit devices and Chromium.

## 2.0.0 — 2026-12-15

**Endless play.** WeKids now has a Journey that never runs out, animal friends to find, seven
new kinds of game, a way to move to a new device, and a page that says what it is.

### Added
- **The Journey**: worlds of levels — Sunny Meadow, Bubble Bay, Jumbo Jungle, Snowy Peaks, Sandy
  Dunes, Star Station, Dino Valley, Cloud Castle — then round again. Every level is a different
  game at the child's age, the same game each time it is opened; one to three stars by how many
  were right; the sixth level of each world is a big one and brings that world's animal friend.
  Opened from the button beside today's adventure, which says the level and the world.
- **Eggs and friends**: every star fills the egg in Pip's arms; at 25 it hatches one of twenty
  animal friends, each with a real fact. A friend book shows who has been found and how to find
  the rest. Friends also appear in the garden.
- **Seven new kinds of game**, ten new activities:
  - *bubbles* to pop — the number, the letter, or the animal from a place (maths, reading,
    science);
  - *tracing* letters and numbers with a finger, checked for how much is covered and how tidily
    (reading, and numbers in maths);
  - a *photo jigsaw* of real photographs, solved by swapping pieces (puzzles);
  - *dot to dot*, counting in ones, twos, fives or tens, or the alphabet for 7–9 (puzzles);
  - a *colouring book* of ten pictures that go on the fridge (create, no stars);
  - a *beat-your-best sprint* of quick sums, 40 or 60 seconds (maths);
  - a *mystery photo* that slowly comes into focus (science).
- **Move to a new device**: ⚙ → *Move to a new device* saves every child's progress, drawings and
  settings as one small file, and opens one on the new device (after asking first).
- **welcome.html**, a page for grown-ups and schools: what WeKids is, every subject, safety, the
  daily limit, schools, installing on each device, and questions. Linked from the grown-ups panel.
- New store screenshots (phone: home, Journey, games; wide) in the manifest and the Android app.
- Seven new stickers: first friend, ten friends, level ten, first world, tracer, sprint, jigsaw.
- `tests/e2e/play.spec.js`: 10 tests — every level playable at every age, unlocking and a world's
  friend, hatching, bubbles, tracing, the jigsaw, dot to dot, the sprint's best, the mystery photo
  and colouring, backup and restore, and the welcome page on a 320-point phone.

### Changed
- The "Today's adventure" home-screen shortcut now opens the adventure (it opened the home screen).
- Today's adventure can pick any of the new games.

### Kept on purpose
No streak that can be lost, no loot boxes, no timers that nag, no purchases, no feed that never
ends, no accounts. The daily limit and the wiggle breaks still apply on the Journey.

## 1.2.0 — 2026-12-15

**Sound, touch, and every screen.** WeKids now sounds better, can be felt, installs properly on
each kind of device, and fits every screen from a 320-point phone to a television.

### Added
- **Better voices.** Every voice on the device is scored: natural, neural and enhanced voices
  first, then the well-known clear ones, then anything on the device itself; novelty voices
  (Zarvox, Bubbles, a pipe organ) and robotic eSpeak voices are never picked. A grown-up can
  hear and choose the voice under ⚙ → *Sound and touch*. If an online voice fails offline, the
  same line is said at once by the best voice on the device.
- **Speech paced by age**: a little slower and brighter for 3–4, nearer a grown-up's talk for 7–9.
- **Haptics** on phones that have them: a double pulse for a right answer, the faintest tick for
  a wrong one, a flourish for a finished game or a sticker. Android vibrates; iPhone (iOS 18+)
  gets the system's own tick. A grown-up can turn it off; mute leaves it on.
- **Pip in every game**, beside the progress dots: jumps for a right answer, an "oops" face (never
  a sad one) and a kind word for a wrong one, and a 🔥 flame for three, five and eight in a row.
- **Soft music on the menus**, off unless a grown-up turns it on: a slow original tune on the
  pentatonic scale, never inside a game or a story, never under a voice.
- **iPhone and iPad launch screens**: 30 images, one per screen size (both ways round on iPad),
  drawn by `npm run brand -- splash`, which also writes their tags into `index.html`.
- **Install help for this browser** in the grown-ups panel: the Share sheet on iPhone and iPad,
  *Add to Dock* in Safari on a Mac, the menu in Firefox and other Android browsers, the address
  bar in Chrome and Edge, or "installed" when it is.
- **TV remotes and keyboards**: on screens with nothing to step through, the arrow keys move a
  large focus ring to the nearest button that way and OK presses it; Back, Backspace and Escape
  go up a level.
- **The screen stays awake** through a story, breathing, a song or a wiggle.
- `tests/e2e/polish.spec.js`: 13 tests — voice choice, pacing and the offline retry, no fetches
  for lines that have no recording, haptics, Pip's reactions, the streak flame, the remote
  control, install help, every launch image, and every screen at 320×568, 844×390 and 1920×1080.

### Changed
- Layout, checked on every screen, game and panel at 18 sizes from 320×568 to 3840×2160:
  - the home screen no longer scrolls sideways on phones under 375 points (the week now has its
    own row);
  - the back button is never squeezed below 44 points; the score drops its word under 360;
  - every answer is on screen without scrolling on small phones, phones on their side and
    tablets in landscape — where there is width to spare, the question and its picture sit left
    and the answers right;
  - worded answers sit two by two; the body-part words and the panel's links are full-size
    targets;
  - big monitors and televisions get wider rooms and bigger cards; 4K screens at one pixel per
    point are drawn half a size up.
- A wrong answer sounds like a curious "boop?", not a low thud.
- Effects play at a little over half volume while a voice is talking.
- A spoken line with no recording is no longer requested from the server on a device with no voice.
- The Android app's built-in manifest carries the new description and the adventure shortcut.
- The CSS budget in the iPhone speed test is 96 KB (81 KB, 17 KB gzipped).

## 1.1.0 — 2026-12-15

**The learning garden.** WeKids grows from a first-words board for ages 3–6 into a learning
garden for ages 3–9. Everything from 1.0 is still here, unchanged, under *First words*.

### Added
- **Pip**, the star from the WeKids logo with a face: greets the child, shares fun facts when
  tapped, cheers at the end of a game, and goes to sleep when the day's time is up. Drawn in SVG,
  five moods, no new files.
- **Today's adventure**: three stops on a path — a warm-up picked from what needs practice,
  something new, and a quest to do off the screen with a grown-up — then a prize and five bonus
  stars. A sun lands on the week for every day played; a missed day takes nothing away.
- **Eight subjects** with **41 activities** of eleven kinds at three ages (3–4, 5–6, 7–9):
  Maths (counting, more or fewer, adding, taking away, missing numbers, number line, telling the
  time, times tables, fractions); Reading (first sounds, rhymes, ABC order, spelling, read and
  find, missing letter); Science (weather, animal homes, float or sink, alive or not, everyday and
  sometimes food, fact finder); Puzzles (patterns, odd one out, pairs, what comes first);
  Stories (seven animated explanations, each ending with a question); Create (drawing with a
  rainbow brush and stickers, story dice, big ideas); Music (xylophone, four songs to learn,
  Copy Pip); Calm & move (breathing, a feelings check-in, wiggles).
- **Adaptive difficulty**: every game steps up after a set that was 85 % right first time and
  down after one under 50 %.
- **My garden**: seven beds, one per early-years area of learning, that grow from seed to full
  bloom with what the child does — and never wilt.
- **Sticker book**: 27 stickers, each saying what it was for or how to earn it.
- **Quests**: 33 real-world things to do with a grown-up.
- **Grown-ups**: the week (days and minutes), the garden, "doing well" and "ready to practise",
  the child's age, a daily play-time limit (Pip finishes the game in hand, then sleeps; a held
  press gives ten more minutes), wiggle breaks every 15 minutes, and a printable progress report
  in the EYFS areas of learning.
- **Children**: several children on one device, for siblings or a classroom tablet. Each has
  their own stars, garden, stickers, adventure, age and play-time limit; with more than one,
  WeKids opens on "Who is playing?" (big cards with an animal on), Pip greets the child by name,
  and the week and the printed report say whose they are. Added, renamed and deleted under ⚙. The
  first child keeps the original storage keys, so an existing board loses nothing.
- First-run picker asks the child's age alongside the languages, already answered.
- New sounds, all synthesised: sticker sparkle, garden growth, xylophone bells, flips, sleepy
  tune. Screens and cards now arrive with a short, calm animation; everything respects
  reduced motion.
- A *Today's adventure* app shortcut.
- `tests/e2e/learn.spec.js`: 12 end-to-end tests for the learning garden, and
  `tests/e2e/profiles.spec.js`: 5 for children; the iOS layout sweep
  now covers every new screen and a running game of each kind.

### Changed
- Home: Pip and the adventure at the top, then *Learn & play*, *First words* and *My things* —
  first words first for the youngest, subjects first for older children.
- Stars also mark the day as played and can earn stickers; the original Play games water the
  garden too.
- Reset also clears the garden, stickers and play time, keeping the age, the limit and drawings.
- Privacy policy covers the new on-device data (age range, play time, game results, drawings,
  children's names).
- Descriptions and structured data now say ages 3–9.

### Fixed
- README: leftover merge-conflict markers from the 1.0.0 release.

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
