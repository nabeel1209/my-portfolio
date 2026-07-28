'use client';
import Image from "next/image";
import { MutableRefObject, useState } from "react";

export default function Header(props: { refList: MutableRefObject<HTMLDivElement>[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (ref?: MutableRefObject<HTMLDivElement>) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-4 z-50 w-[92%] max-w-5xl flex items-center justify-between px-4 py-2.5 rounded-full glass-pill-nav transition-all duration-300">
      {/* Brand & Avatar */}
      <div 
        onClick={() => scrollTo(props.refList[0])}
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-9 h-9 rounded-full overflow-hidden border border-white/20 p-0.5 bg-zinc-900 group-hover:scale-105 transition-transform">
          <Image 
            src="/images/LOGO.png" 
            alt="Nabeel" 
            width={100} 
            height={100} 
            className="w-full h-full object-cover rounded-full"
          />
        </div>
        <span className="font-sora font-semibold text-white text-base tracking-tight group-hover:text-zinc-200">
          nabeel.
        </span>
      </div>

      {/* Desktop Navigation Links */}
      <nav className="hidden md:flex items-center gap-7 font-inter text-sm text-zinc-400 font-medium">
        <button 
          onClick={() => scrollTo(props.refList[0])} 
          className="hover:text-white transition-colors"
        >
          Home
        </button>
        <button 
          onClick={() => scrollTo(props.refList[1])} 
          className="hover:text-white transition-colors"
        >
          About & Skills
        </button>
        <button 
          onClick={() => scrollTo(props.refList[2])} 
          className="hover:text-white transition-colors"
        >
          Projects
        </button>
        <button 
          onClick={() => scrollTo(props.refList[3])} 
          className="hover:text-white transition-colors"
        >
          Experience
        </button>
        <button 
          onClick={() => scrollTo(props.refList[4])} 
          className="hover:text-white transition-colors"
        >
          Tech Stack
        </button>
      </nav>

      {/* Action CTA Pill Button */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => scrollTo(props.refList[5])} 
          className="bg-white text-zinc-950 font-sora font-semibold text-xs md:text-sm px-4 py-2 rounded-full hover:bg-zinc-200 transition-all hover:scale-105 active:scale-95 shadow-sm"
        >
          Let&apos;s Talk
        </button>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setMobileOpen(!mobileOpen)} 
          className="md:hidden p-2 text-zinc-300 hover:text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="absolute top-16 left-0 w-full glass-card rounded-2xl p-6 flex flex-col gap-4 text-center font-inter text-sm text-zinc-300 shadow-2xl md:hidden">
          <button onClick={() => scrollTo(props.refList[0])} className="py-2 hover:text-white border-b border-white/5">Home</button>
          <button onClick={() => scrollTo(props.refList[1])} className="py-2 hover:text-white border-b border-white/5">About & Skills</button>
          <button onClick={() => scrollTo(props.refList[2])} className="py-2 hover:text-white border-b border-white/5">Projects</button>
          <button onClick={() => scrollTo(props.refList[3])} className="py-2 hover:text-white border-b border-white/5">Experience</button>
          <button onClick={() => scrollTo(props.refList[4])} className="py-2 hover:text-white border-b border-white/5">Tech Stack</button>
          <button onClick={() => scrollTo(props.refList[5])} className="py-2 text-white font-semibold">Contact</button>
        </div>
      )}
    </header>
  );
}