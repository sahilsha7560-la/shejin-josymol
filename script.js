/* ============================================================
   SHEJIN & JOSYMOL — WEDDING INVITATION
   ============================================================ */

/* ---------- CONFIGURATION (edit here) ---------- */
const CONFIG = {
  // Countdown target: 26 January 2027, 11:30 AM India time (Asia/Kolkata, UTC+05:30)
  weddingDate: '2027-01-26T11:30:00+05:30',

  // "View Location" buttons. These are Google Maps searches by venue name;
  // paste the exact Google Maps share link for each venue when you have it.
  // Leave as '' to hide a button.
  betrothalMapUrl: 'https://www.google.com/maps/search/?api=1&query=St.+James+Church%2C+Karikkattoor%2C+Kottayam',
  ceremonyMapUrl: 'https://www.google.com/maps/search/?api=1&query=Infant+Jesus+Parish+Church%2C+Thalore%2C+Thrissur',
  receptionMapUrl: 'https://www.google.com/maps/search/?api=1&query=TSC+Hall%2C+Thalore%2C+Thrissur',

  // How many gallery photos to show (1 to 3). Set to 3 once real photos are in assets/gallery/.
  galleryCount: 1
};

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- OPEN INVITATION -> OPENING VIDEO -> HERO (final frame) ---------- */
  const openSection   = document.getElementById('open');
  const openBtn       = document.getElementById('openBtn');
  const openingVideo  = document.getElementById('openingVideo');
  const heroSection   = document.getElementById('hero');
  const heroPoster    = document.getElementById('heroPoster');

  let opened = false;

  // Preload + decode the hero poster before the opening video plays so the hand-off never flashes blank.
  const heroImg = new Image();
  heroImg.src = heroPoster.getAttribute('src');
  const heroReady = (heroImg.decode
    ? heroImg.decode()
    : new Promise(res => { heroImg.onload = res; heroImg.onerror = res; })
  ).catch(() => {});

  function finishOpening(){
    // Fade the opening overlay out over the hero (looping dancing video); the names then fade in.
    heroReady.then(() => {
      const hv = document.getElementById('heroVideo');
      hv.play().then(() => { hv.style.opacity = '1'; }).catch(() => { /* poster stays */ });
      openSection.classList.add('opened');
      setTimeout(() => heroSection.classList.add('names-in'), 300);
      setTimeout(() => {
        openSection.style.display = 'none';
        document.body.style.overflow = 'auto';
        heroSection.scrollIntoView({ behavior: 'auto' });
      }, 1200);
    });
  }

  function openInvitation(){
    if (opened) return;          // the opening plays only once
    opened = true;

    // Fade the overlay text/button (and scrim) away, letting the opening video take over the screen.
    openSection.classList.add('revealing');

    let settled = false;
    let guard = null;
    const proceed = (afterVideo) => {
      if (settled) return;
      settled = true;
      clearTimeout(guard);
      if (afterVideo === true){
        // Video holds on its last frame; fade the couple's details in over it, hold, then go to the hero.
        openSection.classList.add('ended');
        setTimeout(finishOpening, 4200);
      } else {
        finishOpening(); // playback problem: skip straight to the hero
      }
    };

    // No fixed timer: the transition is driven by the video's own `ended` event.
    // The guards below only cover playback failures (error, blocked play, never starting, long stall).
    openingVideo.addEventListener('ended', () => proceed(true), { once: true });
    openingVideo.addEventListener('error', () => proceed(), { once: true });
    openingVideo.addEventListener('playing', () => {
      openingVideo.style.opacity = '1';
      clearTimeout(guard);
    });
    openingVideo.addEventListener('waiting', () => {
      clearTimeout(guard);
      guard = setTimeout(() => proceed(), 8000);
    });

    const skipBtn = document.getElementById('skipBtn');
    if (skipBtn) skipBtn.addEventListener('click', () => { openingVideo.pause(); proceed(); }, { once: true });

    openingVideo.muted = true;
    openingVideo.currentTime = 0;
    guard = setTimeout(() => proceed(), 8000); // video never started

    const playPromise = openingVideo.play();
    if (playPromise !== undefined){
      playPromise.catch(() => {
        // Could not play the opening clip (e.g. blocked) — show the final-frame hero with the names.
        proceed();
      });
    }
  }

  // Lock scroll until the opening sequence finishes
  document.body.style.overflow = 'hidden';
  openBtn.addEventListener('click', openInvitation);
  openBtn.addEventListener('keypress', (e) => { if (e.key === 'Enter' || e.key === ' ') openInvitation(); });
  openBtn.setAttribute('tabindex', '0');
  openBtn.setAttribute('role', 'button');

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));

  /* ---------- LIVE COUNTDOWN ---------- */
  const weddingDate = new Date(CONFIG.weddingDate).getTime();
  const cdDays  = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins  = document.getElementById('cd-mins');
  const cdSecs  = document.getElementById('cd-secs');
  const pad = n => String(n).padStart(2, '0');

  const cdGrid = document.querySelector('.cd-grid');
  const cdMarried = document.getElementById('cd-married');
  let cdTimer = null;

  function updateCountdown(){
    const diff = weddingDate - Date.now();
    if (diff <= 0){
      cdGrid.hidden = true;
      cdMarried.hidden = false;
      clearInterval(cdTimer);
      return;
    }
    const days  = Math.floor(diff / (1000*60*60*24));
    const hours = Math.floor((diff / (1000*60*60)) % 24);
    const mins  = Math.floor((diff / (1000*60)) % 60);
    const secs  = Math.floor((diff / 1000) % 60);
    if (cdDays)  cdDays.textContent  = pad(days);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMins)  cdMins.textContent  = pad(mins);
    if (cdSecs)  cdSecs.textContent  = pad(secs);
  }
  cdTimer = setInterval(updateCountdown, 1000);
  updateCountdown();

  /* ---------- VENUE MAP LINKS ---------- */
  function wireMapLink(id, url){
    const link = document.getElementById(id);
    if (!link) return;
    if (url){
      link.href = url;
      link.style.display = '';
    } else {
      link.style.display = 'none'; // no map URL supplied
    }
  }
  wireMapLink('betrothalMapLink', CONFIG.betrothalMapUrl);
  wireMapLink('ceremonyMapLink', CONFIG.ceremonyMapUrl);
  wireMapLink('receptionMapLink', CONFIG.receptionMapUrl);

  /* ---------- GALLERY + LIGHTBOX ---------- */
  const figures = Array.from(document.querySelectorAll('#moments .moment'));
  figures.forEach((f, i) => { f.hidden = i >= Math.max(1, CONFIG.galleryCount); });
  const shots = figures.filter(f => !f.hidden);

  const box = document.createElement('div');
  box.id = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Photo viewer');
  box.innerHTML = '<img alt=""><button type="button" class="lb-close" aria-label="Close">&times;</button>' +
    '<button type="button" class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
    '<button type="button" class="lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(box);
  const boxImg = box.querySelector('img');
  const boxClose = box.querySelector('.lb-close');
  box.querySelector('.lb-prev').hidden = box.querySelector('.lb-next').hidden = shots.length < 2;
  let current = 0;
  let touchX = null;

  function showShot(i){
    current = (i + shots.length) % shots.length;
    const img = shots[current].querySelector('img');
    boxImg.src = img.getAttribute('src');
    boxImg.alt = img.alt;
  }
  function openBox(i){ showShot(i); box.classList.add('open'); setTimeout(() => boxClose.focus(), 50); }
  function closeBox(){ box.classList.remove('open'); shots[current].focus({ preventScroll: true }); }

  shots.forEach((f, i) => {
    f.tabIndex = 0;
    f.setAttribute('role', 'button');
    f.setAttribute('aria-label', 'View photo: ' + f.querySelector('img').alt);
    f.addEventListener('click', () => openBox(i));
    f.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openBox(i); }
    });
  });
  box.addEventListener('click', e => {
    if (e.target.closest('.lb-prev')) showShot(current - 1);
    else if (e.target.closest('.lb-next')) showShot(current + 1);
    else if (e.target !== boxImg) closeBox();
  });
  // Keep the page behind still while the viewer is open.
  ['wheel', 'touchmove'].forEach(t => box.addEventListener(t, e => e.preventDefault(), { passive: false }));
  box.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (shots.length > 1 && Math.abs(dx) > 45) showShot(current + (dx < 0 ? 1 : -1));
  });
  document.addEventListener('keydown', e => {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') closeBox();
    else if (e.key === 'ArrowLeft') showShot(current - 1);
    else if (e.key === 'ArrowRight') showShot(current + 1);
    else if (e.key === 'Tab'){ e.preventDefault(); boxClose.focus(); }
  });

  const bgMusic     = document.getElementById('bgMusic');
  const musicToggle = document.getElementById('musicToggle');
  let musicStarted = false;

  function startMusic(){
    if (musicStarted) return;
    musicStarted = true;
    bgMusic.volume = 0.55;
    bgMusic.play().then(() => {
      musicToggle.classList.add('playing');
    }).catch(() => { /* autoplay blocked — user can start via the toggle */ });
    musicToggle.classList.add('show');
  }

  musicToggle.addEventListener('click', () => {
    if (bgMusic.paused){
      bgMusic.play().then(() => musicToggle.classList.add('playing')).catch(()=>{});
    } else {
      bgMusic.pause();
      musicToggle.classList.remove('playing');
    }
  });

  // Start music the moment the guest opens the invitation (counts as a user gesture).
  openBtn.addEventListener('click', startMusic);

});
