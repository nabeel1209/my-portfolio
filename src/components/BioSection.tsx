'use client';
import Image from "next/image";
import { forwardRef } from "react";

const BioSection = forwardRef<HTMLDivElement>(function BioSection(props, ref) {
  const domains = [
    {
      title: "Frontend & Mobile Development",
      subtitle: "Web & Mobile Applications",
      desc: "Building responsive web interfaces and cross-platform mobile apps focused on performance and usability.",
      capabilities: [
        "Responsive Web Applications",
        "React Native Mobile Apps",
        "UI/UX Implementation & Styling"
      ],
      tags: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"],
      icon: (
        <svg className="w-5 h-5 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: "Backend & Databases",
      subtitle: "APIs & Database Design",
      desc: "Developing RESTful APIs, designing relational database schemas, and managing backend logic.",
      capabilities: [
        "RESTful API Development",
        "Database Design & SQL Queries",
        "Backend Logic & Integration"
      ],
      tags: ["Java", "Spring Boot", "Python", "Django", "PostgreSQL", "SQL"],
      icon: (
        <svg className="w-5 h-5 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: "Data Science & Analytics",
      subtitle: "Data Analysis & Machine Learning",
      desc: "Performing exploratory data analysis, statistical evaluation, and developing machine learning models.",
      capabilities: [
        "Data Analysis & Visualization",
        "Statistical Reasoning & Testing",
        "Machine Learning Modeling"
      ],
      tags: ["Python", "Pandas", "NumPy", "Scikit-Learn", "SQL"],
      icon: (
        <svg className="w-5 h-5 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: "Academic Teaching & Mentorship",
      subtitle: "Teaching Assistantships",
      desc: "Assisting university courses in Database Systems, Intro to Statistics, and Object-Oriented Programming.",
      capabilities: [
        "Course Assisting & Lab Grading",
        "Code Debugging & Problem Solving",
        "Student Mentoring"
      ],
      tags: ["Database Systems", "Statistics", "Java (OOP)", "Mentorship"],
      icon: (
        <svg className="w-5 h-5 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
      )
    }
  ];

  return (
    <section ref={ref} className="w-full max-w-5xl px-6 py-10 scroll-mt-24">
      {/* About Me Card */}
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6 mb-12 glass-card p-6 md:p-7 rounded-2xl">
        <div className="w-20 h-20 rounded-full overflow-hidden border border-white/20 p-1 bg-zinc-900 shrink-0 shadow-md">
          <Image 
            src="/images/fotodiri.png" 
            alt="Nabeel Muhammad" 
            width={160} 
            height={160} 
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <span className="text-xs font-inter font-medium text-zinc-400 tracking-wider uppercase block mb-1">
            Background
          </span>
          <h2 className="font-sora font-bold text-2xl md:text-3xl text-white mb-2.5">
            About Me
          </h2>
          <p className="font-inter text-zinc-300 text-sm md:text-base leading-relaxed">
            I am an Information Systems student at Universitas Indonesia crafting digital products with <span className="text-white font-semibold">web development</span> and <span className="text-white font-semibold">data science</span>. With experience spanning web and mobile apps, RESTful APIs, database design, and machine learning, I focus on building <span className="text-white font-semibold">clean, practical, and reliable software</span>.
          </p>
        </div>
      </div>

      {/* Core Expertise Header */}
      <div className="flex flex-col justify-between mb-6 gap-1.5">
        <span className="text-xs font-inter font-medium text-zinc-400 tracking-wider uppercase">
          Specializations
        </span>
        <h2 className="font-sora font-bold text-3xl md:text-4xl text-white">
          Core Expertise & Focus
        </h2>
        <p className="font-inter text-zinc-400 text-sm max-w-2xl mt-0.5">
          Technical domains and areas of focus in software engineering and data science.
        </p>
      </div>

      {/* Clean & Legible 4-Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {domains.map((domain, index) => (
          <div 
            key={index} 
            className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col justify-between gap-5 group transition-all"
          >
            <div>
              {/* Header: Icon & Title */}
              <div className="flex items-center gap-3.5 mb-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-900/90 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-white/30 transition-colors">
                  {domain.icon}
                </div>
                <div>
                  <h3 className="font-sora font-semibold text-lg text-white group-hover:text-zinc-100 transition-colors">
                    {domain.title}
                  </h3>
                  <span className="font-inter text-xs text-zinc-400">
                    {domain.subtitle}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="font-inter text-zinc-300 text-sm leading-relaxed mb-4">
                {domain.desc}
              </p>

              {/* Bullet Points */}
              <div className="space-y-1.5 pt-3 border-t border-white/5">
                {domain.capabilities.map((cap, cIdx) => (
                  <div key={cIdx} className="flex items-center gap-2 text-xs font-inter text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
              {domain.tags.map((tag, tIdx) => (
                <span 
                  key={tIdx} 
                  className="text-xs font-inter px-2.5 py-1 rounded-md bg-zinc-900/80 text-zinc-300 border border-white/10 group-hover:border-white/20 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

export default BioSection;