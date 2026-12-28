export const portfolio = {
  name: "Nabeel Muhammad",
  role: "Data Scientist & Software Engineer",
  roleLines: ["Data Scientist", "Software", "Engineer."],
  summary:
    "I turn data into answers people can act on, and ideas into web and mobile software they can use.",
  email: "nabeelmuhammad1209@gmail.com",
  portrait: "/images/nabeel-portrait.jpg",
  cv: "/pdfs/CV-NabeelMuhammad.pdf",
  location: "Indonesia",
  skills: [
    "Python",
    "PyTorch",
    "PostgreSQL",
    "TypeScript",
    "Next.js",
    "Django",
    "Scikit-learn",
    "React Native",
  ],
  navigation: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
    { label: "Expertise", href: "#expertise" },
    { label: "Tech Stack", href: "#tech-stack" },
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/nabeel1209" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/nabeelmuhammad12/",
    },
    { label: "Instagram", href: "https://www.instagram.com/nblmhd__/" },
    { label: "X", href: "https://x.com/addictedtomath" },
  ],
};

/** `color` and `ink` come from each project’s own screen; keep their contrast at 4.5 or more. */
export const projects = [
  {
    title: "Colony Garden",
    category: "Business website",
    description:
      "A bilingual website for a Jakarta garden company, from its services to a free consultation on WhatsApp.",
    image: "/images/projects/colony-garden.webp",
    tech: ["Astro", "Tailwind CSS"],
    href: "https://colonygardenid.com/",
    github: null,
    color: "#1f6a19",
    ink: "#f8f5ea",
  },
  {
    title: "UI Women in Business",
    category: "Community & events",
    description:
      "A student-led platform for mentorship, career events, and leadership resources.",
    image: "/images/projects/UIWB-website.png",
    tech: ["Next.js", "Tailwind CSS"],
    href: "https://uiwomeninbusiness.com/",
    github: null,
    color: "#efcfd5",
    ink: "#1f3f86",
  },
  {
    title: "Sehanta",
    category: "Healthcare platform",
    description:
      "Patient registration, therapist scheduling, and financial reporting in one clinic management platform.",
    image: "/images/projects/sehanta.png",
    tech: ["Next.js", "TypeScript"],
    href: "https://sehanta.beel.my.id/",
    github: null,
    color: "#0a7d57",
    ink: "#ffffff",
  },
  {
    title: "Jajan Jogja",
    category: "Web & mobile application",
    description:
      "A culinary tourism platform for finding local food and planning a visit to Yogyakarta.",
    image: "/images/projects/jajan-jogja.png",
    tech: ["Django", "Flutter"],
    href: "https://github.com/orgs/PBP-A02-2024/repositories",
    linkLabel: "View source",
    github: "https://github.com/orgs/PBP-A02-2024/repositories",
    color: "#ebe7df",
    ink: "#7c1d08",
  },
  {
    title: "DocuForge",
    category: "Document workflows",
    description:
      "A legal document generation platform for drafting contracts and managing documents.",
    image: "/images/projects/docuforge.png",
    tech: ["Next.js", "Supabase"],
    href: "https://github.com/Docu-Forge",
    linkLabel: "View source",
    github: "https://github.com/Docu-Forge",
    color: "#2b2f7a",
    ink: "#ffffff",
  },
  {
    title: "Ca-Chat",
    category: "Real-time communication",
    description:
      "A messaging application built for real-time personal conversations.",
    image: "/images/projects/ca-chat.png",
    tech: ["Next.js", "Firebase"],
    href: "/images/projects/ca-chat.png",
    linkLabel: "View screenshot",
    github: null,
    color: "#b9b9e6",
    ink: "#2a2258",
  },
  {
    title: "Personal Portfolio",
    category: "Design & development",
    description:
      "My earlier portfolio, bringing together projects, technical skills, and experience.",
    image: "/images/projects/portfolio-website.png",
    tech: ["Next.js", "Tailwind CSS"],
    href: "https://github.com/nabeel1209/my-portfolio",
    linkLabel: "View source",
    github: "https://github.com/nabeel1209/my-portfolio",
    color: "#262a32",
    ink: "#f8fafc",
  },
];

export const capabilities = [
  {
    title: "Data science & machine learning",
    description:
      "Exploring data, testing hypotheses, and training models that answer a real question.",
    tools: "Python · Pandas · Scikit-learn · PyTorch",
    icon: "chart",
    featured: true,
  },
  {
    title: "Full-stack development",
    description:
      "Responsive websites with considered interactions and reusable components.",
    tools: "React · Next.js · TypeScript",
    icon: "code",
    featured: false,
  },
  {
    title: "Backend & databases",
    description:
      "APIs and data models that give analysis and interfaces a dependable foundation.",
    tools: "Django · Spring Boot · PostgreSQL",
    icon: "database",
    featured: false,
  },
  {
    title: "Design meets development",
    description:
      "Translating UI/UX designs into working web and mobile experiences, down to the details.",
    tools: "Figma · Tailwind CSS · React Native",
    icon: "design",
    featured: false,
  },
];

export interface Course {
  name: string;
  date: string;
  note?: string;
}

export interface Experience {
  /** Set when another section links straight to this entry. */
  id?: string;
  role: string;
  /** The result of the role in one plain sentence, taken from its points. */
  headline: string;
  company: string;
  date: string;
  type: string;
  logo: string;
  points?: string[];
  tools?: string;
  courses?: Course[];
}

export const teachingCourses: Course[] = [
  { name: "Big Data Management", date: "Aug 2026 – Dec 2026" },
  {
    name: "Enterprise Application Architecture & Programming",
    date: "Aug 2026 – Dec 2026",
  },
  {
    name: "Database",
    date: "Jan 2026 – Jun 2026",
    note: "Guided hands-on exercises in database design, SQL, and query optimization, and gave feedback on assignments.",
  },
  {
    name: "Introduction to Statistics",
    date: "Jul 2025 – Dec 2025",
    note: "Ran review sessions on probability and hypothesis testing, and helped students use statistical tools to interpret data.",
  },
  {
    name: "Programming Foundations 2",
    date: "Jan 2025 – Jun 2025",
    note: "Taught object-oriented Java and data structures, and helped students debug and improve their code.",
  },
];

export const experiences: Experience[] = [
  {
    role: "Data Scientist",
    headline:
      "Training search to find the right help article, even when people word the question differently.",
    company: "GoTo Group",
    date: "Jun 2026 – Present",
    type: "Internship",
    logo: "/images/experiences/goto.webp",
    points: [
      "Trained search models to find the right help article even when people word the question differently. In offline tests, they ranked results 13–15% better than the base model.",
      "Kept those results trustworthy by testing on questions the models had not seen in training.",
      "Found a way to store search vectors in about 75% less space while still finding almost all the same articles.",
      "Compared how safely different language models answer provocative questions in Indonesian, so their risks are easier to see.",
    ],
    tools: "Python · PyTorch · Sentence Transformers",
  },
  {
    role: "Freelance Web Developer",
    headline:
      "A garden company’s website that its own team can keep up to date.",
    company: "Colony Garden",
    date: "Dec 2026 – Jan 2027",
    type: "Freelance",
    logo: "/images/experiences/colony-garden.webp",
    points: [
      "Designed and built the company’s website, so homeowners can compare 6 garden services and ask for a free consultation through WhatsApp.",
      "Set up a content management system so the client’s team can change text and photos without a developer, with checks that stop unusable photos before they reach the site.",
      "Published every page in Indonesian and English, with search titles, descriptions, and a sitemap to help people find the company on Google.",
    ],
    tools: "Astro · TypeScript · Tailwind CSS",
  },
  {
    id: "teaching",
    role: "Teaching Assistant",
    headline: "Five courses taught, from object‑oriented Java to big data.",
    company: "Universitas Indonesia",
    date: "Jan 2025 – Dec 2026",
    type: "Faculty of Computer Science",
    logo: "/images/experiences/ui.png",
    courses: teachingCourses,
  },
  {
    role: "Software Engineer",
    headline:
      "A warehouse app that shows staff what to receive, store, pick, and count.",
    company: "Mitra Galperti",
    date: "Jun 2025 – Dec 2025",
    type: "Internship",
    logo: "/images/experiences/mg.jpg",
    points: [
      "Built a mobile app that guides warehouse staff through receiving, storing, picking, and counting stock. They see their assigned tasks and scan a code to confirm the right item and location.",
      "Gave the office 16 ready-made reports, from current stock to sales orders and invoices, with Excel export for 5 of them.",
      "Built the APIs that let the mobile, web, and desktop apps work from the same data.",
      "Rebuilt the company website so buyers can look up 6 product lines on any device and ask questions through WhatsApp.",
    ],
    tools: "React Native · Next.js · Django",
  },
  {
    role: "Frontend Developer",
    headline: "One website where students find everything in a career expo.",
    company: "UI Women in Business",
    date: "Mar 2025 – May 2025",
    type: "Web development",
    logo: "/images/experiences/uiwb.webp",
    points: [
      "Built the Weekend Career Expo website with one other developer, giving students one place to find its competitions, training, seminar, and job expo.",
      "Put dates, details, and registration links together on the competition and training pages, so visitors can go straight from reading to signing up.",
      "Designed for phones first, with reusable React components that keep every page consistent.",
    ],
    tools: "Next.js · React · Tailwind CSS",
  },
  {
    role: "Information Technology Staff",
    headline: "Keeping an organization’s websites working for its members.",
    company: "FUKI Fasilkom UI",
    date: "Jun 2024 – Apr 2025",
    type: "Organization",
    logo: "/images/experiences/fuki.png",
    points: [
      "Kept the organization’s websites and web applications working for its members through development, testing, and maintenance.",
      "Made pages faster to use, and checked early that new designs could really be built.",
    ],
    tools: "HTML · CSS · JavaScript",
  },
  {
    role: "Event Staff",
    headline: "Speakers, performers, and vendors ready before each event.",
    company: "COMPFEST",
    date: "May 2024 – Nov 2024",
    type: "Organization",
    logo: "/images/experiences/compfest.png",
    points: [
      "Kept events on schedule by making sure speakers, performers, and vendors had what they needed.",
      "Had materials and supplies in place before each event started.",
    ],
  },
  {
    role: "Student Mentor",
    headline:
      "First steps in programming, from variables to simple algorithms.",
    company: "Dasar-Dasar Pemrograman 0",
    date: "Jun 2024 – Sep 2024",
    type: "Mentorship",
    logo: "/images/experiences/ddp0.jpg",
    points: [
      "Helped students take their first steps in programming, from variables and control structures to simple algorithms.",
      "Answered questions one-on-one and in groups, and followed each student’s progress to see who needed more support.",
    ],
  },
  {
    role: "Student Mentor",
    headline: "Helping students prepare for the university entrance exam.",
    company: "BETIS Fasilkom UI",
    date: "Jan 2024 – May 2024",
    type: "Mentorship",
    logo: "/images/experiences/betis.jpg",
    points: [
      "Helped students prepare for the national university entrance exam (SNBT) through mentoring and review sessions.",
    ],
  },
  {
    role: "PIC of Operational Division",
    headline: "Stage, sound, and logistics for the cohort’s event.",
    company: "Gathering CSUI 23",
    date: "Nov 2023",
    type: "Organization",
    logo: "/images/experiences/gaung.jpg",
    points: [
      "Coordinated technical operations, audiovisual staging, venue setup, and logistics for the cohort’s event.",
    ],
  },
];

export const coursesTaught = teachingCourses.length;

export const education = {
  id: "education",
  headline: "Where it started: Information Systems.",
  degree: "Undergraduate",
  school: "Universitas Indonesia",
  detail: "GPA 3.76 of 4.00",
  date: "2023 – 2027",
  logo: "/images/experiences/ui.png",
};

export interface TechItem {
  name: string;
  src: string;
  /** For dark marks that would disappear on the dark fields. */
  lightTile?: boolean;
}

/** Each tool appears once, under the work it is used for. */
export const techFields: {
  id: "analysis" | "both" | "build";
  name: string;
  items: TechItem[];
}[] = [
  {
    id: "analysis",
    name: "Analysis",
    items: [
      { name: "Pandas", src: "/images/techStack/pandas.svg", lightTile: true },
      { name: "NumPy", src: "/images/techStack/numpy.svg" },
      { name: "Scikit-Learn", src: "/images/techStack/scikit-learn.svg" },
      { name: "PyTorch", src: "/images/techStack/pytorch.svg" },
      { name: "Matplotlib", src: "/images/techStack/matplotlib.png" },
      { name: "Seaborn", src: "/images/techStack/seaborn.svg" },
    ],
  },
  {
    id: "both",
    name: "Both",
    items: [
      { name: "Python", src: "/images/techStack/python.png" },
      { name: "PostgreSQL", src: "/images/techStack/postgres.png" },
      { name: "MySQL", src: "/images/techStack/mysql.png", lightTile: true },
      { name: "Git", src: "/images/techStack/git.png" },
      { name: "Docker", src: "/images/techStack/docker.svg" },
    ],
  },
  {
    id: "build",
    name: "Build",
    items: [
      { name: "TypeScript", src: "/images/techStack/typescript.png" },
      { name: "JavaScript", src: "/images/techStack/javascript.png" },
      { name: "Go", src: "/images/techStack/golang.svg" },
      { name: "Java", src: "/images/techStack/java.png" },
      { name: "Dart", src: "/images/techStack/dart.png" },
      { name: "Next.js", src: "/images/techStack/nextjs.png" },
      { name: "Astro", src: "/images/techStack/astro.svg" },
      { name: "React", src: "/images/techStack/react.png" },
      { name: "Tailwind CSS", src: "/images/techStack/tailwind.png" },
      { name: "Spring Boot", src: "/images/techStack/spring-boot.svg" },
      { name: "Django", src: "/images/techStack/django.png" },
      { name: "Flutter", src: "/images/techStack/flutter.png" },
      { name: "Expo", src: "/images/techStack/expo.png" },
      { name: "Supabase", src: "/images/techStack/supabase.jpg" },
      { name: "Firebase", src: "/images/techStack/firebase.png" },
      { name: "NextAuth.js", src: "/images/techStack/next-auth.png" },
      { name: "Figma", src: "/images/techStack/figma.png" },
    ],
  },
];

export const techIconMap: Record<string, string> = {
  "Python": "/images/techStack/python.png",
  "Go": "/images/techStack/golang.svg",
  "Golang": "/images/techStack/golang.svg",
  "TypeScript": "/images/techStack/typescript.png",
  "JavaScript": "/images/techStack/javascript.png",
  "Java": "/images/techStack/java.png",
  "Dart": "/images/techStack/dart.png",
  "Next.js": "/images/techStack/nextjs.png",
  "React": "/images/techStack/react.png",
  "Tailwind CSS": "/images/techStack/tailwind.png",
  "Spring Boot": "/images/techStack/spring-boot.svg",
  "Django": "/images/techStack/django.png",
  "Flutter": "/images/techStack/flutter.png",
  "Expo": "/images/techStack/expo.png",
  "Pandas": "/images/techStack/pandas-white.svg",
  "NumPy": "/images/techStack/numpy.svg",
  "Scikit-learn": "/images/techStack/scikit-learn.svg",
  "Scikit-Learn": "/images/techStack/scikit-learn.svg",
  "PyTorch": "/images/techStack/pytorch.svg",
  "Matplotlib": "/images/techStack/matplotlib.png",
  "Seaborn": "/images/techStack/seaborn.svg",
  "NextAuth.js": "/images/techStack/next-auth.png",
  "PostgreSQL": "/images/techStack/postgres.png",
  "MySQL": "/images/techStack/mysql.png",
  "Supabase": "/images/techStack/supabase.jpg",
  "Firebase": "/images/techStack/firebase.png",
  "Git": "/images/techStack/git.png",
  "Docker": "/images/techStack/docker.svg",
  "Figma": "/images/techStack/figma.png",
  "UI/UX": "/images/techStack/figma.png",
  "Full-Stack": "/images/techStack/nextjs.png",
  "React Native": "/images/techStack/expo.png",
};

export const roles = [
  {
    id: "student",
    title: "Student",
    text: `Information Systems at ${education.school}, since 2023.`,
    link: "See my background",
    href: `#${education.id}`,
  },
  {
    id: "data",
    title: "Data scientist",
    text: "I explore data, build and test machine learning models, and explain what the results mean.",
    link: "Try a model",
    href: "#expertise",
  },
  {
    id: "software",
    title: "Software engineer",
    text: "I build web and mobile apps, from the database and APIs to the interface.",
    link: `See ${projects.length} projects`,
    href: "#work",
  },
  {
    id: "teaching",
    title: "Teaching assistant",
    text: `${coursesTaught} courses so far, from programming and statistics to databases and big data.`,
    link: "See the courses",
    href: "#teaching",
  },
];
