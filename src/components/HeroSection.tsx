'use client';
import Image from "next/image";
import { forwardRef, MutableRefObject, useEffect, useRef } from "react";

interface HeroSectionProps {
  onExploreClick?: () => void;
}

const HeroSection = forwardRef<HTMLDivElement, HeroSectionProps>(function HeroSection(props, ref) {
  const heroImage = useRef() as MutableRefObject<HTMLImageElement>;

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && heroImage.current) {
      const handleMove = (e: MouseEvent) => {
        const height = heroImage.current.clientHeight;
        const width = heroImage.current.clientWidth;
        const xVal = e.offsetX;
        const yVal = e.offsetY;
        const yRotation = 25 * ((xVal - width / 2) / width);
        const xRotation = -25 * ((yVal - height / 2) / height);
        heroImage.current.style.transform = `perspective(600px) scale(1.08) rotateX(${xRotation}deg) rotateY(${yRotation}deg)`;
      };

      const handleOut = () => {
        if (heroImage.current) {
          heroImage.current.style.transform = 'perspective(600px) scale(1) rotateX(0deg) rotateY(0deg)';
        }
      };

      const img = heroImage.current;
      img.addEventListener('mousemove', handleMove);
      img.addEventListener('mouseleave', handleOut);

      return () => {
        img.removeEventListener('mousemove', handleMove);
        img.removeEventListener('mouseleave', handleOut);
      };
    }
  }, []);

  const techBadges = [
    { name: "Next.js", icon: "/images/techStack/nextjs.png" },
    { name: "TypeScript", icon: "/images/techStack/typescript.png" },
    { name: "Python", icon: "/images/techStack/python.png" },
    { name: "Go", icon: "/images/techStack/golang.svg" },
    { name: "Pandas", icon: "/images/techStack/pandas-white.svg", whiteBg: true },
    { name: "PostgreSQL", icon: "/images/techStack/postgres.png" }
  ];

  return (
    <section 
      ref={ref} 
      className="relative w-full max-w-5xl pt-36 pb-16 px-6 flex flex-col items-center text-center gap-8 scroll-mt-24"
    >
      {/* Radial Background Spotlight Accent */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[320px] md:w-[600px] h-[280px] bg-white/[0.03] blur-[100px] pointer-events-none rounded-full" />

      {/* Terminal Prompt Tagline */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-zinc-900/90 border border-white/10 font-mono text-sm shadow-sm">
        <span className="text-emerald-400">~/nabeel-muhammad</span>
        <span className="text-zinc-600">$:</span>
        <span className="text-zinc-200">whoami</span>
      </div> 

      {/* Main Technical Headline */}
      <h1 className="font-sora font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.12] max-w-4xl">
        Engineering <span className="bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">scalable web applications</span> & data-driven systems.
      </h1>

      {/* Subtitle */}
      <p className="font-inter text-zinc-400 text-base md:text-lg max-w-2xl font-normal leading-relaxed">
        Full-stack developer and data specialist with proven experience engineering production-grade web applications, mobile platforms, and analytical data pipelines.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-1 z-10">
        <button 
          onClick={props.onExploreClick}
          className="bg-white text-zinc-950 font-sora font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 shadow-lg flex items-center gap-2 group"
        >
          View Projects
          <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <a 
          href="/pdfs/CV-NabeelMuhammad.pdf" 
          download 
          className="border border-white/15 bg-zinc-900/80 backdrop-blur-md text-white font-sora font-medium text-sm px-7 py-3.5 rounded-full hover:bg-zinc-800 hover:border-white/35 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 group"
        >
          Download CV
          <svg className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </a>
      </div>

      {/* Clean & Professional Core Stack Ribbon */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-4 font-inter text-xs">
        <span className="text-zinc-400 font-medium mr-1">Core Stack:</span>
        {techBadges.map((tech, idx) => (
          <div 
            key={idx} 
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900/80 border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 transition-all"
          >
            <div className={`w-3.5 h-3.5 relative overflow-hidden shrink-0 flex items-center justify-center rounded ${tech.whiteBg ? "bg-white p-[1px]" : ""}`}>
              <Image src={tech.icon} alt={tech.name} width={20} height={20} className="w-full h-full object-contain" />
            </div>
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
});

export default HeroSection;