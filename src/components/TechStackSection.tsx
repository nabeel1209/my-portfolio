'use client';
import Image from "next/image";
import { forwardRef, useState } from "react";

interface TechItem {
  name: string;
  src?: string;
  badgeText?: string;
  whiteBg?: boolean;
}

const categories: { [key: string]: TechItem[] } = {
  Languages: [
    { name: "Python", src: "/images/techStack/python.png" },
    { name: "Go (Golang)", src: "/images/techStack/golang.svg" },
    { name: "TypeScript", src: "/images/techStack/typescript.png" },
    { name: "JavaScript", src: "/images/techStack/javascript.png" },
    { name: "Java", src: "/images/techStack/java.png" },
    { name: "Dart", src: "/images/techStack/dart.png" }
  ],
  Frameworks: [
    { name: "Next.js", src: "/images/techStack/nextjs.png"},
    { name: "Spring Boot", src: "/images/techStack/spring-boot.svg" },
    { name: "Django", src: "/images/techStack/django.png" },
    { name: "Tailwind CSS", src: "/images/techStack/tailwind.png" },
    { name: "Flutter", src: "/images/techStack/flutter.png" },
    { name: "Expo", src: "/images/techStack/expo.png"}
  ],
  "Data Science & AI": [
    { name: "Pandas", src: "/images/techStack/pandas-white.svg", whiteBg: true },
    { name: "NumPy", src: "/images/techStack/numpy.svg" },
    { name: "Scikit-Learn", src: "/images/techStack/scikit-learn.svg" },
    { name: "PyTorch", src: "/images/techStack/pytorch.svg" },
    { name: "Matplotlib", src: "/images/techStack/matplotlib.png" },
    { name: "Seaborn", src: "/images/techStack/seaborn.svg" }
  ],
  Libraries: [
    { name: "React", src: "/images/techStack/react.png" },
    { name: "NextAuth.js", src: "/images/techStack/next-auth.png" }
  ],
  Databases: [
    { name: "PostgreSQL", src: "/images/techStack/postgres.png" },
    { name: "MySQL", src: "/images/techStack/mysql.png", whiteBg: true },
    { name: "Supabase", src: "/images/techStack/supabase.jpg" },
    { name: "Firebase", src: "/images/techStack/firebase.png" }
  ],
  Tools: [
    { name: "Git", src: "/images/techStack/git.png" },
    { name: "Docker", src: "/images/techStack/docker.svg" },
    { name: "Figma", src: "/images/techStack/figma.png" }
  ]
};

const TechStackSection = forwardRef<HTMLDivElement>(function TechStackSection(props, ref) {
  const [activeCategory, setActiveCategory] = useState("Languages");

  return (
    <section ref={ref} className="w-full max-w-5xl px-6 py-12 scroll-mt-24">
      {/* Header */}
      <div className="flex flex-col justify-between mb-8 gap-2">
        <span className="text-xs font-inter font-medium text-zinc-400 tracking-wider uppercase">
          Technologies & Tools
        </span>
        <h2 className="font-sora font-bold text-3xl md:text-4xl text-white">
          Tech Stack
        </h2>
        <p className="font-inter text-zinc-400 text-sm max-w-2xl leading-relaxed">
          Languages, frameworks, databases, data science libraries, and developer utilities I work with.
        </p>
      </div>

      {/* Category Pills Selector */}
      <div className="flex flex-wrap gap-2 mb-8">
        {Object.keys(categories).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full font-inter text-xs md:text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-white text-zinc-950 shadow-sm"
                : "bg-zinc-900/80 text-zinc-400 border border-white/5 hover:text-white hover:border-white/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Tech Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {categories[activeCategory].map((tech, idx) => (
          <div 
            key={idx} 
            className="glass-card glass-card-hover p-4 rounded-2xl flex items-center gap-3 group"
          >
            <div 
              className={`w-10 h-10 rounded-xl overflow-hidden shrink-0 flex items-center justify-center p-1.5 transition-colors ${
                tech.whiteBg 
                  ? "bg-white border border-white" 
                  : "bg-zinc-900 border border-white/10"
              }`}
            >
              {tech.src ? (
                <Image 
                  src={tech.src} 
                  alt={tech.name} 
                  width={80} 
                  height={80} 
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform"
                />
              ) : (
                <span className="font-sora font-bold text-xs text-white tracking-wider">
                  {tech.badgeText || "TECH"}
                </span>
              )}
            </div>
            <span className="font-sora font-medium text-sm text-zinc-200 group-hover:text-white">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
});

export default TechStackSection;
