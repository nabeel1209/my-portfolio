"use client";

import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { techIconMap } from "@/data/work";

export function SkillLine() {
  return (
    <ul className="skill-line" aria-label="Core tools">
      {portfolio.skills.map((skill) => (
        <li key={skill}>
          <Image src={techIconMap[skill]} alt="" width={24} height={24} />
          {skill}
        </li>
      ))}
    </ul>
  );
}
