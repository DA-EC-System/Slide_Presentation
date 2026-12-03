// Commerio deck: Reveal + bảng tồn chạy theo fragment + phóng to hình
document.querySelectorAll('.pin').forEach(p => p.dataset.n = p.textContent.trim());
document.querySelectorAll('[data-f]').forEach(el => el.setAttribute('data-fragment-index', +el.dataset.f - 1));

Reveal.initialize({
  width: 1280, height: 720, margin: 0, minScale: .2, maxScale: 2,
  center: false, hash: true, controls: true, progress: true, slideNumber: 'c/t',
  transition: 'fade', transitionSpeed: 'fast', backgroundTransition: 'none',
  plugins: [RevealNotes]
});

// ---- bảng tồn của chiếc áo ----
function updateStock(slide, animate) {
  const box = slide && slide.querySelector('.stock');
  if (!box) return;
  let v = box.dataset.init.split(',');
  slide.querySelectorAll('[data-stock].visible').forEach(el => { v = el.dataset.stock.split(','); });
  box.querySelectorAll('.c').forEach((c, i) => {
    const b = c.querySelector('b');
    if (v[i] === undefined) return;
    if (b.textContent !== v[i]) {
      b.textContent = v[i];
      if (animate) { c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); }
    }
    if (c.classList.contains('av')) c.classList.toggle('zero', v[i] === '0');
  });
}
Reveal.on('ready', e => updateStock(e.currentSlide, false));
Reveal.on('slidechanged', e => { updateStock(e.currentSlide, false); stampIn(e.currentSlide); });
Reveal.on('fragmentshown', () => updateStock(Reveal.getCurrentSlide(), true));
Reveal.on('fragmenthidden', () => updateStock(Reveal.getCurrentSlide(), true));

// ---- tem mực đập xuống khi vào slide ----
function stampIn(slide) {
  if (!window.gsap) return;
  slide.querySelectorAll('.stamp:not(.fragment)').forEach((s, i) => {
    gsap.fromTo(s, { scale: 2.2, opacity: 0 }, { scale: 1, opacity: .88, duration: .35, delay: .25 + i * .12, ease: 'back.out(2)', clearProps: 'scale' });
  });
}
Reveal.on('fragmentshown', e => {
  if (window.gsap && e.fragment.classList.contains('stamp'))
    gsap.fromTo(e.fragment, { scale: 2.2 }, { scale: 1, duration: .35, ease: 'back.out(2)', clearProps: 'scale' });
});

// ---- phóng to hình (diagram, ảnh chụp) ----
const dlg = document.getElementById('zoom');
document.querySelectorAll('.zoomable').forEach(el => el.addEventListener('click', ev => {
  const img = el.querySelector('img');
  dlg.querySelector('img').src = el.dataset.full || img.src;
  dlg.querySelector('img').alt = img.alt;
  dlg.showModal(); ev.stopPropagation();
}));
dlg.addEventListener('click', () => dlg.close());
