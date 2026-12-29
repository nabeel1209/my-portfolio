import type { Config } from "tailwindcss";

/** Colors, type and spacing live in src/app/globals.css; Tailwind only adds its base and a few utilities. */
const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
};
export default config;
