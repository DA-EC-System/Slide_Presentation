/* =========================================================
   app.js · Commerio pitch deck
   - Reveal.js 5 (offline) + GSAP 3 (SplitText, ScrambleText), dựng theo deck MilkLoop.
   - CSS giữ trạng thái cuối; JS chỉ chạy hiệu ứng khi trình chiếu.
     In PDF (?print-pdf) hoặc prefers-reduced-motion: không chạy hiệu ứng.
   - Phím: → / Space đi tiếp, S mở ghi chú người nói (lời nói), Esc xem toàn bộ.
   ========================================================= */
(function () {
  'use strict';
  const PRINT = /print-pdf/i.test(location.search);
  if (PRINT) document.documentElement.classList.add('print-pdf');
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const MOTION = !PRINT && !REDUCED && window.gsap;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const MAIN = 12;

  if (window.gsap) gsap.registerPlugin(SplitText, ScrambleTextPlugin);

  /* ---------- số kiểu Việt Nam, đếm lên ---------- */
  const vn = (x, d) => x.toLocaleString('vi-VN', { minimumFractionDigits: d, maximumFractionDigits: d });
  function countUp(el, delay) {
    const to = parseFloat(el.dataset.to), d = parseInt(el.dataset.d || '0', 10), fin = vn(to, d);
    if (!MOTION) { el.textContent = fin; return; }
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.5, delay: delay || 0, ease: 'power3.out',
      onUpdate: () => { el.textContent = vn(o.v, d); }, onComplete: () => { el.textContent = fin; } });
  }

  /* ---------- hiệu ứng vào slide ---------- */
  let tl = null, splits = [], lastSec = null, lastAt = 0;
  function cleanup() { if (tl) { tl.revert(); tl = null; } splits.forEach(s => s.revert()); splits = []; }
  function enter(sec, delay) {
    const now = performance.now();
    if (sec === lastSec && now - lastAt < 400) return;
    lastSec = sec; lastAt = now;
    document.body.dataset.theme = sec.dataset.theme || 'orange';
    document.body.classList.toggle('on-title', sec.id === 's-title');
    if (!MOTION) { $$('.count', sec).forEach(c => countUp(c)); return; }
    cleanup();
    tl = gsap.timeline({ delay: delay || 0, defaults: { ease: 'expo.out', duration: .9 } });
    const k = $('.kicker', sec); if (k) tl.from(k, { x: -30, opacity: 0, duration: .6 }, 0);
    $$('.split-words', sec).forEach(h => {
      const s = new SplitText(h, { type: 'words,lines', mask: 'lines' }); splits.push(s);
      tl.from(s.words, { yPercent: 120, rotate: 6, opacity: 0, stagger: .04, duration: .9 }, .05);
    });
    $$('.split-chars', sec).forEach(h => {
      const s = new SplitText(h, { type: 'chars' }); splits.push(s);
      tl.from(s.chars, { y: 140, rotationX: -100, opacity: 0, transformPerspective: 600, transformOrigin: '50% 100%', stagger: .05, duration: 1.1, ease: 'back.out(1.8)' }, .05);
    });
    $$('.scramble', sec).forEach(e => { e.textContent = ' '; tl.to(e, { duration: 1.6, scrambleText: { text: e.dataset.text, chars: 'ĂÂĐÊÔƠƯabcxyz01', revealDelay: .4, speed: .5 } }, .5); });
    const ups = $$('[data-anim="fade-up"]', sec); if (ups.length) tl.from(ups, { y: 36, opacity: 0, stagger: .1, clearProps: 'transform' }, .35);
    const pops = $$('[data-anim="pop"]', sec); if (pops.length) tl.from(pops, { scale: .5, opacity: 0, stagger: .09, ease: 'back.out(1.7)', clearProps: 'transform' }, .3);
    const sr = $$('[data-anim="slide-r"]', sec); if (sr.length) tl.from(sr, { x: -120, rotation: -6, opacity: 0, duration: 1, ease: 'back.out(1.4)', clearProps: 'transform' }, .25);
    const sl = $$('[data-anim="slide-l"]', sec); if (sl.length) tl.from(sl, { x: 140, rotation: 6, opacity: 0, duration: 1, ease: 'back.out(1.4)', clearProps: 'transform' }, .35);
    const dp = $$('[data-anim="drop"]', sec); if (dp.length) tl.from(dp, { y: -420, rotation: -14, duration: 1.3, ease: 'bounce.out', clearProps: 'transform' }, .15);
    const fl = $$('[data-anim="flip"]', sec); if (fl.length) tl.from(fl, { rotationY: -95, opacity: 0, transformPerspective: 900, transformOrigin: '0% 50%', stagger: .08, duration: .8, clearProps: 'transform' }, .3);
    $$('[data-anim="stagger"]', sec).forEach(p => tl.from(p.children, { y: 22, opacity: 0, stagger: .07, duration: .6, clearProps: 'transform' }, .45));
    $$('.count', sec).filter(c => !c.closest('.fragment')).forEach(c => countUp(c, (delay || 0) + .5));
    special(sec);
  }
  function special(sec) {
    switch (sec.id) {
      case 's-title':
        tl.from($('.marquee', sec), { yPercent: 200, duration: 1 }, .6)
          .from($$('.sh-card', sec), { y: -80, opacity: 0, stagger: .2, ease: 'back.out(2)' }, 1.1)
          .to($('.sh-box', sec), { rotation: 3, yoyo: true, repeat: 3, duration: .12, ease: 'none' }, 1.8);
        break;
      case 's-compete':
        tl.from($$('.cmp tbody tr:not(.me)', sec), { x: -40, opacity: 0, stagger: .12, duration: .6, clearProps: 'transform' }, .4);
        break;
      case 's-life':
        tl.from($$('.nd i', sec), { scale: 0, stagger: .1, ease: 'back.out(3)' }, .7)
          .from($$('.nd .tag', sec), { scale: 0, rotation: -40, stagger: .15, ease: 'back.out(3)' }, 1.4);
        break;
      case 's-traction':
        tl.from($$('.pipe span', sec), { backgroundColor: '#FFFFFF', color: '#1D1F33', stagger: .15, duration: .3 }, .9);
        break;
      case 's-roadmap':
        tl.from($$('.gb', sec), { scaleX: 0, stagger: .14, duration: .9, ease: 'power3.out' }, .5);
        break;
      case 's-cta':
        tl.from($$('.mem .av', sec), { scale: 0, rotation: -90, stagger: .1, ease: 'back.out(2.5)' }, .6);
        break;
      default: break;
    }
  }

  /* ---------- minh chứng ---------- */
  const dlg = $('#evDlg');
  function openDlg(kind, title, html) {
    $('#evKind').textContent = kind; $('#evTitle').textContent = title; $('#evBody').innerHTML = html;
    Reveal.configure({ keyboard: false });
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    dlg.scrollTop = 0;
    if (MOTION) gsap.fromTo(dlg, { scale: .85, rotation: -2, opacity: 0 }, { scale: 1, rotation: 0, opacity: 1, duration: .45, ease: 'back.out(1.8)' });
  }
  function closeDlg() { if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', () => Reveal.configure({ keyboard: true }));
  dlg.addEventListener('click', e => {
    if (e.target === dlg) return closeDlg();
    if (e.target.matches('.ev-fig img')) e.target.classList.toggle('zoom');
  });
  $('.ev-close', dlg).addEventListener('click', closeDlg);
  $$('.ev').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    const d = (window.CM_EV || {})[b.dataset.ev]; if (!d) return;
    let html = d.b || '';
    (d.imgs || []).forEach(([src, cap]) => { html += `<figure class="ev-fig"><div class="wrap"><img src="${src}" alt="${cap.replace(/"/g, '&quot;')}" loading="lazy"></div><figcaption>${cap}</figcaption></figure>`; });
    if (d.s) html += `<p class="ev-src">Nguồn: ${d.s}</p>`;
    openDlg(d.k || 'Minh chứng', d.t, html);
  }));

  /* ---------- fragment điều khiển trạng thái slide ---------- */
  function act(f, on) { const a = f.dataset.act; if (a) f.closest('section').classList.toggle(a, on); }
  Reveal.on('fragmentshown', e => {
    const f = e.fragment; act(f, true);
    $$('.count', f).forEach(c => countUp(c, .1));
    if (MOTION && !f.classList.contains('act')) gsap.from(f, { scale: .94, duration: .5, ease: 'back.out(2)', clearProps: 'transform' });
  });
  Reveal.on('fragmenthidden', e => act(e.fragment, false));

  /* ---------- khung chung ---------- */
  function chrome(sec) {
    const n = parseInt(sec.dataset.n || '1', 10);
    $('#pg').textContent = n <= MAIN ? String(n).padStart(2, '0') : 'D' + (n - MAIN);
    $('#pgt').textContent = String(MAIN);
    $('#prog').style.width = Math.min(100, n / MAIN * 100) + '%';
    // về lại slide đã đi qua thì giữ trạng thái fragment đang hiện
    $$('.fragment.act', sec).forEach(f => act(f, f.classList.contains('visible')));
  }
  function wipe() { if (!MOTION) return; const w = $('.wipe'); w.classList.remove('go'); void w.offsetWidth; w.classList.add('go'); }

  Reveal.initialize({
    width: 1280, height: 720, margin: 0, minScale: .2, maxScale: 2,
    hash: true, center: false, controls: false, controlsTutorial: false, progress: false, slideNumber: false,
    transition: 'fade', transitionSpeed: 'fast', backgroundTransition: 'none',
    pdfSeparateFragments: false, pdfMaxPagesPerSlide: 1,
    plugins: window.RevealNotes ? [RevealNotes] : []
  }).then(() => { const cur = Reveal.getCurrentSlide(); chrome(cur); enter(cur, .2); });
  Reveal.on('slidechanged', e => { chrome(e.currentSlide); wipe(); enter(e.currentSlide, MOTION ? .3 : 0); });
})();
