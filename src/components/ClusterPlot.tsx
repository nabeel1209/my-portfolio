"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Point = { x: number; y: number; group: number };
type Centre = { x: number; y: number; drawnX: number; drawnY: number };
type Spot = { x: number; y: number };

const INK = "19, 15, 32";
const LIGHT = "#f8fafc";
const GROUP_CHOICES = [2, 3, 4, 5];
const MAX_POINTS = 260;
const STEP_MS = 420;

const clamp = (value: number) => Math.min(0.97, Math.max(0.03, value));

function gaussian() {
  const u = 1 - Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * Math.random());
}

/** A fresh sample: `count` loose clouds, placed apart from each other. */
function makePoints(count: number): Point[] {
  const clouds: Spot[] = [];
  let tries = 0;
  while (clouds.length < count && tries++ < 400) {
    const spot = { x: 0.16 + Math.random() * 0.68, y: 0.18 + Math.random() * 0.64 };
    if (clouds.every((c) => Math.hypot(c.x - spot.x, c.y - spot.y) > 0.34)) {
      clouds.push(spot);
    }
  }
  return clouds.flatMap((cloud) =>
    Array.from({ length: Math.round(84 / clouds.length) }, () => ({
      x: clamp(cloud.x + gaussian() * 0.065),
      y: clamp(cloud.y + gaussian() * 0.085),
      group: -1,
    })),
  );
}

/** The part of the plot nearer to centre `index` than to any other centre. */
function regionOf(index: number, spots: Spot[], width: number, height: number) {
  let shape: Spot[] = [
    { x: 0, y: 0 },
    { x: width, y: 0 },
    { x: width, y: height },
    { x: 0, y: height },
  ];
  const own = spots[index];
  spots.forEach((other, j) => {
    if (j === index) return;
    const nx = other.x - own.x;
    const ny = other.y - own.y;
    const limit = (other.x ** 2 + other.y ** 2 - own.x ** 2 - own.y ** 2) / 2;
    const side = (p: Spot) => p.x * nx + p.y * ny - limit;
    const next: Spot[] = [];
    shape.forEach((a, i) => {
      const b = shape[(i + 1) % shape.length];
      const da = side(a);
      const db = side(b);
      if (da <= 0) next.push(a);
      if (da < 0 !== db < 0 && da !== db) {
        const t = da / (da - db);
        next.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
      }
    });
    shape = next;
  });
  return shape;
}

/** Groups differ by marker shape, so the plot never relies on colour. */
function drawMarker(c: CanvasRenderingContext2D, x: number, y: number, group: number) {
  c.beginPath();
  if (group === 1) {
    c.arc(x, y, 3.6, 0, Math.PI * 2);
    c.stroke();
  } else if (group === 2) {
    c.rect(x - 3.4, y - 3.4, 6.8, 6.8);
    c.fill();
  } else if (group === 3) {
    c.moveTo(x, y - 4.8);
    c.lineTo(x + 4.6, y + 3.4);
    c.lineTo(x - 4.6, y + 3.4);
    c.closePath();
    c.stroke();
  } else if (group === 4) {
    c.moveTo(x - 4, y);
    c.lineTo(x + 4, y);
    c.moveTo(x, y - 4);
    c.lineTo(x, y + 4);
    c.stroke();
  } else {
    c.arc(x, y, group === 0 ? 4 : 2.6, 0, Math.PI * 2);
    c.fill();
  }
}

export function ClusterPlot() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const world = useRef({
    points: [] as Point[],
    centres: [] as Centre[],
    width: 0,
    height: 0,
    steps: 0,
    settled: true,
    lastStep: 0,
    request: 0,
    visible: false,
    still: false,
  });
  const [groups, setGroups] = useState(3);
  const [summary, setSummary] = useState({ points: 0, groups: 3, steps: 0, settled: false });

  const draw = useCallback(() => {
    const w = world.current;
    const c = canvas.current?.getContext("2d");
    if (!c || !w.width) return;
    const { width, height } = w;
    c.clearRect(0, 0, width, height);
    const spots = w.centres.map((m) => ({ x: m.drawnX * width, y: m.drawnY * height }));

    spots.forEach((_, i) => {
      const shape = regionOf(i, spots, width, height);
      if (shape.length < 3) return;
      c.beginPath();
      shape.forEach((p, j) => (j ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)));
      c.closePath();
      c.fillStyle = `rgba(${INK}, ${[0, 0.09, 0.045, 0.13, 0.07][i % 5]})`;
      c.fill();
      c.strokeStyle = `rgba(${INK}, 0.55)`;
      c.lineWidth = 1.25;
      c.stroke();
    });

    c.lineWidth = 1;
    c.strokeStyle = `rgba(${INK}, 0.26)`;
    c.beginPath();
    for (const p of w.points) {
      const spot = spots[p.group];
      if (!spot) continue;
      c.moveTo(spot.x, spot.y);
      c.lineTo(p.x * width, p.y * height);
    }
    c.stroke();

    c.fillStyle = `rgb(${INK})`;
    c.strokeStyle = `rgb(${INK})`;
    c.lineWidth = 1.7;
    for (const p of w.points) drawMarker(c, p.x * width, p.y * height, p.group);

    c.lineWidth = 2;
    for (const spot of spots) {
      c.beginPath();
      c.arc(spot.x, spot.y, 9, 0, Math.PI * 2);
      c.fillStyle = LIGHT;
      c.fill();
      c.stroke();
    }
  }, []);

  /** One round of k-means: assign every point, then move every centre. */
  const step = useCallback(() => {
    const w = world.current;
    let moved = false;
    for (const p of w.points) {
      let best = -1;
      let nearest = Infinity;
      w.centres.forEach((m, i) => {
        const d = ((p.x - m.x) * w.width) ** 2 + ((p.y - m.y) * w.height) ** 2;
        if (d < nearest) {
          nearest = d;
          best = i;
        }
      });
      if (best !== p.group) moved = true;
      p.group = best;
    }
    w.centres.forEach((m, i) => {
      const own = w.points.filter((p) => p.group === i);
      if (!own.length) return;
      m.x = own.reduce((sum, p) => sum + p.x, 0) / own.length;
      m.y = own.reduce((sum, p) => sum + p.y, 0) / own.length;
    });
    if (moved) w.steps += 1;
    else w.settled = true;
  }, []);

  const report = useCallback(() => {
    const w = world.current;
    setSummary({
      points: w.points.length,
      groups: w.centres.length,
      steps: w.steps,
      settled: w.settled,
    });
  }, []);

  const wake = useCallback(() => {
    const w = world.current;
    if (!w.width || !w.visible || w.request) return;
    if (w.still) {
      while (!w.settled) step();
      for (const m of w.centres) {
        m.drawnX = m.x;
        m.drawnY = m.y;
      }
      draw();
      report();
      return;
    }
    let before = performance.now();
    const tick = (now: number) => {
      w.request = 0;
      // Eased by elapsed time, so speed does not depend on the frame rate.
      const ease = 1 - Math.exp(-Math.max(0, now - before) / 115);
      before = now;
      if (!w.visible) return;
      if (!w.settled && now - w.lastStep > STEP_MS) {
        w.lastStep = now;
        step();
        report();
      }
      let gap = 0;
      for (const m of w.centres) {
        m.drawnX += (m.x - m.drawnX) * ease;
        m.drawnY += (m.y - m.drawnY) * ease;
        gap = Math.max(gap, Math.abs(m.x - m.drawnX), Math.abs(m.y - m.drawnY));
      }
      draw();
      if (!w.settled || gap > 0.0005) w.request = requestAnimationFrame(tick);
    };
    w.request = requestAnimationFrame(tick);
  }, [draw, report, step]);

  /** Pick well-spread starting centres (k-means++), then let the rounds run. */
  const restart = useCallback(
    (count: number) => {
      const w = world.current;
      const chosen: Spot[] = [];
      while (chosen.length < count && w.points.length) {
        const weights = w.points.map((p) =>
          chosen.length
            ? Math.min(...chosen.map((s) => (p.x - s.x) ** 2 + (p.y - s.y) ** 2))
            : 1,
        );
        let pick = Math.random() * weights.reduce((a, b) => a + b, 0);
        const index = weights.findIndex((weight) => (pick -= weight) <= 0);
        const { x, y } = w.points[Math.max(0, index)];
        chosen.push({ x, y });
      }
      w.centres = chosen.map((spot, i) => ({
        ...spot,
        drawnX: w.centres[i]?.drawnX ?? 0.5 + (i - 1) * 0.01,
        drawnY: w.centres[i]?.drawnY ?? 0.5,
      }));
      for (const p of w.points) p.group = -1;
      w.steps = 0;
      w.settled = false;
      w.lastStep = performance.now();
      report();
      wake();
    },
    [report, wake],
  );

  const add = useCallback(
    (spots: Spot[]) => {
      const w = world.current;
      w.points.push(...spots.map((s) => ({ x: clamp(s.x), y: clamp(s.y), group: -1 })));
      if (w.points.length > MAX_POINTS) w.points.splice(0, w.points.length - MAX_POINTS);
      w.steps = 0;
      w.settled = false;
      wake();
    },
    [wake],
  );

  useEffect(() => {
    const surface = canvas.current;
    const w = world.current;
    if (!surface) return;
    w.still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // The raw points are there from the start; grouping waits until it is seen.
    if (!w.points.length) w.points = makePoints(3);
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      w.width = surface.clientWidth;
      w.height = surface.clientHeight;
      surface.width = Math.round(w.width * ratio);
      surface.height = Math.round(w.height * ratio);
      surface.getContext("2d")?.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    resize.observe(surface);

    const seen = new IntersectionObserver(
      ([entry]) => {
        w.visible = entry.isIntersecting;
        if (!w.visible) return;
        if (w.centres.length) wake();
        else restart(3);
      },
      { threshold: 0.35 },
    );
    seen.observe(surface);

    // Mouse: press or drag to add. Touch uses click, so scrolling adds nothing.
    let last: Spot | null = null;
    const place = (event: MouseEvent) => {
      const box = surface.getBoundingClientRect();
      add([
        {
          x: (event.clientX - box.left) / box.width,
          y: (event.clientY - box.top) / box.height,
        },
      ]);
      last = { x: event.clientX, y: event.clientY };
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button === 0) place(event);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.buttons & 1) || !last) return;
      if (Math.hypot(event.clientX - last.x, event.clientY - last.y) > 16) place(event);
    };
    const onClick = (event: MouseEvent) => {
      if ((event as PointerEvent).pointerType !== "mouse") place(event);
    };
    surface.addEventListener("pointerdown", onDown);
    surface.addEventListener("pointermove", onMove);
    surface.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(w.request);
      w.request = 0;
      resize.disconnect();
      seen.disconnect();
      surface.removeEventListener("pointerdown", onDown);
      surface.removeEventListener("pointermove", onMove);
      surface.removeEventListener("click", onClick);
    };
  }, [add, draw, restart, wake]);

  const outcome = summary.settled
    ? `${summary.points} points in ${summary.groups} groups, settled in ${summary.steps} ${summary.steps === 1 ? "step" : "steps"}.`
    : "Grouping the points…";

  return (
    <div className="cluster">
      <canvas
        ref={canvas}
        className="cluster-canvas"
        role="img"
        aria-label={`Scatter plot grouped by k-means. ${outcome}`}
      />
      <div className="cluster-panel">
        <p className="cluster-hint">
          This is k-means, running in your browser. Click or tap the plot to add data.
        </p>
        <div className="cluster-controls">
          <div className="cluster-groups" role="group" aria-label="Number of groups">
            <span aria-hidden="true">Groups</span>
            {GROUP_CHOICES.map((count) => (
              <button
                key={count}
                type="button"
                aria-label={`${count} groups`}
                aria-pressed={groups === count}
                onClick={() => {
                  setGroups(count);
                  restart(count);
                }}
              >
                {count}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="cluster-action"
            onClick={() => {
              const x = 0.12 + Math.random() * 0.76;
              const y = 0.14 + Math.random() * 0.72;
              add(
                Array.from({ length: 10 }, () => ({
                  x: x + gaussian() * 0.05,
                  y: y + gaussian() * 0.07,
                })),
              );
            }}
          >
            Add 10 points
          </button>
          <button
            type="button"
            className="cluster-action"
            onClick={() => {
              world.current.points = makePoints(groups);
              restart(groups);
            }}
          >
            New data
          </button>
        </div>
        <p className="cluster-status" role="status">
          {outcome}
        </p>
      </div>
    </div>
  );
}
