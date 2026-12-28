"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { techFields } from "@/data/portfolio";

/** Two fields, analysis and build, slide together once. Tools in the overlap serve both. */
export function TechFields() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    element.classList.add("is-apart");
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        element.classList.remove("is-apart");
        watch.disconnect();
      },
      { threshold: 0.25 },
    );
    watch.observe(element);
    return () => watch.disconnect();
  }, []);

  return (
    <div ref={root} className="tech-fields">
      <span className="tech-field is-analysis" aria-hidden="true" />
      <span className="tech-field is-build" aria-hidden="true" />
      {techFields.map((field) => (
        <div key={field.id} className={`tech-side is-${field.id}`}>
          <h3>{field.name}</h3>
          <ul>
            {field.items.map((item) => (
              <li key={item.name}>
                <Image
                  src={item.src}
                  alt=""
                  width={30}
                  height={30}
                  className={item.lightTile ? "is-light" : undefined}
                />
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
