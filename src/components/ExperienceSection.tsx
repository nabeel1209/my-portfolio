'use client';
import Image from "next/image";
import { forwardRef, useState } from "react";

interface ExperienceItem {
  position: string;
  org: string;
  date: string;
  desc?: string;
  points?: string[];
  logo?: string;
  badgeText?: string;
  type?: string;
}

const experiences: ExperienceItem[] = [
  {
    position: "Data Scientist",
    org: "GoTo Group",
    date: "Jun 2026 - Present",
    type: "Internship",
    desc: "Developing data science models, machine learning workflows, and analytical solutions across GoTo ecosystem products.",
    badgeText: "GoTo",
    logo: "/images/experiences/goto.webp"
  },
  {
    position: "Teaching Assistant of Database",
    org: "Faculty of Computer Science, Universitas Indonesia",
    date: "Jan 2026 - Present",
    type: "Academic Teaching",
    desc: "Assisted lecturers in delivering core database concepts such as relational design, SQL queries, normalization, and transaction management. Guided students through hands-on exercises in database modeling and query optimization while evaluating assignments to deliver constructive feedback.",
    badgeText: "UI",
    logo: "/images/experiences/ui.png"
  },
  {
    position: "Teaching Assistant of Introduction to Statistics",
    org: "Faculty of Computer Science, Universitas Indonesia",
    date: "Jul 2025 - Dec 2025",
    type: "Academic Teaching",
    desc: "Supported teaching of fundamental statistical concepts including descriptive statistics, probability distributions, and hypothesis testing. Assisted students with statistical software and data interpretation while conducting review sessions to enhance their analytical reasoning skills.",
    badgeText: "UI",
    logo: "/images/experiences/ui.png"
  },
  {
    position: "Software Engineer Intern",
    org: "Mitra Galperti",
    date: "Jun 2025 - Dec 2025",
    type: "Internship",
    desc: "Revamped the company profile website using Next.js and Tailwind CSS for improved UI/UX and responsiveness. Built and maintained RESTful APIs for cross-platform integration and developed a React Native warehouse management app for real-time inventory tracking.",
    badgeText: "MG",
    logo: "/images/experiences/mg.jpg"
  },
  {
    position: "Frontend Developer",
    org: "UI Women in Business Web Development",
    date: "Mar 2025 - May 2025",
    type: "Web Development",
    desc: "Developed a high-performance, fully responsive event website using Next.js and Tailwind CSS. Translated UI/UX designs into pixel-perfect interactive web pages with reusable React components, managing the entire frontend codebase using a mobile-first approach.",
    badgeText: "UIWIB",
    logo: "/images/experiences/uiwb.webp"
  },
  {
    position: "Teaching Assistant of Programming Foundations 2",
    org: "Faculty of Computer Science, Universitas Indonesia",
    date: "Jan 2025 - Jun 2025",
    type: "Academic Teaching",
    desc: "Assisted in teaching Object-Oriented Programming in Java, covering inheritance, polymorphism, and data structures. Helped students debug code and apply software development best practices while evaluating assignments to improve code quality.",
    badgeText: "UI",
    logo: "/images/experiences/ui.png"
  },
  {
    position: "Information Technology Staff",
    org: "Forum Ukhuwah dan Kajian Islam Fasilkom UI",
    date: "Jun 2024 - Apr 2025",
    type: "Organization Staff",
    desc: "Developed, tested, and maintained web applications using modern web frameworks. Ensured technical feasibility of UI/UX designs while optimizing web performance for maximum speed and scalability.",
    badgeText: "FUKI",
    logo: "/images/experiences/fuki.png"
  },
  {
    position: "Event Staff",
    org: "Compfest",
    date: "May 2024 - Nov 2024",
    type: "Event Staff",
    desc: "Coordinated logistics with speakers, performers, and vendors to ensure event schedules were met while managing event materials and operational preparation.",
    badgeText: "COMPFEST",
    logo: "/images/experiences/compfest.png"
  },
  {
    position: "Student Mentor",
    org: "Dasar-Dasar Pemrograman 0",
    date: "Jun 2024 - Sept 2024",
    type: "Mentorship",
    desc: "Taught foundational programming principles such as control structures, data types, and algorithms. Conducted one-on-one and group mentoring sessions to support student learning and gathered feedback to enhance course effectiveness.",
    badgeText: "DDP0",
    logo: "/images/experiences/ddp0.jpg"
  }
];

const ExperienceSection = forwardRef<HTMLDivElement>(function ExperienceSection(props, ref) {
  const [showAll, setShowAll] = useState(false);
  const visibleExperiences = showAll ? experiences : experiences.slice(0, 5);

  return (
    <section ref={ref} className="w-full max-w-5xl px-6 py-12 scroll-mt-24">
      {/* Header */}
      <div className="flex flex-col justify-between mb-8 gap-2">
        <span className="text-xs font-inter font-medium text-zinc-400 tracking-wider uppercase">
          Career & Academic Experience
        </span>
        <h2 className="font-sora font-bold text-3xl md:text-4xl text-white">
          Experience Timeline
        </h2>
        <p className="font-inter text-zinc-400 text-sm max-w-2xl leading-relaxed">
          Professional engineering internships, university teaching assistantships, and leadership roles.
        </p>
      </div>

      {/* Vertical Timeline Container with Bottom Gradient Shadow when Collapsed */}
      <div className="relative">
        <div className="relative border-l border-white/10 ml-4 md:ml-8 pl-6 md:pl-10 space-y-8">
          {visibleExperiences.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Dot with Organization Logo or Initial Badge */}
              <div className="absolute -left-[35px] md:-left-[51px] top-0 w-8 h-8 md:w-10 md:h-10 rounded-full border border-white/20 bg-zinc-900 overflow-hidden flex items-center justify-center group-hover:border-white/50 transition-colors shrink-0 p-1">
                {exp.logo ? (
                  <Image 
                    src={exp.logo} 
                    alt={exp.org} 
                    width={40} 
                    height={40} 
                    className="w-full h-full object-contain rounded-full"
                  />
                ) : (
                  <span className="font-sora font-bold text-xs text-white">
                    {exp.badgeText || "EXP"}
                  </span>
                )}
              </div>

              {/* Timeline Item Card */}
              <div className="glass-card glass-card-hover p-6 rounded-2xl flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-1">
                    <h3 className="font-sora font-semibold text-lg text-white group-hover:text-zinc-200">
                      {exp.position}
                    </h3>
                    {exp.type && (
                      <span className="text-[11px] font-inter px-2.5 py-0.5 rounded-full bg-zinc-900 border border-white/10 text-zinc-300">
                        {exp.type}
                      </span>
                    )}
                  </div>
                  <p className="font-inter font-medium text-sm text-zinc-300 mb-2">
                    {exp.org}
                  </p>
                  {exp.desc && (
                    <p className="font-inter text-xs md:text-sm text-zinc-400 max-w-2xl leading-relaxed">
                      {exp.desc}
                    </p>
                  )}
                </div>

                {/* Date Badge */}
                <div className="shrink-0">
                  <span className="inline-block text-xs font-inter font-medium text-zinc-400 px-3 py-1 rounded-full bg-zinc-900 border border-white/5">
                    {exp.date}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Fade Shadow Gradient Mask when Collapsed */}
        {!showAll && (
          <div className="absolute bottom-0 left-0 w-full h-36 bg-gradient-to-t from-[#09090b] via-[#09090b]/80 to-transparent pointer-events-none z-10" />
        )}
      </div>

      {/* Show More / Show Less Toggle Button */}
      {experiences.length > 5 && (
        <div className="mt-8 flex justify-center relative z-20">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-zinc-900 border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white text-xs md:text-sm font-inter font-medium transition-all hover:scale-105 active:scale-95 shadow-lg group"
          >
            <span>{showAll ? "Show Less" : `Show More Experiences (${experiences.length - 5} more)`}</span>
            <svg 
              className={`w-4 h-4 transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
});

export default ExperienceSection;