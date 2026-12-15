import { defineConfig, devices } from '@playwright/test';

/* The end-to-end suite runs against the production build: app/ builds
   dist/, `vite preview` serves it on port 4181 (not 8080/8081, where
   Jenkins, Tomcat and half the dev servers on a machine already live),
   and every test talks to it the way a browser would.

   The reference devices are an iPhone 15 Pro Max and an iPad Air, both
   on Safari. Playwright WebKit is the closest stand-in that runs in CI.
   It is the same engine, but it is not iOS: no autoplay policy, no
   home-screen install, no storage eviction, no notch. tests/e2e/ios.spec.js
   checks what WebKit can show and says what it cannot. On Linux, WebKit
   needs system libraries: `sudo npx playwright install-deps webkit`.

   Playwright has no "iPad Air" descriptor. This is the 11 inch iPad Air
   (M2 and later): 820 x 1180 points, 2x. The viewport leaves room for
   Safari's toolbar, as Playwright's own iPad descriptors do. */
const ipadAir = {
  userAgent: 'Mozilla/5.0 (iPad; CPU OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
  screen: { width: 820, height: 1180 },
  viewport: { width: 820, height: 1106 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
  defaultBrowserType: 'webkit',
};
const ipadAirLandscape = {
  ...ipadAir,
  screen: { width: 1180, height: 820 },
  viewport: { width: 1180, height: 746 },
};

const url = 'http://localhost:4181';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: process.env.CI ? 'line' : 'html',
  use: {
    baseURL: url,
    /* Every test is someone who has met WeKids already; the welcome page's
       own tests start from an empty browser. */
    storageState: { cookies: [], origins: [{ origin: url, localStorage: [{ name: 'wekids-welcomed', value: '1' }] }] },
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  /* Pick one with --project, e.g. --project=wekids-iphone-15-pro-max.
     The four WebKit projects are the reference. Desktop Chrome is the
     quick check, and the one for tests that need a keyboard. */
  projects: [
    { name: 'wekids-iphone-15-pro-max', use: { ...devices['iPhone 15 Pro Max'] } },
    { name: 'wekids-iphone-15-pro-max-landscape', use: { ...devices['iPhone 15 Pro Max landscape'] } },
    { name: 'wekids-ipad-air', use: { ...ipadAir } },
    { name: 'wekids-ipad-air-landscape', use: { ...ipadAirLandscape } },
    { name: 'wekids-chromium', use: { ...devices['Desktop Chrome'], launchOptions: { args: ['--mute-audio'] } } },
  ],
  webServer: {
    command: 'npm --prefix app run build && npm --prefix app run preview',
    url,
    reuseExistingServer: !process.env.CI,
    timeout: 240000,
  },
});
