"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronDown,
  Code2,
  Menu,
  Minus,
  Plus,
  X,
} from "lucide-react";
import {
  experiences,
  portfolio,
  projects,
  techIconMap,
  techStackCategories,
  techStackItems,
} from "@/data/portfolio";

export function PortfolioHeader() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function onEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [open]);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="wordmark" aria-label="Nabeel, back to top">
          <span className="wordmark-logo">
            <Image
              src="/images/LOGO.png"
              alt="Nabeel logo"
              width={34}
              height={34}
              priority
              className="wordmark-avatar"
            />
          </span>
          <span className="wordmark-text">
            nabeel<span className="accent-dot">.</span>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {portfolio.navigation.map((link) => (
            <a href={link.href} key={link.label}>
              {link.label}
            </a>
          ))}
        </nav>
        <a href="#contact" className="button header-cta">
          Let’s talk <ArrowUpRight size={16} />
        </a>
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          Menu {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav container"
          aria-label="Mobile navigation"
        >
          {[
            ...portfolio.navigation,
            { label: "Contact", href: "#contact" },
          ].map((link) => (
            <a key={link.label} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

export function ExperienceList() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const reducedMotion = useReducedMotion();
  if (experiences.length === 0) {
    return (
      <p>
        Experience details are being updated.{" "}
        <a className="text-link" href={portfolio.cv} download>
          Download my résumé.
        </a>
      </p>
    );
  }
  return (
    <>
      <div className="experience-list">
        {experiences
          .slice(0, showAll ? experiences.length : 5)
          .map((item, index) => (
            <article
              className={`experience-row ${expanded === index ? "is-expanded" : ""}`}
              key={item.role + item.company}
            >
              <button
                className="experience-trigger"
                aria-expanded={expanded === index}
                aria-controls={`experience-${index}`}
                onClick={() => setExpanded(expanded === index ? null : index)}
              >
                <div className="experience-lead">
                  <div className="experience-logo">
                    <Image
                      src={item.logo}
                      alt={`${item.company} logo`}
                      width={44}
                      height={44}
                      className="experience-logo-img"
                    />
                  </div>
                  <span className="experience-position">
                    <strong>{item.role}</strong>
                    <span>
                      {item.company}
                      <span className="experience-type"> / {item.type}</span>
                    </span>
                  </span>
                </div>
                <span className="experience-date">{item.date}</span>
                <span className="experience-toggle">
                  {expanded === index ? (
                    <Minus size={18} />
                  ) : (
                    <Plus size={18} />
                  )}
                </span>
              </button>
              <AnimatePresence initial={false}>
                {expanded === index && (
                  <motion.div
                    id={`experience-${index}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2 }}
                    className="experience-description"
                  >
                    <p>{item.description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          ))}
      </div>
      <button
        className="text-link experience-more"
        aria-expanded={showAll}
        onClick={() => {
          setShowAll(!showAll);
          setExpanded(null);
        }}
      >
        {showAll ? "Show fewer roles" : `View all ${experiences.length} roles`}
        <ChevronDown size={16} className={showAll ? "rotate-180" : ""} />
      </button>
    </>
  );
}

export function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [imageError, setImageError] = useState(false);
  return (
    <article className="project-card">
      <a
        className={`project-image project-${project.tone}`}
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.linkLabel || "Visit"} ${project.title} (opens in a new tab)`}
      >
        {imageError ? (
          <span className="image-fallback">
            Preview unavailable. Visit {project.title}.
          </span>
        ) : (
          <Image
            src={project.image}
            alt={`${project.title} website screenshot`}
            fill
            sizes="(min-width: 1000px) 380px, (min-width: 600px) 45vw, 90vw"
            onError={() => setImageError(true)}
          />
        )}
        <span className="project-visit">
          <ArrowUpRight size={20} />
        </span>
        {project.linkLabel && (
          <span className="project-link-label">{project.linkLabel}</span>
        )}
      </a>
      <div className="project-meta">
        <span>{project.category}</span>
        <span>0{index + 1}</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-bottom">
        <div className="project-tech-badges">
          {project.tech.map((t) => {
            const icon = techIconMap[t];
            return (
              <span key={t} className="project-tech-badge">
                {icon && (
                  <Image
                    src={icon}
                    alt=""
                    width={14}
                    height={14}
                    className="project-tech-icon"
                  />
                )}
                <span>{t}</span>
              </span>
            );
          })}
        </div>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source code`}
            className="project-code-link"
          >
            <Code2 size={16} /> Code
          </a>
        )}
      </div>
    </article>
  );
}

export function TechStackInteractive() {
  const [activeCategory, setActiveCategory] = useState<string>("Languages");

  const filtered = techStackItems.filter((item) => item.category === activeCategory);

  return (
    <div className="tech-stack-wrapper">
      <div className="tech-filter-bar" role="tablist" aria-label="Technology categories">
        {techStackCategories.map((cat) => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            className={`tech-filter-pill ${activeCategory === cat ? "is-active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
            {activeCategory === cat && (
              <span className="tech-count">
                {techStackItems.filter((i) => i.category === cat).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="tech-grid" role="tabpanel">
        {filtered.map((item) => (
          <div key={item.name} className="tech-item-card group">
            <div className={`tech-item-logo-box ${item.whiteBg ? "is-white-bg" : ""}`}>
              <Image
                src={item.src}
                alt={item.name}
                width={38}
                height={38}
                className="tech-item-img"
              />
            </div>
            <div className="tech-item-details">
              <span className="tech-item-name">{item.name}</span>
              <span className="tech-item-cat">{item.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
