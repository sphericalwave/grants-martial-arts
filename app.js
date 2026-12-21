  /* ── NAVIGATION ── */
  function toggleMobileNav() {
    document.body.classList.toggle('nav-open');
    document.querySelector('nav').classList.toggle('nav-open');
  }
  function closeMobileNav() {
    document.body.classList.remove('nav-open');
    document.querySelector('nav').classList.remove('nav-open');
  }

  /* ── BOOKING LIGHTBOX (GYMDESK) ── */
  const bookingDialog = document.getElementById('bookingDialog');
  let bookingScrollY = 0;

  function openBooking() {
    bookingScrollY = window.scrollY;
    document.body.classList.add('booking-open');
    bookingDialog.showModal();
    startGymdeskWidget('bookingWidget', 'gymdesk-booking', 'initBooking');
  }

  function closeBooking() {
    bookingDialog.close();
  }

  // 'close' also fires for Esc. Gymdesk scrolls the page behind the lightbox
  // between steps, so put the visitor back where they were.
  bookingDialog.addEventListener('close', () => {
    document.body.classList.remove('booking-open');
    window.scrollTo({ top: bookingScrollY, behavior: 'instant' });
  });
  bookingDialog.addEventListener('click', e => {
    if (e.target === bookingDialog) closeBooking();
  });

  /* ── GYMDESK WIDGETS ── */
  // Widgets size their iframe on load, which fails while they are hidden, and
  // Gymdesk's script starts every widget it finds by class. So each one only
  // gets its class when it is first shown.
  let gymdeskScript = null;

  function startGymdeskWidget(id, className, init) {
    const el = document.getElementById(id);
    if (el.querySelector('iframe')) return;
    el.classList.add(className);
    if (window.gdWidgets) {
      window.gdWidgets[init]();
    } else if (!gymdeskScript) {
      gymdeskScript = document.createElement('script');
      gymdeskScript.src = 'https://app.gymdesk.com/js/widgets.js';
      gymdeskScript.onerror = () => { gymdeskScript.remove(); gymdeskScript = null; };
      document.body.appendChild(gymdeskScript);
    }
  }

  /* ── HOME HEADER VIDEO ── */
  const heroVideo = document.getElementById('heroVideo');

  function toggleHeroVideo() {
    heroVideo.paused ? heroVideo.play() : heroVideo.pause();
  }

  if (heroVideo) {
    const button = document.getElementById('heroPause');
    const update = () => {
      button.classList.toggle('paused', heroVideo.paused);
      button.setAttribute('aria-label', heroVideo.paused ? 'Play background video' : 'Pause background video');
    };
    heroVideo.addEventListener('play', update);
    heroVideo.addEventListener('pause', update);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      heroVideo.autoplay = false;
      heroVideo.pause();
    }
    update();
  }

  /* ── PHOTO LIGHTBOX ── */
  const photoDialog = document.getElementById('photoDialog');
  const photoLinks = [...document.querySelectorAll('.photo-grid a')];
  let photoIndex = 0;

  function showPhoto(index) {
    photoIndex = (index + photoLinks.length) % photoLinks.length;
    const full = document.getElementById('photoFull');
    const small = photoLinks[photoIndex].querySelector('img');
    // The small photo fills the space until the full one arrives.
    full.style.backgroundImage = `url("${small.src}")`;
    full.style.aspectRatio = photoLinks[photoIndex].classList.contains('wide') ? '3 / 2' : '2 / 3';
    full.removeAttribute('src');
    full.src = photoLinks[photoIndex].href;
    full.alt = small.alt;
  }

  function stepPhoto(by) {
    showPhoto(photoIndex + by);
  }

  if (photoDialog) {
    photoLinks.forEach((link, i) => link.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      showPhoto(i);
      photoDialog.showModal();
    }));
    photoDialog.addEventListener('click', e => {
      if (e.target === photoDialog) photoDialog.close();
    });
    photoDialog.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') stepPhoto(-1);
      if (e.key === 'ArrowRight') stepPhoto(1);
    });
  }

  /* ── INIT ── */
  if (document.getElementById('scheduleWidget')) startGymdeskWidget('scheduleWidget', 'gymdesk-schedule', 'initSchedule');
  if (location.hash === '#book') openBooking();
