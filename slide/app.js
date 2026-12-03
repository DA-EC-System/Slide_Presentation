// Commerio deck: Reveal + bảng tồn chạy theo fragment + khung đánh dấu theo toạ độ diagram + phóng to hình
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- diagram: đặt làn và khung đánh dấu theo toạ độ pixel của ảnh gốc ----
document.querySelectorAll('.dg[data-crop]').forEach(fig => {
  const [cx, cy, cw, ch] = fig.dataset.crop.split(',').map(Number);
  const lanes = fig.querySelector('.lanes');
  if (lanes && fig.dataset.lanes) {
    fig.dataset.lanes.split('|').forEach(l => {
      const [name, a, b] = l.split(':'); const x0 = Math.max(+a, cx), x1 = Math.min(+b, cx + cw);
      if (x1 <= x0) return;
      const s = document.createElement('span'); s.textContent = name;
      s.style.left = ((x0 - cx) / cw * 100) + '%'; s.style.width = ((x1 - x0) / cw * 100) + '%';
      lanes.appendChild(s);
    });
  }
  fig.querySelectorAll('.pin[data-box]').forEach(p => {
    const [bx, by, bw, bh] = p.dataset.box.split(',').map(Number);
    p.style.left = ((bx - cx) / cw * 100) + '%'; p.style.top = ((by - cy) / ch * 100) + '%';
    p.style.width = `calc(${bw / cw * 100}% + 14px)`; p.style.height = `calc(${bh / ch * 100}% + 14px)`;
  });
});
document.querySelectorAll('.pin').forEach(p => p.dataset.n = p.textContent.trim());
document.querySelectorAll('[data-f]').forEach(el => el.setAttribute('data-fragment-index', +el.dataset.f - 1));

Reveal.initialize({
  width: 1280, height: 720, margin: 0, minScale: .2, maxScale: 2,
  center: false, hash: true, controls: true, progress: true, slideNumber: 'c/t',
  transition: reduceMotion ? 'none' : 'fade', transitionSpeed: 'fast', backgroundTransition: 'none',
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
      if (animate && !reduceMotion) { c.classList.remove('flash'); void c.offsetWidth; c.classList.add('flash'); }
    }
    if (c.classList.contains('av')) c.classList.toggle('zero', v[i] === '0');
  });
}
Reveal.on('ready', e => updateStock(e.currentSlide, false));
Reveal.on('slidechanged', e => { updateStock(e.currentSlide, false); stampIn(e.currentSlide); });
Reveal.on('fragmentshown', () => updateStock(Reveal.getCurrentSlide(), true));
Reveal.on('fragmenthidden', () => updateStock(Reveal.getCurrentSlide(), true));

// ---- tem mực đập xuống: chỉ tem xuất hiện theo bước bấm (một khoảnh khắc, không rải khắp nơi) ----
function stampIn(slide) {
  if (!window.gsap || reduceMotion) return;
  slide.querySelectorAll('.stamp.hit').forEach((s, i) => {
    gsap.fromTo(s, { scale: 2, opacity: 0 }, { scale: 1, opacity: 1, duration: .32, delay: .25 + i * .12, ease: 'expo.out', clearProps: 'scale,opacity' });
  });
}
Reveal.on('fragmentshown', e => {
  if (!window.gsap || reduceMotion) return;
  e.fragment.querySelectorAll('.stamp').forEach(s =>
    gsap.fromTo(s, { scale: 2, opacity: 0 }, { scale: 1, opacity: 1, duration: .32, delay: .15, ease: 'expo.out', clearProps: 'scale,opacity' }));
  if (e.fragment.classList.contains('stamp'))
    gsap.fromTo(e.fragment, { scale: 2 }, { scale: 1, duration: .32, ease: 'expo.out', clearProps: 'scale' });
});

// ---- phóng to hình (diagram, ảnh chụp): chuột, Enter/Space; Esc hoặc bấm để đóng ----
const dlg = document.getElementById('zoom'), zimg = dlg.querySelector('img');
function openZoom(el) {
  const img = el.querySelector('img');
  zimg.src = el.dataset.full || img.src; zimg.alt = img.alt;
  Reveal.configure({ keyboard: false });
  dlg.showModal();
}
document.querySelectorAll('.zoomable').forEach(el => {
  el.addEventListener('click', ev => { openZoom(el); ev.stopPropagation(); });
  el.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openZoom(el); } });
});
dlg.addEventListener('click', () => dlg.close());
dlg.addEventListener('close', () => { Reveal.configure({ keyboard: true }); zimg.removeAttribute('src'); });
document.addEventListener('keydown', ev => {
  if (!dlg.open) return;
  if (ev.key === 'Escape') { ev.preventDefault(); dlg.close(); }
  ev.stopPropagation();
}, true);
