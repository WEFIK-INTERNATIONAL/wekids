/* welcome.html. Every "Try WeKids" opens a chooser with the two best
   ways in for this device. Where motion is welcome and the libraries
   arrived, Lenis smooths the scroll and a GSAP ScrollTrigger timeline
   plays the tour: the phone turns to face you, comes closer, and the
   app is used — a tap on Maths, a tap on the right answer, the cheer,
   the Journey, the friends. The page reads in full without any of it. */
(() => {
  const ua = navigator.userAgent;
  const device = /SMART-TV|SmartTV|Tizen|Web0S|webOS|BRAVIA|CrKey|GoogleTV|Android TV|AFT[A-Z]/i.test(ua) ? 'tv'
    : /Android/.test(ua) ? 'android'
      : /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'apple' : 'computer';

  /* ---------- The chooser ---------- */
  const chooser = document.getElementById('chooser');
  const group = chooser.querySelector(`[data-for="${device}"]`);
  group.hidden = false;
  chooser.querySelector('#chooserTitle').removeAttribute('id');
  group.querySelector('h2').id = 'chooserTitle';
  let lenis = null;
  document.querySelectorAll('[data-try]').forEach((b) => b.addEventListener('click', (e) => {
    if (typeof chooser.showModal !== 'function') return; // an old browser follows the link to get.html
    e.preventDefault();
    chooser.showModal();
    if (lenis) lenis.stop();
  }));
  chooser.addEventListener('close', () => { if (lenis) lenis.start(); });
  chooser.querySelector('[data-close]').addEventListener('click', () => chooser.close());
  chooser.addEventListener('click', (e) => { if (e.target === chooser) chooser.close(); });

  /* On a computer, installing is the second way in where the browser
     offers it (Chrome, Edge); elsewhere it is putting it on a phone. */
  let offer = null;
  const install = chooser.querySelector('[data-install]');
  const phone = chooser.querySelector('[data-phone]');
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    offer = e;
    install.hidden = false;
    phone.hidden = true;
  });
  install.addEventListener('click', async () => {
    if (!offer) return;
    offer.prompt();
    const { outcome } = await offer.userChoice;
    offer = null; // a prompt can only be used once
    install.hidden = true;
    phone.hidden = false;
    if (outcome === 'accepted') chooser.close();
  });

  /* ---------- Motion ---------- */
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const { gsap, ScrollTrigger, Lenis } = window;
  if (!gsap || !ScrollTrigger || !Lenis) return;
  const root = document.documentElement;
  try {
    gsap.registerPlugin(ScrollTrigger);
    root.classList.add('has-motion');

    lenis = new Lenis({ lerp: 0.1, anchors: { offset: -72 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);

    /* The hero's phone straightens up as you scroll past it. */
    gsap.fromTo('.hero-device .device', { rotateY: -20, rotateX: 8, rotateZ: 2, scale: 1 }, {
      rotateY: 0, rotateX: 0, rotateZ: 0, scale: 0.9, ease: 'none',
      scrollTrigger: { trigger: '.w-hero', start: 'top top', end: 'bottom top', scrub: true },
    });

    /* The tour, pinned for four screens of scrolling. */
    const caps = gsap.utils.toArray('.cap');
    const bars = gsap.utils.toArray('.tour-progress b');
    const frames = gsap.utils.toArray('.tour-device .screen img');
    const phoneEl = document.querySelector('.tour-device .device');
    const finger = document.querySelector('.finger');
    /* Where Maths and the right answer sit on the screen, in percent;
       `npm run brand -- tour` prints them when it draws the frames. */
    const TAPS = [[26, 54.9], [26.2, 46.5]];

    gsap.set(caps, { autoAlpha: 0, y: 24 });
    gsap.set(frames.slice(1), { autoAlpha: 0 });
    gsap.set(phoneEl, { rotateX: 34, rotateY: -32, rotateZ: 9, scale: 0.6, yPercent: 10 });

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: { trigger: '.tour', start: 'top top', end: () => `+=${innerHeight * 4}`, pin: true, scrub: 0.7, invalidateOnRefresh: true },
    });
    const step = (i, at) => {
      tl.to(caps[i], { autoAlpha: 1, y: 0, duration: 0.45 }, at);
      if (i) tl.to(caps[i - 1], { autoAlpha: 0, y: -24, duration: 0.3 }, at - 0.1);
      tl.to(bars[i], { scaleX: 1, duration: 0.7, ease: 'none' }, at);
    };
    const tap = ([x, y], at) => {
      tl.to(finger, { left: `${x}%`, top: `${y}%`, autoAlpha: 1, scale: 1, duration: 0.6 }, at)
        .call(() => { finger.classList.remove('is-tap'); void finger.offsetWidth; finger.classList.add('is-tap'); }, null, at + 0.62)
        .to(finger, { scale: 0.8, duration: 0.12 }, at + 0.62)
        .to(finger, { scale: 1, duration: 0.12 }, at + 0.76);
    };
    const show = (i, at) => tl.to(frames[i], { autoAlpha: 1, duration: 0.3, ease: 'none' }, at);

    tl.to(phoneEl, { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, yPercent: 0, duration: 1.6 }, 0);
    step(0, 0.8);
    tap(TAPS[0], 1.8);
    show(1, 2.75);
    step(1, 2.75);
    tap(TAPS[1], 3.4);
    show(2, 4.3);
    step(2, 4.3);
    tl.to(finger, { autoAlpha: 0, duration: 0.3 }, 4.6);
    tl.to(phoneEl, { rotateY: 10, duration: 0.7 }, 5.3).to(phoneEl, { rotateY: 0, duration: 0.7 }, 6.0);
    show(3, 5.6);
    step(3, 5.6);
    show(4, 7.0);
    step(4, 7.0);
    tl.to(phoneEl, { rotateY: -10, rotateX: 4, scale: 0.95, duration: 1 }, 8.0);
    tl.to({}, { duration: 0.5 }, 9.0); // a moment to read the last step

    /* Everything below the tour rises in as it arrives. */
    ScrollTrigger.batch('.reveal', {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.06, overwrite: true }),
    });
  } catch (err) {
    /* Whatever went wrong, the page must read: no hidden steps or cards. */
    root.classList.remove('has-motion');
    if (lenis) lenis.destroy();
    lenis = null;
    console.error(err);
  }
})();
