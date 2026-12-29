# Nabeel Muhammad

The source of my portfolio, live at [nabeelmuhammad.my.id](https://nabeelmuhammad.my.id).

I'm an Information Systems undergraduate at Universitas Indonesia, working in data science and software engineering. I turn data into answers people can act on, and ideas into web and mobile software they can use.

[CV](public/pdfs/CV-NabeelMuhammad.pdf) · [LinkedIn](https://www.linkedin.com/in/nabeelmuhammad12/) · [GitHub](https://github.com/nabeel1209) · [Email](mailto:nabeelmuhammad1209@gmail.com)

## Experience

| Role | Where | When |
| --- | --- | --- |
| Data Scientist (internship) | GoTo Group | Jun 2026 – Present |
| Freelance Web Developer | Colony Garden | Dec 2026 – Jan 2027 |
| Teaching Assistant | Universitas Indonesia | Jan 2025 – Dec 2026 |
| Software Engineer (internship) | Mitra Galperti | Jun 2025 – Dec 2025 |
| Frontend Developer | UI Women in Business | Mar 2025 – May 2025 |

The website and the CV have the details, along with earlier roles.

## Projects

| Project | What it is | Built with |
| --- | --- | --- |
| [Colony Garden](https://colonygardenid.com/) | A bilingual website for a Jakarta garden company, with free consultations through WhatsApp | Astro, Tailwind CSS |
| [UI Women in Business](https://uiwomeninbusiness.com/) | A student-led platform for mentorship, career events, and leadership resources | Next.js, Tailwind CSS |
| [Sehanta](https://sehanta.beel.my.id/) | Clinic management: patient registration, therapist scheduling, and financial reporting | Next.js, TypeScript |
| [Jajan Jogja](https://github.com/orgs/PBP-A02-2024/repositories) | Finding local food and planning a visit to Yogyakarta, on web and mobile | Django, Flutter |
| [DocuForge](https://github.com/Docu-Forge) | Drafting contracts and managing legal documents | Next.js, Supabase |
| Ca-Chat | Real-time personal messaging | Next.js, Firebase |

## About this website

- **Hero:** the portrait breaks into clusters of points and gathers again. The points are drawn on a plain canvas, in [`swarm.ts`](src/components/swarm.ts).
- **Expertise:** a k-means clustering you can watch, in [`ClusterPlot.tsx`](src/components/ClusterPlot.tsx).
- **Contact form:** messages arrive in Telegram. The endpoint checks its input, limits how often one visitor can send, and has a trap for bots.
- **Accessibility:** it works by keyboard, and motion is reduced for visitors who ask for that.

It is built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS with hand-written styles. The design decisions are written down in [`DESIGN.md`](DESIGN.md).

## Run it locally

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

The contact form needs a Telegram bot. Everything else works without it. Create `.env.local`:

```bash
TELEGRAM_BOT_TOKEN=   # from @BotFather
TELEGRAM_CHAT_ID=     # the chat that receives the messages
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run lint` | Checks the code with ESLint |
| `npm run build` | Builds for production |
| `npm start` | Serves the production build |

There is also a [`Dockerfile`](Dockerfile), which serves the site on port 3000.

## Where things are

| Path | Contents |
| --- | --- |
| [`src/data/portfolio.ts`](src/data/portfolio.ts) | Name, summary, skills, and links. Start here to change the content |
| [`src/data/work.ts`](src/data/work.ts) | Roles, projects, and tools, with their pictures |
| [`src/app/page.tsx`](src/app/page.tsx) | The page and the order of its sections |
| [`src/app/globals.css`](src/app/globals.css) | Colors, type, and layout |
| [`src/app/api/contact`](src/app/api/contact) | The contact form endpoint |
| [`src/components`](src/components) | One file per interactive part |
| [`public`](public) | Images and the CV |
