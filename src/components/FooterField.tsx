"use client";

import { ArrowUp } from "lucide-react";
import type { FocusEvent } from "react";
import { portfolio } from "@/data/portfolio";

/**
 * The violet field at the very end. It is pinned to the bottom of the screen
 * underneath the contact stage, which lifts off it like a curtain.
 */
export function FooterField() {
  // Pinned links count as "in view" to the browser even while they are still
  // covered, so keyboard focus has to open the curtain itself.
  function uncover(event: FocusEvent<HTMLElement>) {
    if (event.target.matches(":focus-visible"))
      scrollTo({ top: document.documentElement.scrollHeight });
  }

  return (
    <div className="footer-field" onFocus={uncover}>
      <div className="container">
        <nav aria-label="Profiles and CV">
          {portfolio.socials.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
          <a href={portfolio.cv} aria-label="Download CV" download>
            CV
          </a>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {portfolio.name}, {portfolio.location}
        </span>
        <a href="#top">
          Back to top <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
