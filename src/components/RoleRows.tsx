"use client";

import Image from "next/image";
import { PointerEvent, ReactNode, useEffect, useRef, useState } from "react";
import { education, projects, roles, teachingCourses } from "@/data/work";

// Three small groups of points, echoing the k-means panel further down.
const groups = [
  { x: 24, y: 60, fill: "#130f20" },
  { x: 50, y: 26, fill: "#f8fafc" },
  { x: 77, y: 57, fill: "#f3dcbd" },
];
const points = groups.flatMap(({ x, y, fill }, group) =>
  Array.from({ length: 15 }, (_, i) => {
    const angle = i * 2.4 + group;
    const reach = 4.1 * Math.sqrt(i);
    return {
      key: `${group}-${i}`,
      cx: (x + Math.cos(angle) * reach).toFixed(1),
      cy: (y + Math.sin(angle) * reach).toFixed(1),
      fill,
    };
  }),
);

const shots = ["Sehanta", "UI Women in Business", "Colony Garden"].flatMap(
  (title) => projects.find((project) => project.title === title) ?? [],
);

const pictures: Record<string, ReactNode> = {
  student: (
    <Image
      className="role-logo"
      src={education.logo}
      alt=""
      width={200}
      height={200}
      sizes="(min-width: 900px) 170px, (min-width: 600px) 18vw, 42vw"
    />
  ),
  data: (
    <svg viewBox="0 0 100 80">
      {points.map(({ key, ...point }) => (
        <circle key={key} r="2" {...point} />
      ))}
    </svg>
  ),
  software: shots.map((project, i) => (
    <span className="role-shot" key={project.title} style={{ animationDelay: `${i * 1.3}s` }}>
      <Image src={project.image} alt="" fill sizes="(min-width: 600px) 370px, 80vw" />
    </span>
  )),
  teaching: (
    <ul>
      {teachingCourses.map((course) => (
        <li key={course.name}>{course.name}</li>
      ))}
    </ul>
  ),
};

/** Four roles. With a mouse, the row under the pointer opens; on touch, all are open. */
export function RoleRows() {
  const list = useRef<HTMLUListElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const wake = useRef(() => {});
  const current = useRef(1);
  const [active, setActive] = useState(1);

  const open = (index: number) => {
    current.current = index;
    setActive(index);
    wake.current();
  };

  const enter = (index: number, event: PointerEvent<HTMLLIElement>) => {
    const row = event.currentTarget;
    const box = row.getBoundingClientRect();
    // The color fills from the side the pointer came in.
    row.style.setProperty("--from", event.clientY < box.top + box.height / 2 ? "0%" : "100%");
    open(index);
  };

  // The card stays on the right, follows the open row, and leans toward the pointer.
  useEffect(() => {
    const host = list.current;
    const float = card.current;
    if (!host || !float) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const control = new AbortController();
    const { signal } = control;
    let x = 0;
    let y = -1;
    let tilt = 0;
    let lean = 0;
    let awakeUntil = 0;
    let request = 0;

    const frame = (time: number) => {
      request = 0;
      const half = float.offsetHeight / 2;
      if (!half) return;
      const box = host.getBoundingClientRect();
      const row = host.children[current.current].getBoundingClientRect();
      const middle = row.top - box.top + row.height / 2;
      const target = Math.max(half + 24, Math.min(box.height - half - 24, middle));
      const ease = still || y < 0 ? 1 : 0.12;
      const pull = target - y;
      x += (lean - x) * ease;
      y += pull * ease;
      const turn = still || ease === 1 ? 0 : Math.max(-9, Math.min(9, pull * 0.05 + lean * 0.05));
      tilt += (turn - tilt) * 0.15;
      float.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translateY(-50%) rotate(${tilt.toFixed(2)}deg)`;
      const settled =
        Math.abs(target - y) < 0.2 && Math.abs(lean - x) < 0.2 && Math.abs(turn - tilt) < 0.02;
      if (!settled || time < awakeUntil) request = requestAnimationFrame(frame);
    };
    wake.current = () => {
      // Rows take half a second to open, so keep following for that long.
      awakeUntil = performance.now() + 700;
      request ||= requestAnimationFrame(frame);
    };

    host.addEventListener(
      "pointermove",
      (event) => {
        const box = host.getBoundingClientRect();
        lean = still ? 0 : ((event.clientX - box.left) / box.width - 0.5) * 44;
        wake.current();
      },
      { signal },
    );
    host.addEventListener(
      "pointerleave",
      () => {
        lean = 0;
        wake.current();
      },
      { signal },
    );
    const resize = new ResizeObserver(() => wake.current());
    resize.observe(host);
    return () => {
      control.abort();
      resize.disconnect();
      cancelAnimationFrame(request);
      wake.current = () => {};
    };
  }, []);

  return (
    <ul className="role-rows" ref={list}>
      {roles.map((role, index) => (
        <li
          key={role.id}
          className={`role-row role-${role.id}${active === index ? " is-open" : ""}`}
          onPointerEnter={(event) => enter(index, event)}
        >
          <a className="container" href={role.href} onFocus={() => open(index)}>
            <h3>{role.title}</h3>
            <span className="role-fold">
              <span className="role-note">
                <span>{role.text}</span>
                <b>{role.link}</b>
              </span>
            </span>
            <span className={`role-card role-inline role-${role.id}`} aria-hidden="true">
              {pictures[role.id]}
            </span>
          </a>
        </li>
      ))}
      <li className="role-float" aria-hidden="true">
        <div ref={card} className="role-hold">
          {roles.map((role, index) => (
            <span
              key={role.id}
              className={`role-card role-${role.id}${active === index ? " is-open" : ""}`}
            >
              {pictures[role.id]}
            </span>
          ))}
        </div>
      </li>
    </ul>
  );
}
