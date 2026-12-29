"use client";

import Image from "next/image";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/work";

const HEADER = 76;
const isStacked = () => !matchMedia("(min-width: 56.25em)").matches;

/**
 * Stacked strips: the panel closing above would throw the tapped strip up the screen.
 * This keeps it under the finger, or lifts it just enough to show its whole panel.
 */
function hold(strip: HTMLElement) {
  const button = strip.querySelector("button")!;
  const panel = strip.querySelector(".spine-panel > div")!;
  const from = button.getBoundingClientRect().top;
  const full = button.offsetHeight + panel.scrollHeight;
  const to = Math.max(HEADER + 12, Math.min(from, innerHeight - full - 16));
  const time = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 560;
  const start = performance.now();
  const control = new AbortController();
  const stop = { signal: control.signal, once: true, passive: true };
  addEventListener("wheel", () => control.abort(), stop);
  addEventListener("touchmove", () => control.abort(), stop);

  const frame = (now: number) => {
    if (control.signal.aborted) return;
    const part = time ? Math.min(1, Math.max(0, (now - start) / time)) : 1;
    const place = from + (to - from) * (1 - (1 - part) ** 4);
    scrollBy({ top: button.getBoundingClientRect().top - place, behavior: "instant" });
    if (part < 1) requestAnimationFrame(frame);
    else control.abort();
  };
  requestAnimationFrame(frame);
}

/** Every project is a strip in its own color; the one in use opens to its screenshot. */
export function ProjectSpines() {
  const [open, setOpen] = useState(0);
  const delay = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(delay.current), []);

  const show = (index: number, button: HTMLElement) => {
    if (index === open) return;
    if (isStacked()) hold(button.parentElement!);
    setOpen(index);
  };

  return (
    <div className="spines">
      <ul>
        {projects.map((project, index) => {
          const isOpen = index === open;
          const linkLabel = project.linkLabel || "Visit site";
          return (
            <li
              key={project.title}
              className={isOpen ? "is-open" : ""}
              style={
                {
                  "--field": project.color,
                  "--ink": project.ink,
                } as CSSProperties
              }
              onPointerEnter={(event) => {
                // A short delay, so crossing the row does not open every strip.
                if (event.pointerType === "mouse" && !isStacked()) {
                  delay.current = setTimeout(() => setOpen(index), 90);
                }
              }}
              onPointerLeave={() => clearTimeout(delay.current)}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                // One project is always open, so its own button cannot close it.
                aria-disabled={isOpen}
                aria-controls={`project-${index}`}
                onClick={(event) => show(index, event.currentTarget)}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) {
                    show(index, event.currentTarget);
                  }
                }}
              >
                {project.title}
              </button>
              <div className="spine-panel" id={`project-${index}`}>
                <div>
                  <div className="spine-shot">
                    <Image
                      src={project.image}
                      alt={`${project.title} website screenshot`}
                      fill
                      sizes="(min-width: 900px) 760px, 90vw"
                    />
                  </div>
                  <div className="spine-text">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <span>{project.tech.join(" · ")}</span>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title}: ${linkLabel.toLowerCase()} (opens in a new tab)`}
                    >
                      {linkLabel} <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
