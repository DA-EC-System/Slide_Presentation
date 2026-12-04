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

// ---- chuyển cảnh: sang phần mới thì rèm mực quét ngang mang tên phần; cùng phần thì nội dung nổi lên lần lượt ----
const quietMotion = reduceMotion || /print-pdf|receiver/.test(location.search) || !window.gsap;
const chapterOf = s => s.classList.contains('cover') ? 'Mở đầu' : s.matches('.demo, .thanks') ? 'Demo'
  : ((s.querySelector('.hd .tag') || {}).textContent || '').split('·')[0].trim();
let wipe = null, motion = null;
if (!quietMotion) {
  wipe = document.createElement('div');
  wipe.className = 'wipe'; wipe.setAttribute('aria-hidden', 'true');
  wipe.innerHTML = '<span class="wipe-l"></span>';
  document.body.appendChild(wipe);
}
function riseTargets(slide) {
  const pg = slide.querySelector('.pg'); if (!pg) return [[], []];
  const head = [...pg.querySelectorAll(':scope > .hd > .tag, :scope > .hd .ttl, :scope > .hd .sub')];
  let body = [...pg.children].filter(e => !e.matches('.hd, aside'));
  if (body.length === 1 && body[0].children.length > 1 && body[0].children.length <= 8) body = [...body[0].children];
  if (slide.matches('.cover, .demo, .thanks')) body = [...pg.children].flatMap(e => e.querySelector('h1, h2') ? [...e.children] : [e]);
  const ok = e => !e.matches('.fragment, .wipe') && !/transform/.test(e.getAttribute('style') || '');
  return [head.filter(ok), body.filter(ok)];
}
function rise(slide, delay) {
  const [head, body] = riseTargets(slide);
  const tl = gsap.timeline({ delay, defaults: { ease: 'expo.out', clearProps: 'opacity,transform,filter' } });
  if (head.length) tl.from(head, { opacity: 0, y: 14, filter: 'blur(4px)', duration: .55, stagger: .06 }, 0);
  if (body.length) tl.from(body, { opacity: 0, y: 22, duration: .6, stagger: Math.min(.06, .36 / body.length) }, head.length ? .14 : 0);
  return tl;
}
function settle() { if (motion) { motion.progress(1).kill(); motion = null; } }
function transitionTo(slide, prev, back) {
  settle();
  if (quietMotion || Reveal.isOverview()) return;
  const name = chapterOf(slide);
  if (!prev || chapterOf(prev) === name) { motion = rise(slide, .08); return; }
  // rèm: phủ từ một phía, dừng một nhịp cho tên phần, rồi rút về phía kia (đi lùi thì ngược chiều)
  const a = back ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', b = back ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)';
  wipe.firstChild.textContent = name;
  motion = gsap.timeline({ onComplete: () => { motion = null; } })
    .set(wipe, { visibility: 'visible', clipPath: a })
    .to(wipe, { clipPath: 'inset(0 0% 0 0%)', duration: .3, ease: 'power3.in' })
    .from(wipe.firstChild, { opacity: 0, x: back ? 24 : -24, duration: .3, ease: 'expo.out' }, .18)
    .to(wipe, { clipPath: b, duration: .42, ease: 'expo.inOut' }, .62)
    .set(wipe, { visibility: 'hidden', clearProps: 'clipPath' })
    .add(rise(slide, 0), .82);
}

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
Reveal.on('ready', e => { updateStock(e.currentSlide, false); transitionTo(e.currentSlide, null, false); });
Reveal.on('slidechanged', e => {
  updateStock(e.currentSlide, false);
  const back = e.previousSlide && Reveal.getIndices(e.previousSlide).h > e.indexh;
  transitionTo(e.currentSlide, e.previousSlide, back);
  stampIn(e.currentSlide, e.previousSlide && chapterOf(e.previousSlide) !== chapterOf(e.currentSlide) ? .7 : 0);
});
Reveal.on('overviewshown', settle);

// ---- slide cảm ơn: áo bật ra khỏi hộp, pháo giấy bắn từ ống, rồi áo nhún nhẹ; rời slide là dừng ----
let bob = null;
function party(slide) {
  if (bob) { bob.kill(); bob = null; }
  if (quietMotion || !slide.classList.contains('thanks')) return;
  const sc = slide.querySelector('.thx-scene'), cf = sc.querySelector('.thx-cf'), shirt = sc.querySelector('.thx-shirt');
  cf.textContent = '';
  const cols = ['#a42a18', '#245a2f', '#1f4677', '#f2b134', '#fbf6ea', '#221d17'], r = (a, b) => a + Math.random() * (b - a);
  const tl = gsap.timeline({ delay: .35 });
  tl.from(shirt, { y: 150, scale: .6, duration: .8, ease: 'back.out(1.7)' }, 0)
    .from(sc.querySelectorAll('.thx-spark, .thx-ball, .thx-heart'), { scale: 0, opacity: 0, duration: .5, stagger: .08, ease: 'back.out(2)' }, .25);
  for (let i = 0; i < 46; i++) {
    const c = document.createElement('i'); c.style.background = cols[i % cols.length];
    if (i % 3 === 0) c.style.borderRadius = '50%';
    cf.appendChild(c);
    const x = r(40, 470), y = r(-470, -160);
    tl.fromTo(c, { x: 0, y: 0, rotation: 0, opacity: 1 }, { x, y, rotation: r(-540, 540), duration: r(.7, 1), ease: 'power3.out' }, .1 + r(0, .12))
      .to(c, { y: y + r(380, 560), x: x + r(-40, 40), rotation: '+=' + r(-360, 360), opacity: 0, duration: r(1.3, 1.9), ease: 'power1.in' }, '>');
  }
  tl.add(() => { bob = gsap.to(shirt, { y: -10, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }); }, 1.2);
  motion = tl;
}
Reveal.on('slidechanged', e => party(e.currentSlide));
Reveal.on('ready', e => party(e.currentSlide));
Reveal.on('fragmentshown', () => updateStock(Reveal.getCurrentSlide(), true));
Reveal.on('fragmenthidden', () => updateStock(Reveal.getCurrentSlide(), true));

// ---- tem mực đập xuống: chỉ tem xuất hiện theo bước bấm (một khoảnh khắc, không rải khắp nơi) ----
function stampIn(slide, wait = 0) {
  if (!window.gsap || reduceMotion) return;
  slide.querySelectorAll('.stamp.hit').forEach((s, i) => {
    gsap.fromTo(s, { scale: 2, opacity: 0 }, { scale: 1, opacity: 1, duration: .32, delay: wait + .25 + i * .12, ease: 'expo.out', clearProps: 'scale,opacity' });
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
