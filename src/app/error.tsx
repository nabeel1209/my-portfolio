"use client";

import { portfolio } from "@/data/portfolio";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="container section">
      <h1 className="text-3xl mb-4">The portfolio couldn’t load.</h1>
      <p className="mb-6">Please try again, or contact me directly by email.</p>
      <div className="flex flex-wrap gap-4">
        <button className="button button-light" onClick={reset}>
          Try again
        </button>
        <a className="button" href={`mailto:${portfolio.email}`}>
          Email Nabeel
        </a>
      </div>
    </main>
  );
}
