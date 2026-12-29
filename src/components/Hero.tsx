"use client";

import { ArrowDown, Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { createSwarm, Point } from "@/components/swarm";
import { portfolio } from "@/data/portfolio";

const cutout = new URL("../../public/images/nabeel-cutout.webp", import.meta.url).href;
const soften = (value: number) => Math.min(255, Math.round(value / 14) * 14);

/** Reads the illustration as a grid of colored points, placed exactly over it. */
function samplePortrait(
  image: HTMLImageElement,
  figure: HTMLElement,
  canvas: HTMLCanvasElement,
) {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const frame = canvas.getBoundingClientRect();
  const box = figure.getBoundingClientRect();
  const cells = Math.floor(Math.min(118, box.width / 4.2));
  const step = box.width / cells;
  const small = document.createElement("canvas");
  small.width = small.height = cells;
  const reader = small.getContext("2d", { willReadFrequently: true })!;
  reader.imageSmoothingQuality = "high";
  reader.drawImage(image, 0, 0, cells, cells);
  const { data } = reader.getImageData(0, 0, cells, cells);
  const points: Point[] = [];
  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      const i = (row * cells + col) * 4;
      // Only fully opaque samples, so no point shows past the outline.
      if (data[i + 3] < 250) continue;
      const x = box.left - frame.left + (col + 0.5) * step;
      const y = box.top - frame.top + (row + 0.5) * step;
      if (y > height + step || x > width + step) continue;
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]].map(soften);
      points.push({ x, y, color: `rgb(${r} ${g} ${b})`, r: step * 0.44 });
    }
  }
  return { points, width, height };
}

/**
 * The title on the portrait's own teal ground. On load the illustration breaks
 * into three clusters of points and gathers again; the pointer opens it to show
 * the points underneath, and a click replays the motion.
 */
export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = stage.current!;
    const art = figure.current!;
    const surface = canvas.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let swarm: ReturnType<typeof createSwarm> | undefined;
    const listeners = new AbortController();
    const { signal } = listeners;

    function track(event: PointerEvent) {
      const box = art.getBoundingClientRect();
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      art.style.setProperty("--mx", `${x}px`);
      art.style.setProperty("--my", `${y}px`);
      art.classList.toggle("is-open", x > 0 && y > 0 && x < box.width && y < box.height);
    }
    const close = () => art.classList.remove("is-open");

    // The picture already on the page, so it is not downloaded a second time.
    const image = art.querySelector("img")!;
    image
      .decode()
      .then(() => {
        if (signal.aborted) return;
        const wide = matchMedia("(min-width: 37.5em)").matches;
        swarm = createSwarm(surface, host, () => samplePortrait(image, art, surface), {
          clusters: wide
            ? [[0.55, 0.74], [0.72, 0.26], [0.9, 0.62]]
            : [[0.24, 0.8], [0.74, 0.72], [0.5, 0.92]],
          spread: wide ? Math.min(62, surface.clientWidth / 20) : 32,
          burst: 900,
          hold: 450,
          duration: 1600,
          push: 100,
          force: 0.9,
          onPhase: (settled) => art.classList.toggle("is-points", !settled),
        });
        host.addEventListener("pointermove", track, { signal });
        host.addEventListener("pointerdown", track, { signal });
        host.addEventListener("pointerleave", close, { signal });
        host.addEventListener("pointercancel", close, { signal });
        art.addEventListener("click", () => swarm?.replay(), { signal });
      })
      // Without the points the illustration simply stays as it is.
      .catch(() => art.classList.remove("is-points"));

    return () => {
      listeners.abort();
      swarm?.();
      art.classList.remove("is-points", "is-open");
    };
  }, []);

  return (
    <div className="hero-stage" ref={stage}>
      <canvas ref={canvas} className="hero-points" aria-hidden="true" />
      <div className="hero-figure" ref={figure}>
        <Image
          src={cutout}
          alt={`Illustrated portrait of ${portfolio.name}`}
          fill
          priority
          sizes="(min-width: 900px) 760px, (min-width: 600px) 70vw, 112vw"
        />
      </div>
      <div className="container hero-copy">
        <h1 id="hero-title">
          {portfolio.roleLines[0]}
          <br />
          <span className="hero-amp">&</span> {portfolio.roleLines[1]}
          <br />
          {portfolio.roleLines[2]}
        </h1>
        <p>{portfolio.summary}</p>
        <div className="hero-actions">
          <a className="text-link" href="#work">
            <span className="circle-icon">
              <ArrowDown size={19} />
            </span>{" "}
            A selection of my work
          </a>
          <a className="text-link" href={portfolio.cv} download>
            Download CV <Download size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
