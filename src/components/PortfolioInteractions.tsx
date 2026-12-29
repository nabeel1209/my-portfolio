"use client";

import Image from "next/image";
import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { portfolio } from "@/data/portfolio";

const logo = new URL("../../public/images/LOGO.png", import.meta.url).href;
const links = [
  ...portfolio.navigation,
  { label: "Contact", href: "#contact" },
];

/** The href of the section at reading height, or an empty string in the hero. */
function useCurrentSection() {
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const visible = new Set<string>();
    const watch = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) =>
          visible[isIntersecting ? "add" : "delete"](`#${target.id}`),
        );
        setCurrent(links.findLast(({ href }) => visible.has(href))?.href ?? "");
      },
      { rootMargin: "-40% 0px -59% 0px" },
    );
    links.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) watch.observe(section);
    });
    return () => watch.disconnect();
  }, []);
  return current;
}

/** On the hero the header has no background of its own; past it, it becomes a solid bar. */
export function PortfolioHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const current = useCurrentSection();
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const control = new AbortController();
    const { signal } = control;
    addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Escape") return;
        setOpen(false);
        menuButton.current?.focus();
      },
      { signal },
    );
    // The menu covers the screen: hold the page behind it still and out of reach.
    const root = document.documentElement;
    const behind = document.querySelectorAll<HTMLElement>("main, footer, .skip-link");
    root.style.overflow = "hidden";
    behind.forEach((element) => (element.inert = true));
    matchMedia("(min-width: 56.25em)").addEventListener(
      "change",
      () => setOpen(false),
      { signal },
    );
    return () => {
      control.abort();
      root.style.overflow = "";
      behind.forEach((element) => (element.inert = false));
    };
  }, [open]);
  return (
    <header className={`site-header${scrolled ? " is-bar" : ""}${open ? " is-open" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="wordmark" aria-label="Nabeel, back to top">
          <span className="wordmark-logo">
            <Image
              src={logo}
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
          {links.map((link) => (
            <a
              href={link.href}
              key={link.label}
              aria-current={current === link.href ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={open ? "mobile-navigation" : undefined}
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <span className="menu-lines" aria-hidden="true" />
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={current === link.href ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="mobile-cv" href={portfolio.cv} download>
            Download CV <Download size={18} aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
