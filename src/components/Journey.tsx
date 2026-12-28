"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { education, Experience, experiences } from "@/data/portfolio";

/** The first roles get a large stop with details; the rest are one short line each. */
const MAIN_ROLES = 5;
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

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

/** One line runs from today back to 2023. The role at reading height is in focus and shows its details. */
export function Journey() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGSVGElement>(null);
  const goTo = useRef<(index: number) => void>(() => {});
  const [focus, setFocus] = useState(0);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const box = root.current!;
    const svg = line.current!;
    const list = box.querySelector("ol")!;
    const [base, live] = [...svg.querySelectorAll("path")];
    const stops = [...box.querySelectorAll<HTMLElement>(".journey-stop")];
    const folds = [...box.querySelectorAll<HTMLElement>(".journey-fold")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let length = 0;
    let marks: number[] = [];
    let closedMarks: number[] = [];
    let detailHeights: number[] = [];

    // Where a stop takes the focus. Long details stay open until their last line has been on screen.
    const focusLine = (index: number) =>
      Math.max(
        110,
        Math.min(
          innerHeight * 0.42,
          innerHeight + 24 - (detailHeights[index - 1] ?? 0),
        ),
      );

    const paint = () => {
      frame = 0;
      const top = box.getBoundingClientRect().top;
      // Measured as if all details were closed, so the focus depends on the scroll position alone and cannot flicker.
      let current = 0;
      for (let i = 1; i < folds.length; i++) {
        if (top + closedMarks[i] <= focusLine(i)) current = i;
      }
      setFocus(current);
      setShowAll(still);

      let reach = innerHeight * 0.62 - top;
      if (current < folds.length - 1) {
        reach = Math.min(reach, marks[current + 1] - 50);
      }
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
      stops.forEach((stop, i) =>
        stop.classList.toggle(
          "is-reached",
          still || marks[i] <= reach || i === current,
        ),
      );
    };

    const layout = () => {
      const origin = box.getBoundingClientRect();
      const open = folds.map((fold) => fold.offsetHeight);
      detailHeights = folds.map((fold) => fold.firstElementChild!.scrollHeight);
      // Room for the tallest details, so the sections below never move.
      box.style.minHeight = `${
        list.offsetHeight -
        sum(open) +
        (still ? sum(detailHeights) : Math.max(...detailHeights))
      }px`;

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
      closedMarks = marks.map((mark, i) => mark - sum(open.slice(0, i)));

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
    // Brings a stop to `place` px from the top, allowing for the details that will be open by then.
    const bring = (index: number, place: number) => {
      const isMain = index < folds.length;
      const mark = still
        ? marks[index]
        : closedMarks[index] + (isMain ? 0 : detailHeights[folds.length - 1]);
      scrollTo({
        top: scrollY + box.getBoundingClientRect().top + mark - place,
        behavior: still ? "auto" : "smooth",
      });
    };
    goTo.current = (index) => bring(index, focusLine(index) - 8);

    // Links from other sections to one stop. The browser would aim at where it is before the details above it close.
    const onLink = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[href^='#']");
      const index = stops.findIndex((stop) => stop.id && link?.hash === `#${stop.id}`);
      if (index < 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      history.pushState(null, "", link!.hash);
      stops[index].focus({ preventScroll: true });
      bring(index, innerWidth < 900 ? 108 : 154);
    };

    const size = new ResizeObserver(layout);
    [box, ...stops].forEach((element) => size.observe(element));
    layout();
    addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onLink);
    return () => {
      size.disconnect();
      removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onLink);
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
          const isOpen = isMain && (showAll || index === focus);
          return (
            <li
              key={job.role + job.company}
              id={job.id}
              tabIndex={job.id ? -1 : undefined}
              className={`journey-stop ${isMain ? "is-main" : "is-early"}${isOpen ? " is-open" : ""}`}
            >
              <Image src={job.logo} alt="" width={68} height={68} />
              <div>
                <h3>
                  {job.role}, {job.company}
                  {job.type === "Internship" && " (internship)"}
                </h3>
                <p className="journey-date">{job.date}</p>
                <p className="journey-headline">
                  {isMain ? (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`experience-${index}`}
                      onClick={() => goTo.current(index)}
                      onFocus={(event) => {
                        if (event.currentTarget.matches(":focus-visible")) {
                          goTo.current(index);
                        }
                      }}
                    >
                      {job.headline}
                    </button>
                  ) : (
                    job.headline
                  )}
                </p>
                {isMain && (
                  <div className="journey-fold" id={`experience-${index}`}>
                    <Details job={job} />
                  </div>
                )}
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
