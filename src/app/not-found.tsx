import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="contact-stage lost">
      <div className="container">
        <h1>
          Page
          <br />
          not found
        </h1>
        <p>Let’s get you back on track.</p>
        <div>
          <Link className="button button-light" href="/">
            Back to Home
          </Link>
          {["Work", "Contact"].map((name) => (
            <a className="lost-link" key={name} href={`/#${name.toLowerCase()}`}>
              {name}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
