"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { education, Experience, experiences } from "@/data/work";

/** The first roles get a large stop with details; the rest are one short line each. */
const MAIN_ROLES = 5;

function Details({ job }: { job: Experience }) {
  return (
    <div className="journey-details">
      {job.points && (
        <ul className="journey-points">
          {job.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {job.courses && (
        <ul className="journey-courses">
          {job.courses.map((course) => (
            <li key={course.name}>
              {course.name}
              <span>{course.date}</span>
            </li>
          ))}
        </ul>
      )}
      {job.tools && <p className="journey-tools">{job.tools}</p>}
    </div>
  );
}

/** One line runs from today back to 2023. The role at reading height is lit; nothing opens or moves. */
export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const box = root.current!;
    const svg = line.current!;
    const [base, live] = [...svg.querySelectorAll("path")];
    const stops = [...box.querySelectorAll<HTMLElement>(".journey-stop")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let length = 0;
    let marks: number[] = [];

    const paint = () => {
      frame = 0;
      const top = box.getBoundingClientRect().top;
      let current = 0;
      for (let i = 1; i < MAIN_ROLES; i++) {
        if (top + marks[i] <= innerHeight * 0.42) current = i;
      }

      const reach = innerHeight * 0.62 - top;
      let drawn = 0;
      if (still || reach >= box.offsetHeight - 40) {
        drawn = length;
      } else if (reach > 0) {
        let high = length;
        for (let i = 0; i < 14; i++) {
          const middle = (drawn + high) / 2;
          if (live.getPointAtLength(middle).y < reach) drawn = middle;
          else high = middle;
        }
      }
      live.style.strokeDashoffset = String(length - drawn);
      stops.forEach((stop, i) => {
        stop.classList.toggle("is-current", still || i === current);
        stop.classList.toggle("is-reached", still || marks[i] <= reach || i === current);
      });
    };

    const layout = () => {
      const origin = box.getBoundingClientRect();
      const points = stops.map((stop) => {
        const logo = stop.querySelector("img")!.getBoundingClientRect();
        const padding = parseFloat(getComputedStyle(stop).paddingBottom);
        return {
          x: logo.x + logo.width / 2 - origin.x,
          y: logo.y + logo.height / 2 - origin.y,
          top: logo.y - origin.y - 9,
          end: stop.getBoundingClientRect().bottom - padding - origin.y + 12,
        };
      });
      marks = points.map((point) => point.y);

      let path = `M${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const from = points[i - 1];
        const to = points[i];
        if (Math.abs(from.x - to.x) >= 2) {
          const middle = (from.end + to.top) / 2;
          path += `V${from.end}C${from.x} ${middle + 22} ${to.x} ${middle - 22} ${to.x} ${to.top}`;
        }
        path += `V${to.y}`;
      }
      svg.setAttribute("viewBox", `0 0 ${origin.width} ${box.offsetHeight}`);
      base.setAttribute("d", path);
      live.setAttribute("d", path);
      length = live.getTotalLength();
      live.style.strokeDasharray = String(length);
      paint();
    };

    const onScroll = () => {
      frame ||= requestAnimationFrame(paint);
    };
    const size = new ResizeObserver(layout);
    [box, ...stops].forEach((element) => size.observe(element));
    layout();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      size.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="journey" ref={root}>
      <svg ref={line} aria-hidden="true">
        <path />
        <path />
      </svg>
      <ol>
        {experiences.map((job, index) => {
          const isMain = index < MAIN_ROLES;
          return (
            <li
              key={job.role + job.company}
              id={job.id}
              tabIndex={job.id ? -1 : undefined}
              className={`journey-stop ${isMain ? "is-main" : "is-early"}`}
            >
              <Image src={job.logo} alt="" width={68} height={68} />
              <div>
                <h3>
                  {job.role}, {job.company}
                  {job.type === "Internship" && " (internship)"}
                </h3>
                <p className="journey-date">{job.date}</p>
                <p className="journey-headline">{job.headline}</p>
                {isMain && <Details job={job} />}
              </div>
            </li>
          );
        })}
        <li className="journey-stop is-early" id={education.id} tabIndex={-1}>
          <Image src={education.logo} alt="" width={68} height={68} />
          <div>
            <h3>
              {education.degree}, {education.school}
            </h3>
            <p className="journey-date">{education.date}</p>
            <p className="journey-headline">
              {education.headline} {education.detail}
            </p>
          </div>
        </li>
      </ol>
    </div>
  );
}
