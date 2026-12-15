  /* ── NAVIGATION ── */
  function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    document.querySelectorAll('.nav-links a, .nav-drawer-links a').forEach(a => a.classList.remove('active'));
    const navEl = document.getElementById('nav-' + id);
    if (navEl) navEl.classList.add('active');
    const drawerEl = document.getElementById('drawer-' + id);
    if (drawerEl) drawerEl.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (id === 'schedule') startGymdeskWidget('scheduleWidget', 'gymdesk-schedule', 'initSchedule');
  }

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

  /* ── BILLING TOGGLE ── */
  const billingPrices = {
    monthly: { single: '$110<span style="color:var(--text-muted);font-size:0.9375rem;">/mo + tax</span>', combo: '$130<span style="color:var(--text-muted);font-size:0.9375rem;">/mo + tax</span>' },
    '6month': { single: '$600<span style="color:var(--text-muted);font-size:0.9375rem;"> + tax</span>', combo: '$720<span style="color:var(--text-muted);font-size:0.9375rem;"> + tax</span>' },
    annual:   { single: '$1,080<span style="color:var(--text-muted);font-size:0.9375rem;"> + tax</span>', combo: '$1,320<span style="color:var(--text-muted);font-size:0.9375rem;"> + tax</span>' },
  };

  function switchBilling(btn, period) {
    document.querySelectorAll('#billingTabs .sched-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const p = billingPrices[period];
    document.getElementById('price-bjj-mt').innerHTML =
      `<span style="font-family:'Bebas Neue',sans-serif;font-size:3rem;color:var(--text);line-height:1;">${p.single}</span>`;
    document.getElementById('price-bjj-mt-combo').innerHTML =
      `<span style="font-family:'Bebas Neue',sans-serif;font-size:3rem;color:var(--primary);line-height:1;">${p.combo}</span>`;
  }
