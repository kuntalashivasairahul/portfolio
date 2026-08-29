import { useEffect, useRef } from "react";

/* The hero portrait is drawn as a field of points sampled from the photograph's own
   pixels — each point keeps the colour of the pixel it came from, so the only colour on
   the page comes out of the image rather than out of a palette.

   Canvas 2D rather than three.js on purpose: for a point cloud the 3D pipeline buys
   nothing that a per-point depth value can't fake, and it would cost ~150kB gzipped
   against a 64kB page. */

const SAMPLE_WIDTH = 640; // resolution the photograph is read at
const MAX_POINTS = 70000;
const ASSEMBLE_MS = 1700;
const DPR_CAP = 2; // 1.75 rendered below native resolution on standard retina screens, reading as soft
const LEAN_PX = 16; // how far the nearest points travel with the cursor
const LEAN_EASE = 0.055; // lower is heavier; the field should lag the cursor, not track it

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const clamp01 = (v: number) => clamp(v, 0, 1);

type Point = {
  hx: number; // home position, 0..1 inside the sampled box
  hy: number;
  ax: number; // where it flies in from, same space
  ay: number;
  rgb: number; // packed 0x00BBGGRR, ready to OR an alpha byte onto
  a: number; // 0..255
  z: number; // 0 far, 1 near
  phase: number;
};

function samplePoints(img: HTMLImageElement) {
  const w = SAMPLE_WIDTH;
  const h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const octx = off.getContext("2d", { willReadFrequently: true });
  if (!octx) return { points: [] as Point[], aspect: h / w };
  octx.drawImage(img, 0, 0, w, h);
  const { data } = octx.getImageData(0, 0, w, h);

  const points: Point[] = [];
  for (let y = 0; y < h; y++) {
    /* The crop ends on a hard horizontal edge of jacket. Thinning the last fifth stops
       the points from cutting off in a straight line across the page. */
    const bottomFade = Math.min(1, (1 - y / h) / 0.2);
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      /* The studio backdrop is not black, it is a dark grey vignette that is brighter
         than his hair — so a flat cutoff would keep the backdrop and lose the head.
         Ramping instead puts the backdrop at zero, leaves hair sparse but present, and
         takes lit skin and tweed to solid. */
      const ramp = Math.min(1, (luma - 28) / 90);
      if (ramp <= 0.04) continue;

      /* Brightness sets how densely an area is sampled; the frame fades multiply that
         density down to nothing. They have to stay separate factors — folding them into
         one weight behind a probability floor keeps the edge dense and then stops it
         dead in a straight line. */
      const edgeFade = Math.min(1, Math.min(x, w - 1 - x) / (w * 0.1));
      const fade = bottomFade * edgeFade;
      const density = (0.45 + 0.55 * ramp) * fade;
      if (density <= 0.02) continue;
      if (Math.random() > density) continue;

      const angle = Math.random() * Math.PI * 2;
      const radius = 0.45 + Math.random() * 0.55;
      points.push({
        hx: x / w,
        hy: y / h,
        ax: 0.5 + Math.cos(angle) * radius,
        ay: 0.5 + Math.sin(angle) * radius * 0.9,
        rgb: (b << 16) | (g << 8) | r,
        a: Math.round((40 + 215 * ramp) * fade),
        z: Math.random(),
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  // Shuffle before capping so the cut isn't biased toward the top of the frame.
  for (let i = points.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j], points[i]];
  }
  return { points: points.slice(0, MAX_POINTS), aspect: h / w };
}

export default function PortraitField({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let points: Point[] = [];
    let aspect = 1;
    let frame = 0;
    let startedAt = 0;
    let onScreen = true;
    let width = 0;
    let height = 0;
    let buffer: ImageData | null = null;
    let pixels: Uint32Array | null = null;
    let aimX = 0; // where the cursor wants the field, -1..1
    let aimY = 0;
    let leanX = 0; // where it actually is, chasing the aim
    let leanY = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      width = Math.round(rect.width * dpr);
      height = Math.round(rect.height * dpr);
      canvas.width = width;
      canvas.height = height;
      buffer = ctx.createImageData(width, height);
      pixels = new Uint32Array(buffer.data.buffer);
    };

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

    const draw = (now: number) => {
      if (!pixels || !buffer || points.length === 0) return;

      if (startedAt === 0) startedAt = now;
      const progress = reduced ? 1 : Math.min(1, (now - startedAt) / ASSEMBLE_MS);

      /* Scrolling past the hero runs the assembly backwards: the same scatter targets the
         points flew in from are where they return to, so the face comes apart the way it
         came together rather than just fading out. */
      const rect = canvas.getBoundingClientRect();
      /* Squared, because the return trip is violently sensitive near the start — the
         scatter targets sit up to a full frame away, so a linear ramp has the face in
         pieces after a flick of the wheel. */
      const scrolled = reduced ? 0 : clamp01(-rect.top / (rect.height * 0.7));
      const dissolve = scrolled * scrolled;
      const e = easeOut(progress) * (1 - dissolve);

      leanX += (aimX - leanX) * LEAN_EASE;
      leanY += (aimY - leanY) * LEAN_EASE;

      // Fit the sampled frame inside the canvas without distorting it.
      let boxW = width;
      let boxH = width * aspect;
      if (boxH > height) {
        boxH = height;
        boxW = height / aspect;
      }
      const originX = (width - boxW) / 2;
      const originY = (height - boxH) / 2;

      pixels.fill(0);
      const t = now * 0.0003;
      const alphaIn = (0.25 + 0.75 * easeOut(progress)) * (1 - dissolve);

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        /* Parallax scales with depth, so the near points slide further than the far ones
           and the field reads as a slab of space rather than a flat sheet. */
        const depth = 0.35 + p.z;
        // Idle wobble amplitude cut roughly in half — at the old scale every point was in
        // constant motion, which read as blur rather than life. Cursor parallax (leanX/leanY)
        // is untouched, so the field still tracks the mouse.
        const driftX = Math.sin(t + p.phase) * (0.35 + p.z * 0.9) * e + leanX * depth * LEAN_PX;
        const driftY = Math.cos(t * 0.85 + p.phase) * (0.3 + p.z * 0.7) * e + leanY * depth * LEAN_PX * 0.6;
        const nx = p.ax + (p.hx - p.ax) * e;
        const ny = p.ay + (p.hy - p.ay) * e;
        const x = (originX + nx * boxW + driftX) | 0;
        const y = (originY + ny * boxH + driftY) | 0;
        if (x < 0 || y < 0 || x >= width || y >= height) continue;

        const packed = (((p.a * alphaIn) | 0) << 24) | p.rgb;
        const at = y * width + x;
        pixels[at] = packed;
        /* Every point gets a 2x2 body: at this density a 1px dot is thinner than the gap
           between sampled columns, so the face reads as static instead of a solid surface. */
        if (p.z > 0.15) {
          if (x + 1 < width) pixels[at + 1] = packed;
          if (y + 1 < height) {
            pixels[at + width] = packed;
            if (x + 1 < width) pixels[at + width + 1] = packed;
          }
        }
      }

      ctx.putImageData(buffer, 0, 0);
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame !== 0 || points.length === 0) return;
      if (reduced) {
        draw(performance.now());
        return;
      }
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (frame === 0) return;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const observer = new ResizeObserver(() => {
      resize();
      if (reduced) draw(performance.now());
    });
    observer.observe(canvas);

    /* Touch has no hover, and a listener that never fires would still cost a wake-up on
       every scroll-driven pointer event. */
    const fine = window.matchMedia("(pointer: fine)").matches && !reduced;
    const onPointer = (ev: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      aimX = clamp(((ev.clientX - box.left) / box.width - 0.5) * 2, -1, 1);
      aimY = clamp(((ev.clientY - box.top) / box.height - 0.5) * 2, -1, 1);
    };
    if (fine) window.addEventListener("pointermove", onPointer, { passive: true });

    // Nothing below the fold should be paying for an animation it can't see.
    const visibility = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) start();
        else stop();
      },
      { threshold: 0 },
    );
    visibility.observe(canvas);

    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      const sampled = samplePoints(img);
      points = sampled.points;
      aspect = sampled.aspect;
      resize();
      if (onScreen) start();
    };
    img.src = src;

    return () => {
      stop();
      if (fine) window.removeEventListener("pointermove", onPointer);
      observer.disconnect();
      visibility.disconnect();
      img.onload = null;
    };
  }, [src]);

  return <canvas ref={canvasRef} role="img" aria-label={alt} className={className} />;
}
