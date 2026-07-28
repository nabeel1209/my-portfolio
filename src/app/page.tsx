'use client';
import { MutableRefObject, useRef } from 'react';
import Image from 'next/image';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import BioSection from '@/components/BioSection';
import ProjectSection from '@/components/ProjectSection';
import ExperienceSection from '@/components/ExperienceSection';
import TechStackSection from '@/components/TechStackSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  const heroRef = useRef() as MutableRefObject<HTMLDivElement>;
  const bioRef = useRef() as MutableRefObject<HTMLDivElement>;
  const projectRef = useRef() as MutableRefObject<HTMLDivElement>;
  const experienceRef = useRef() as MutableRefObject<HTMLDivElement>;
  const skillRef = useRef() as MutableRefObject<HTMLDivElement>;
  const contactRef = useRef() as MutableRefObject<HTMLDivElement>;

  // List passed to Header for smooth scroll section navigation
  const refList = [heroRef, bioRef, projectRef, experienceRef, skillRef, contactRef];

  const handleExploreClick = () => {
    if (projectRef.current) {
      projectRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    if (heroRef.current) {
      heroRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="relative w-full flex flex-col items-center max-w-6xl">
      <Header refList={refList} />
      
      <HeroSection ref={heroRef} onExploreClick={handleExploreClick} />
      
      <BioSection ref={bioRef} />
      
      <ProjectSection ref={projectRef} />
      
      <ExperienceSection ref={experienceRef} />
      
      <TechStackSection ref={skillRef} />
      
      <ContactSection ref={contactRef} />

      {/* Refined Modern Footer */}
      <footer className="w-full max-w-5xl px-6 pt-12 pb-6 mt-8 border-t border-white/10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 p-0.5 bg-zinc-900">
              <Image 
                src="/images/LOGO.png" 
                alt="Nabeel" 
                width={80} 
                height={80} 
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <span className="font-sora font-semibold text-white text-sm block">Nabeel Muhammad</span>
              <span className="font-inter text-xs text-zinc-400">Data Science & Software Engineering @ UI</span>
            </div>
          </div>

          {/* Back to Top Button */}
          <button 
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white text-xs font-inter font-medium transition-all group"
          >
            <span>Back to top</span>
            <svg className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/5 font-inter text-xs text-zinc-400">
          <p>© {new Date().getFullYear()} Nabeel Muhammad. All rights reserved.</p>
          <p>Designed & engineered with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </main>
  );
}
