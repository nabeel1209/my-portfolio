'use client';
import Image from "next/image";
import { forwardRef } from "react";

const BioSection = forwardRef<HTMLDivElement>(function BioSection(props, ref) {
  const domains = [
    {
      title: "Frontend Engineering",
      subtitle: "UI/UX & Web Performance",
      desc: "Architecting responsive, high-performance web applications with clean component design and fluid micro-interactions.",
      capabilities: ["Responsive Web Apps", "State Management & SSR", "Design System Integration"],
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: "Backend & Systems",
      subtitle: "APIs & Database Architecture",
      desc: "Building robust RESTful APIs, relational database schemas, secure authentication, and server-side business logic.",
      capabilities: ["REST API Design", "Relational Databases & SQL", "Auth & RBAC Systems"],
      tags: ["Go (Golang)", "Spring Boot", "Python", "Django", "PostgreSQL", "MySQL"],
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: "Data Science & AI",
      subtitle: "Analytics & Machine Learning",
      desc: "Designing quantitative data pipelines, exploratory data analysis, and predictive models for data-driven insights.",
      capabilities: ["Exploratory Data Analysis", "ML Model Training & Eval", "Data Preprocessing"],
      tags: ["Python", "PyTorch", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib"],
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: "Developer Tools & DevOps",
      subtitle: "Workflow & Infrastructure",
      desc: "Streamlining development lifecycles with modern version control, cloud backend services, and containerization.",
      capabilities: ["Version Control & Git", "BaaS (Supabase/Firebase)", "UI/UX Prototyping"],
      tags: ["Git", "Docker", "Supabase", "Firebase", "Figma"],
      icon: (
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  return (
    <section ref={ref} className="w-full max-w-5xl px-6 py-12 scroll-mt-24">
      {/* About Me Card */}
      <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8 mb-16 glass-card p-8 md:p-10 rounded-3xl">
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/20 p-1 bg-zinc-900 shrink-0 shadow-md">
          <Image 
            src="/images/fotodiri.png" 
            alt="Nabeel Muhammad" 
            width={200} 
            height={200} 
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <div className="flex-1 text-center md:text-left">
          <span className="text-xs font-inter font-medium text-zinc-400 tracking-wider uppercase block mb-1">
            Background
          </span>
          <h2 className="font-sora font-bold text-2xl md:text-3xl text-white mb-3">
            About Me
          </h2>
          <p className="font-inter text-zinc-300 text-sm md:text-base leading-relaxed">
            I craft user-focused software by combining adaptable programming skills with thoughtful system design. As an Information Systems student at Universitas Indonesia, I drive digital projects from concept to deployment — spanning <span className="text-white font-semibold">web engineering</span> to <span className="text-white font-semibold">data science analytics.</span>
          </p>
        </div>
      </div>

      {/* Core Expertise Header */}
      <div className="flex flex-col justify-between mb-8 gap-2">
        <span className="text-xs font-inter font-medium text-zinc-400 tracking-wider uppercase">
          Specializations
        </span>
        <h2 className="font-sora font-bold text-3xl md:text-4xl text-white">
          Core Expertise & Focus
        </h2>
        <p className="font-inter text-zinc-400 text-sm max-w-2xl mt-1">
          Technical domains and technical capabilities I leverage to build production-ready digital products.
        </p>
      </div>

      {/* 4-Grid Domain Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {domains.map((domain, index) => (
          <div 
            key={index} 
            className="glass-card glass-card-hover p-6 md:p-8 rounded-3xl flex flex-col justify-between gap-6 group relative overflow-hidden"
          >
            {/* Subtle Hover Highlight */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div>
              {/* Icon & Title Header */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-11 h-11 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0 group-hover:border-white/30 transition-colors">
                  {domain.icon}
                </div>
                <div>
                  <h3 className="font-sora font-bold text-lg text-white group-hover:text-zinc-100">
                    {domain.title}
                  </h3>
                  <span className="font-inter text-xs text-zinc-400 font-medium">
                    {domain.subtitle}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="font-inter text-zinc-300 text-xs md:text-sm leading-relaxed mb-4">
                {domain.desc}
              </p>

              {/* Capabilities Bullet List */}
              <div className="space-y-1.5 mb-6 pt-2 border-t border-white/5">
                {domain.capabilities.map((cap, cIdx) => (
                  <div key={cIdx} className="flex items-center gap-2 text-xs font-inter text-zinc-400">
                    <span className="w-1 h-1 rounded-full bg-zinc-400" />
                    <span>{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
              {domain.tags.map((tag, tIdx) => (
                <span 
                  key={tIdx} 
                  className="text-[11px] font-inter px-2.5 py-1 rounded-lg bg-zinc-900/90 text-zinc-300 border border-white/10 group-hover:border-white/20 transition-colors"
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