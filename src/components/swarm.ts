export type Point = { x: number; y: number; color: string; r: number };
type Options = { duration?: number; hold?: number; clusters?: Array<[number, number]>; spread?: number; push?: number; force?: number; burst?: number; onPhase?: (settled: boolean) => void };

const ease = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const gauss = () => Math.sqrt(-2 * Math.log(Math.random() || 1e-6)) * Math.cos(Math.random() * 6.283);

/** Points gather from loose clusters into a picture, then part around the pointer. */
export function createSwarm(
  canvas: HTMLCanvasElement,
  listenOn: HTMLElement,
  build: () => { points: Point[]; width: number; height: number },
  options: Options = {},
) {
  const { duration = 1500, hold = 350, spread = 70, push = 80, force = 1.1, burst = 0, onPhase } = options;
  let settled = false;
  const context = canvas.getContext("2d")!;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let buckets: Array<{ color: string; ids: number[] }> = [];
  let pts: Point[] = [];
  let sx = new Float32Array(), sy = sx, ox = sx, oy = sx, vx = sx, vy = sx, wait = sx;
  let width = 0, height = 0, start = 0, request = 0, last = 0;
  let pointer: { x: number; y: number } | null = null;
  let visible = true;

  function setup(animate: boolean) {
    const built = build();
    ({ width, height } = built);
    pts = built.points;
    const n = pts.length;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    [sx, sy, ox, oy, vx, vy, wait] = Array.from({ length: 7 }, () => new Float32Array(n));
    const clusters = options.clusters ?? [[0.2, 0.3], [0.5, 0.75], [0.8, 0.35]];
    const byColor = new Map<string, number[]>();
    pts.forEach((p, i) => {
      const [cx, cy] = clusters[i % clusters.length];
      sx[i] = cx * width + gauss() * spread;
      sy[i] = cy * height + gauss() * spread;
      wait[i] = (p.x / width) * 450 + Math.random() * 250;
      if (!byColor.has(p.color)) byColor.set(p.color, []);
      byColor.get(p.color)!.push(i);
    });
    buckets = [...byColor].map(([color, ids]) => ({ color, ids }));
    start = animate && !still ? performance.now() + hold + burst : -1e9;
    settled = start < 0;
    onPhase?.(settled);
    play();
  }

  function frame(now: number) {
    request = 0;
    const dt = Math.min(2.5, (now - last) / 16.67 || 1);
    last = now;
    let busy = now < start + duration + 800;
    if (!settled && now > start + duration + 700) { settled = true; onPhase?.(true); }
    // Burst: the finished picture first breaks into clusters, then gathers again.
    const out = burst ? Math.min(1, Math.max(0, (now - (start - hold - burst)) / burst)) : 1;
    const away = out < 0.5 ? 4 * out ** 3 : 1 - (-2 * out + 2) ** 3 / 2;
    context.clearRect(0, 0, width, height);
    for (const { color, ids } of buckets) {
      context.fillStyle = color;
      context.beginPath();
      for (const i of ids) {
        const p = pts[i];
        const t = ease(Math.max(0, (now - start - wait[i]) / duration));
        const reach = now < start ? 1 - away : t;
        const bx = sx[i] + (p.x - sx[i]) * reach;
        const by = sy[i] + (p.y - sy[i]) * reach;
        if (pointer) {
          const dx = bx + ox[i] - pointer.x;
          const dy = by + oy[i] - pointer.y;
          const d = Math.hypot(dx, dy) || 1;
          if (d < push) {
            const f = (1 - d / push) * force * dt;
            vx[i] += (dx / d) * f;
            vy[i] += (dy / d) * f;
          }
        }
        if (ox[i] || oy[i] || vx[i] || vy[i]) {
          vx[i] = (vx[i] - ox[i] * 0.045 * dt) * Math.pow(0.84, dt);
          vy[i] = (vy[i] - oy[i] * 0.045 * dt) * Math.pow(0.84, dt);
          ox[i] += vx[i] * dt;
          oy[i] += vy[i] * dt;
          if (Math.abs(ox[i]) + Math.abs(oy[i]) + Math.abs(vx[i]) + Math.abs(vy[i]) < 0.05) ox[i] = oy[i] = vx[i] = vy[i] = 0;
          else busy = true;
        }
        const x = bx + ox[i];
        const y = by + oy[i];
        context.moveTo(x + p.r, y);
        context.arc(x, y, p.r, 0, 6.283);
      }
      context.fill();
    }
    if (busy && visible) request = requestAnimationFrame(frame);
  }
  function play() {
    if (request) return;
    last = performance.now();
    request = requestAnimationFrame(frame);
  }
  function move(event: PointerEvent) {
    if (still) return;
    const box = canvas.getBoundingClientRect();
    pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
    play();
  }
  function leave() {
    pointer = null;
    play();
  }
  const resize = new ResizeObserver(() => {
    if (canvas.clientWidth !== Math.round(width) || canvas.clientHeight !== Math.round(height)) setup(false);
  });
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) play();
  });
  setup(true);
  resize.observe(canvas);
  seen.observe(canvas);
  listenOn.addEventListener("pointermove", move);
  listenOn.addEventListener("pointerdown", move);
  listenOn.addEventListener("pointerleave", leave);
  listenOn.addEventListener("pointercancel", leave);
  const stop = () => {
    cancelAnimationFrame(request);
    resize.disconnect();
    seen.disconnect();
    listenOn.removeEventListener("pointermove", move);
    listenOn.removeEventListener("pointerdown", move);
    listenOn.removeEventListener("pointerleave", leave);
    listenOn.removeEventListener("pointercancel", leave);
  };
  return Object.assign(stop, { replay: () => { if (settled && !still) setup(true); } });
}
