// A synthetic elevation field. Motion follows the reader and stops when idle.
(() => {
  const canvas = document.getElementById("zm-terrain");
  const ctx = canvas && canvas.getContext("2d");
  if (!ctx) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const points = [];
  const bell = x => Math.exp(-x * x);
  const { sin, cos, PI } = Math;
  let w, h, raf, visible = true;
  let x = 0, y = 0, scroll = 0, targetX = 0, targetY = 0, targetScroll = 0;

  // Back-to-front rows form two intersecting ridges and a winding valley.
  for (let row = 0; row <= 94; row++) {
    const z = row / 94;
    for (let col = 0; col <= 145; col++) {
      const u = col / 145;
      const ridge = .59 + .19 * sin(z * 6.3 + .35) + .035 * sin(21 * z);
      const spine = bell((u - ridge) * 5.5) * (.55 + .46 * cos(6 * (z - .41)));
      const spur = bell((u - .28 + z * .13) * 7) * bell((z - .62) * 6);
      const detail = sin(23 * u + 13 * z) * cos(z * 16) * .09
        + sin(31 * u - 22 * z + .9 * cos(23 * u)) * .048
        + sin(67 * u + 45 * z) * cos(42 * u - 6 * z) * .02;
      const height = (.49 * spine + .22 * spur + .12 + detail) * sin(PI * z);
      const fade = Math.min(1, u * 6, (1 - u) * 6, z * 5, (1 - z) * 6);
      const shade = (.32 + .44 * z + .18 * cos(u * 29 - z * 8)) * fade;
      points.push({ u, z, height, shade });
    }
  }

  function draw() {
    raf = 0;
    const ease = reduced.matches ? 1 : .105;
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    scroll += (targetScroll - scroll) * ease;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#171717";
    for (const p of points) {
      const px = .5 + (p.u - .5) * (.76 + .25 * p.z) + (x * .09 + scroll * .12) * (p.z - .5);
      const py = .39 + .53 * p.z - p.height * (.89 + .12 * y) +
        (p.u - .5) * (.06 + .13 * x) + .065 * scroll * sin(8 * p.u + p.z * 6);
      const size = Math.max(1, w / 365) * (.86 + p.z * .54);
      ctx.globalAlpha = p.shade;
      ctx.fillRect(px * w, py * h, size, size);
    }
    if (Math.abs(x - targetX) + Math.abs(y - targetY) + Math.abs(scroll - targetScroll) > .003) request();
  }
  function request() {
    if (!raf && visible) raf = requestAnimationFrame(draw);
  }
  function resize() {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    request();
  }
  function onScroll() {
    targetScroll = reduced.matches ? 0 : Math.min(1, window.scrollY / 450);
    request();
  }
  function reset() {
    targetX = targetY = 0;
    onScroll();
  }
  canvas.addEventListener("pointermove", e => {
    if (reduced.matches || e.pointerType === "touch") return;
    targetX = 2 * e.offsetX / w - 1;
    targetY = 1 - 2 * e.offsetY / h;
    request();
  });
  canvas.addEventListener("pointerleave", reset);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) onScroll();
    }).observe(canvas);
  }
  reduced.addEventListener("change", reset);
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", onScroll, { passive: true });
  resize();
  onScroll();
})();
