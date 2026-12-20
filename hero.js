"use strict";
/* Hero background: particles streaming out of the centre (warp effect). Pauses off-screen and respects reduced motion. */
(function () {
  const cv = document.getElementById("fx");
  if (!cv) return;
  const ctx = cv.getContext("2d");
  const hero = cv.parentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, dpr = 1, maxR = 1, parts = [], raf = 0, last = 0, visible = true;
  let mx = 0, my = 0, tx = 0, ty = 0;

  const make = (spread) => ({
    a: Math.random() * Math.PI * 2,
    d: spread ? Math.random() * maxR : Math.random() * maxR * 0.08,
    v: 0.05 + Math.random() * 0.12,
    g: Math.random() < 0.32,              // green streak
    wd: 0.6 + Math.random() * 1.2
  });
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth; h = hero.clientHeight;
    cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    maxR = Math.hypot(w, h) / 2;
    const n = Math.round(Math.min(340, Math.max(110, (w * h) / 4200)));
    parts = Array.from({ length: n }, () => make(true));
    if (still) frame(0, true);
  };
  const frame = (t, once) => {
    const dt = Math.min(40, t - last || 16); last = t;
    tx += (mx - tx) * 0.04; ty += (my - ty) * 0.04;
    const cx = w / 2 + tx * 26, cy = h / 2 + ty * 18;
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    for (const p of parts) {
      const k = p.d / maxR;
      if (!once) { p.d += p.v * dt * (0.25 + k * 3.2); p.a += 0.00003 * dt; }
      if (p.d > maxR) Object.assign(p, make(false));
      const len = 4 + k * k * 90;
      const x1 = cx + Math.cos(p.a) * p.d, y1 = cy + Math.sin(p.a) * p.d;
      const x0 = cx + Math.cos(p.a) * Math.max(0, p.d - len), y0 = cy + Math.sin(p.a) * Math.max(0, p.d - len);
      const alpha = Math.min(1, k * 4) * (1 - k * 0.55) * 0.95;
      ctx.strokeStyle = p.g ? `rgba(119,200,14,${alpha})` : `rgba(255,255,255,${alpha * 0.6})`;
      ctx.lineWidth = p.wd * (0.5 + k);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
    }
    if (!once && visible && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const start = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };

  resize();
  window.addEventListener("resize", resize);
  if (still) return;
  hero.addEventListener("pointermove", (e) => {
    const r = hero.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width - 0.5; my = (e.clientY - r.top) / r.height - 0.5;
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) start(); }).observe(hero);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visible) start(); });
  start();
})();
