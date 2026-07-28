'use client';
import { forwardRef, useState } from "react";
import Image from "next/image";

interface ProjectItem {
  type: string;
  title: string;
  desc: string;
  image: string;
  tech: string[];
  href: string;
  github?: string;
}

const projects: ProjectItem[] = [
  {
    type: "Health & Clinic Platform",
    title: "Sehanta",
    desc: "Integrated health house and clinic management platform simplifying patient registration, therapist scheduling, and financial analytics.",
    image: "/images/projects/sehanta.png",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://sehanta.beel.my.id/"
  },
  {
    type: "Web Application",
    title: "Portfolio Website",
    desc: "Personal developer portfolio displaying projects, technical skills, and experience with a minimalist dark aesthetic.",
    image: "/images/projects/portfolio-website.png",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://nabeelmuhammad.me",
    github: "https://github.com/nabeel1209/my-portfolio"
  },
  {
    type: "Web Application",
    title: "Ca-Chat",
    desc: "A secure, private messaging platform designed for real-time personal communication and encrypted chat storage.",
    image: "/images/projects/ca-chat.png",
    tech: ["Next.js", "TypeScript", "Firebase", "Tailwind"],
    href: "https://ca-chat.nabeelmuhammad.me/"
  },
  {
    type: "Web & Mobile App",
    title: "Jajan Jogja",
    desc: "Culinary tourism platform helping visitors discover local delicacies and plan personalized food itineraries in Yogyakarta.",
    image: "/images/projects/jajan-jogja.png",
    tech: ["Python", "Django", "Flutter", "Dart", "Tailwind"],
    href: "https://farrel-reksa-jajanjogja.pbp.cs.ui.ac.id/",
    github: "https://github.com/orgs/PBP-A02-2024/repositories"
  },
  {
    type: "AI & Legal Tech",
    title: "DocuForge",
    desc: "AI-powered legal document generation platform simplifying contract drafting and document management workflows.",
    image: "/images/projects/docuforge.png",
    tech: ["Next.js", "React", "Supabase", "TypeScript"],
    href: "https://docuforge-fe-production.up.railway.app/",
    github: "https://github.com/Docu-Forge"
  },
  {
    type: "Organization Web",
    title: "UI Women in Business",
    desc: "Student-led platform empowering female students through mentorship programs, career events, and leadership resources.",
    image: "/images/projects/UIWB-website.png",
    tech: ["Next.js", "React", "TypeScript", "Tailwind"],
    href: "https://uiwomeninbusiness.com/"
  }
];

const ProjectSection = forwardRef<HTMLDivElement>(function ProjectSection(props, ref) {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <section ref={ref} className="w-full max-w-5xl px-6 py-12 scroll-mt-24">
      {/* Section Header */}
      <div className="flex flex-col justify-between mb-8 gap-2">
        <span className="text-xs font-inter font-medium text-zinc-400 tracking-wider uppercase">
          Portfolio
        </span>
        <h2 className="font-sora font-bold text-3xl md:text-4xl text-white">
          Featured Projects
        </h2>
        <p className="font-inter text-zinc-400 text-sm max-w-2xl leading-relaxed">
          A selection of web applications, mobile platforms, and digital products I have engineered.
        </p>
      </div>

      {/* Relative Container for Bottom Fade Shadow when Collapsed */}
      <div className="relative">
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleProjects.map((project, idx) => (
            <div 
              key={idx} 
              className="glass-card glass-card-hover rounded-3xl overflow-hidden flex flex-col justify-between p-6 gap-6 group"
            >
              <div>
                {/* Project Image Frame */}
                <div className="relative w-full h-48 md:h-56 rounded-2xl overflow-hidden bg-zinc-950 border border-white/5 mb-5">
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Type Badge */}
                <span className="inline-block text-xs font-inter font-medium text-zinc-400 px-3 py-1 rounded-full bg-zinc-900 border border-white/5 mb-2">
                  {project.type}
                </span>

                {/* Title & Description */}
                <h3 className="font-sora font-bold text-xl text-white mb-2 group-hover:text-zinc-200">
                  {project.title}
                </h3>
                <p className="font-inter text-zinc-400 text-xs md:text-sm leading-relaxed mb-4">
                  {project.desc}
                </p>
              </div>

              {/* Bottom Row: Tech Stack + Action Arrow Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex flex-wrap gap-1.5 max-w-[75%]">
                  {project.tech.map((t, tIdx) => (
                    <span key={tIdx} className="text-[11px] font-inter px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-white/5">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-9 h-9 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-white/30 transition-all hover:scale-110"
                      title="View GitHub Repository"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                      </svg>
                    </a>
                  )}

                  {project.href && (
                    <a 
                      href={project.href} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-9 h-9 rounded-full bg-white text-zinc-950 flex items-center justify-center hover:bg-zinc-200 transition-all hover:scale-110 shadow-sm"
                      title="Visit Live Site"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  )}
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
      {projects.length > 4 && (
        <div className="mt-8 flex justify-center relative z-20">
          <button
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-zinc-900 border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white text-xs md:text-sm font-inter font-medium transition-all hover:scale-105 active:scale-95 shadow-lg group"
          >
            <span>{showAll ? "Show Less" : `Show More Projects (${projects.length - 4} more)`}</span>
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

export default ProjectSection;