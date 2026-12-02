import { useEffect, useRef } from 'react';

/**
 * Canvas2D re-implementation of the 21st.dev "ascii" recipe in `hexagons` mode:
 *  - bg: blurred (2px) grayscale photo at 90%
 *  - honeycomb grid (cellSize 10), each hex sized + shaded by the cell's luminance
 *  - contrast boost, grayscale 100
 *  - tilt-shift blur (focus 35% at 50%, feather 15%)       → baked into the static background
 *  - post fx: chromatic 20, halftone 20, film dust 20      → canvas fringes / CSS overlay / canvas specks
 *  - animated "shimmer" (speed 100, intensity 60)
 *  - mask: reveals the plain photo inside a soft ellipse (the face)
 */
const SQ3 = Math.sqrt(3);
const LEVELS = 24;

export default function AsciiHexBg({
  src,
  alt = '',
  cell = 10,
  contrast = 2.1,
  focus = { x: 0.53, y: 0.42 },          // point of the photo kept in view (normalised)
  anchor = { x: 0.5, y: 0.42 },          // where that point sits on screen (portrait screens)
  anchorWide = { x: 0.5, y: 0.62 },      // …and on landscape screens
  reveal = { x: 0.53, y: 0.44, rx: 0.17, ry: 0.13 }, // plain-photo ellipse, normalised to the photo
  className = '',
}) {
  const host = useRef(null);
  const bgRef = useRef(null);
  const fxRef = useRef(null);
  const maskRef = useRef(null);

  useEffect(() => {
    const el = host.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const img = new Image();
    let raf = 0, inView = true, ready = false, disposed = false;
    let W = 0, H = 0, n = 0;
    let base, xs, ys, phase, kBase, fx, fxDpr = 1;

    const s = cell / SQ3;            // hex radius (pointy-top)
    const rowStep = 1.5 * s;
    const offs = [], fills = [];
    for (let k = 0; k < LEVELS; k++) {
      const v = k / (LEVELS - 1);
      const r = s * (0.16 + 0.84 * v) * 0.94;
      const o = [];
      for (let j = 0; j < 6; j++) {
        const a = (Math.PI / 180) * (60 * j - 90);
        o.push(Math.cos(a) * r, Math.sin(a) * r);
      }
      offs.push(o);
      const g = Math.round(v * 255);
      fills.push(`rgb(${g},${g},${g})`);
    }

    const setup = (cv, dpr) => {
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      const c = cv.getContext('2d');
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      return c;
    };

    const layout = () => {
      if (!img.naturalWidth) return;
      W = Math.max(1, el.clientWidth);
      H = Math.max(1, el.clientHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const iw = img.naturalWidth, ih = img.naturalHeight;
      const sc = Math.max(W / iw, H / ih);
      const dw = iw * sc, dh = ih * sc;
      const an = W > H ? anchorWide : anchor;
      const ox = Math.min(0, Math.max(W - dw, W * an.x - focus.x * dw));
      const oy = Math.min(0, Math.max(H - dh, H * an.y - focus.y * dh));

      // 1 · background: blurred grayscale copy at 90%
      const b = setup(bgRef.current, dpr);
      b.fillStyle = '#0d0d0d';
      b.fillRect(0, 0, W, H);
      b.globalAlpha = 0.9;
      b.filter = 'blur(2px) grayscale(1)';
      b.drawImage(img, ox, oy, dw, dh);
      b.filter = 'none';
      b.globalAlpha = 1;
      // tilt-shift (focus 35% @ 50%, feather 15%): heavier blur faded in above/below the band
      const tilt = document.createElement('canvas');
      const tc = setup(tilt, dpr);
      tc.filter = 'blur(6px) grayscale(1)';
      tc.globalAlpha = 0.9;
      tc.drawImage(img, ox, oy, dw, dh);
      tc.filter = 'none';
      tc.globalAlpha = 1;
      tc.globalCompositeOperation = 'destination-in';
      const tg = tc.createLinearGradient(0, 0, 0, H);
      tg.addColorStop(0.175, 'rgba(0,0,0,1)'); tg.addColorStop(0.325, 'rgba(0,0,0,0)');
      tg.addColorStop(0.675, 'rgba(0,0,0,0)'); tg.addColorStop(0.825, 'rgba(0,0,0,1)');
      tc.fillStyle = tg;
      tc.fillRect(0, 0, W, H);
      b.setTransform(1, 0, 0, 1, 0, 0);
      b.drawImage(tilt, 0, 0);
      b.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 2 · mask: the plain photo, feathered to an ellipse
      const m = setup(maskRef.current, dpr);
      m.clearRect(0, 0, W, H);
      m.drawImage(img, ox, oy, dw, dh);
      m.globalCompositeOperation = 'destination-in';
      const rx = reveal.rx * dw, ry = reveal.ry * dh;
      m.save();
      m.translate(ox + reveal.x * dw, oy + reveal.y * dh);
      m.scale(1, ry / rx);
      const g = m.createRadialGradient(0, 0, rx * 0.3, 0, 0, rx);
      g.addColorStop(0, 'rgba(0,0,0,1)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      m.fillStyle = g;
      m.fillRect(-rx, -rx, rx * 2, rx * 2);
      m.restore();
      m.globalCompositeOperation = 'source-over';

      // 3 · sample average luminance per cell (4×4 supersample per cell)
      const cols = Math.ceil(W / cell) + 1, rows = Math.ceil(H / rowStep) + 1;
      const SS = 4, kx = SS / cell, ky = SS / rowStep;
      const sc2 = document.createElement('canvas');
      sc2.width = cols * SS; sc2.height = rows * SS;
      const sx = sc2.getContext('2d', { willReadFrequently: true });
      sx.imageSmoothingQuality = 'high';
      sx.drawImage(img, ox * kx, oy * ky, dw * kx, dh * ky);
      const px = sx.getImageData(0, 0, sc2.width, sc2.height).data;

      n = cols * rows;
      base = new Float32Array(n); xs = new Float32Array(n); ys = new Float32Array(n);
      phase = new Float32Array(n); kBase = new Uint8Array(n);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let sum = 0;
          for (let yy = 0; yy < SS; yy++) {
            for (let xx = 0; xx < SS; xx++) {
              const p = ((r * SS + yy) * sc2.width + c * SS + xx) * 4;
              sum += 0.299 * px[p] + 0.587 * px[p + 1] + 0.114 * px[p + 2];
            }
          }
          const l = sum / (SS * SS) / 255;
          const i = r * cols + c;
          base[i] = Math.min(1, Math.max(0, (l - 0.5) * contrast + 0.5));
          xs[i] = c * cell + (r % 2 ? cell / 2 : 0);
          ys[i] = r * rowStep;
          phase[i] = (xs[i] * 0.8 + ys[i] * 0.55) * 0.0075;
          kBase[i] = Math.round(base[i] * (LEVELS - 1));
        }
      }

      // the resting honeycomb is baked into the static background;
      // animation frames only paint the shimmer band on the layer above
      const paths = newPaths();
      for (let i = 0; i < n; i++) if (kBase[i] > 0) addHex(paths, kBase[i], xs[i], ys[i]);
      flush(b, paths);

      fx = setup(fxRef.current, 1); // moving layer at 1x — the static honeycomb below keeps the detail
      fxDpr = 1;
      ready = true;
      draw(performance.now());
    };

    const newPaths = () => Array.from({ length: LEVELS }, () => new Path2D());
    const addHex = (paths, k, x, y) => {
      const o = offs[k], p = paths[k];
      p.moveTo(x + o[0], y + o[1]);
      p.lineTo(x + o[2], y + o[3]);
      p.lineTo(x + o[4], y + o[5]);
      p.lineTo(x + o[6], y + o[7]);
      p.lineTo(x + o[8], y + o[9]);
      p.lineTo(x + o[10], y + o[11]);
      p.closePath();
    };
    // chromatic aberration (20%): red/cyan fringes on bright hexes, under the gray fill
    const flush = (ctx, paths) => {
      const CH = 1.4, FROM = 12;
      ctx.globalAlpha = 0.55;
      ctx.translate(CH, 0);
      ctx.fillStyle = 'rgb(255,40,90)';
      for (let k = FROM; k < LEVELS; k++) ctx.fill(paths[k]);
      ctx.translate(-2 * CH, 0);
      ctx.fillStyle = 'rgb(40,200,255)';
      for (let k = FROM; k < LEVELS; k++) ctx.fill(paths[k]);
      ctx.translate(CH, 0);
      ctx.globalAlpha = 1;
      for (let k = 1; k < LEVELS; k++) {
        ctx.fillStyle = fills[k];
        ctx.fill(paths[k]);
      }
    };

    const draw = (t) => {
      if (!ready) return;
      fx.setTransform(1, 0, 0, 1, 0, 0);
      fx.clearRect(0, 0, fx.canvas.width, fx.canvas.height);
      fx.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
      if (reduced) return;
      // shimmer (speed 100, intensity 60): a diagonal highlight sweeping across
      const time = t * 0.001;
      const paths = newPaths();
      for (let i = 0; i < n; i++) {
        const band = Math.pow(0.5 + 0.5 * Math.sin(phase[i] - time * 1.9), 30);
        if (band < 0.03) continue;
        const l = base[i] + band * 0.6 * (0.25 + base[i]);
        let k = Math.round(l * (LEVELS - 1));
        if (k <= kBase[i]) continue;
        if (k >= LEVELS) k = LEVELS - 1;
        addHex(paths, k, xs[i], ys[i]);
      }
      flush(fx, paths);
      // film dust (20%)
      if (!reduced) {
        fx.fillStyle = 'rgba(255,255,255,.55)';
        for (let d = 0; d < 18; d++) {
          const x = Math.random() * W, y = Math.random() * H, w = Math.random() * 2 + 0.6;
          fx.fillRect(x, y, w, Math.random() < 0.2 ? w * 6 : w);
        }
      }
    };

    let last = 0;
    const loop = (t) => {
      raf = 0;
      if (disposed || !inView || document.hidden) return;
      if (t - last > 40) { last = t; draw(t); }
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!reduced && !raf && inView && !document.hidden) raf = requestAnimationFrame(loop); };

    img.onload = () => { if (disposed) return; layout(); start(); };
    img.src = src;

    const ro = new ResizeObserver(() => { if (img.naturalWidth) layout(); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; start(); });
    io.observe(el);
    const vis = () => start();
    document.addEventListener('visibilitychange', vis);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', vis);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, cell, contrast]);

  return (
    <div className={`ahx ${className}`} ref={host} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      <canvas ref={bgRef} className="ahx__layer" />
      <canvas ref={fxRef} className="ahx__layer ahx__fx" />
      <canvas ref={maskRef} className="ahx__layer ahx__mask" />
      <div className="ahx__layer ahx__halftone" />
    </div>
  );
}
