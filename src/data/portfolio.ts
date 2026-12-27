export const portfolio = {
  name: "Nabeel Muhammad",
  firstName: "Nabeel",
  role: "Software Engineer & Data Scientist",
  roleLines: ["Software", "Engineer", "Data Science."],
  summary:
    "I build thoughtful interfaces and the systems behind them. From the first interaction to the last line of code.",
  bio: "I’m Nabeel, an Information Systems student at Universitas Indonesia. I build full-stack applications and work with data: cleaning it, modeling it, and turning it into something useful. Both sides inform each other.",
  email: "nabeelmuhammad1209@gmail.com",
  portrait: "/images/fotodiri.png",
  cv: "/pdfs/CV-NabeelMuhammad.pdf",
  location: "Indonesia",
  approach: "Good software is specific about what it does.",
  approachBody:
    "I care about writing code that is readable, data that is trustworthy, and products that do exactly what they promise. Software engineering and data science share that standard.",
  skills: [
    "Next.js",
    "TypeScript",
    "Python",
    "Machine Learning",
    "PostgreSQL",
    "Full-Stack",
  ],
  navigation: [
    { label: "About", href: "#about" },
    { label: "Expertise", href: "#expertise" },
    { label: "Tech Stack", href: "#tech-stack" },
    { label: "Experience", href: "#experience" },
    { label: "Work", href: "#work" },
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

export const projects = [
  {
    title: "UI Women in Business",
    category: "Community & events",
    description:
      "A student-led platform for mentorship, career events, and leadership resources.",
    image: "/images/projects/UIWB-website.png",
    tech: ["Next.js", "Tailwind CSS"],
    href: "https://uiwomeninbusiness.com/",
    github: null,
    tone: "rose",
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
    tone: "mint",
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
    tone: "sand",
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
    tone: "lilac",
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
    tone: "blue",
  },
  {
    title: "Personal Portfolio",
    category: "Design & development",
    description:
      "My earlier portfolio, bringing together projects, technical skills, and experience.",
    image: "/images/projects/portfolio-website.png",
    tech: ["Next.js", "Tailwind CSS"],
    href: "https://nabeelmuhammad.my.id/",
    github: "https://github.com/nabeel1209/my-portfolio",
    tone: "gray",
  },
];

export const capabilities = [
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
      "APIs and data models that give an interface a dependable foundation.",
    tools: "Django · Spring Boot · PostgreSQL",
    icon: "database",
    featured: false,
  },
  {
    title: "Design meets development.",
    description:
      "Translating UI/UX designs into working web and mobile experiences, down to the details.",
    tools: "Figma · Tailwind CSS · React Native",
    icon: "design",
    featured: true,
  },
  {
    title: "Data science & analytics",
    description:
      "Turning datasets into useful analysis, visualizations, and machine learning models.",
    tools: "Python · Pandas · Scikit-learn",
    icon: "chart",
    featured: false,
  },
];

export interface Experience {
  role: string;
  company: string;
  date: string;
  description: string;
  type: string;
  logo: string;
}

export const experiences: Experience[] = [
  {
    role: "Data Scientist",
    company: "GoTo Group",
    date: "Jun 2026 – Present",
    description:
      "Developing data science models, machine learning workflows, and analytical solutions across GoTo ecosystem products.",
    type: "Internship",
    logo: "/images/experiences/goto.webp",
  },
  {
    role: "Teaching Assistant, Database",
    company: "Universitas Indonesia",
    date: "Jan 2026 – Present",
    description:
      "Teaching relational design, SQL, normalization, and transaction management through hands-on exercises and assignment feedback.",
    type: "Academic",
    logo: "/images/experiences/ui.png",
  },
  {
    role: "Teaching Assistant, Statistics",
    company: "Universitas Indonesia",
    date: "Jul 2025 – Dec 2025",
    description:
      "Supporting probability, hypothesis testing, statistical software, and data interpretation through review sessions.",
    type: "Academic",
    logo: "/images/experiences/ui.png",
  },
  {
    role: "Software Engineer",
    company: "Mitra Galperti",
    date: "Jun 2025 – Dec 2025",
    description:
      "Rebuilt the company website with Next.js and Tailwind CSS, developed RESTful APIs, and built a React Native warehouse management application.",
    type: "Internship",
    logo: "/images/experiences/mg.jpg",
  },
  {
    role: "Frontend Developer",
    company: "UI Women in Business",
    date: "Mar 2025 – May 2025",
    description:
      "Translated UI/UX designs into responsive pages and reusable React components for the organization’s event website.",
    type: "Web development",
    logo: "/images/experiences/uiwb.webp",
  },
  {
    role: "Teaching Assistant, Programming Foundations 2",
    company: "Universitas Indonesia",
    date: "Jan 2025 – Jun 2025",
    description:
      "Helping students learn object-oriented Java, inheritance, polymorphism, and data structures.",
    type: "Academic",
    logo: "/images/experiences/ui.png",
  },
  {
    role: "Information Technology Staff",
    company: "FUKI Fasilkom UI",
    date: "Jun 2024 – Apr 2025",
    description:
      "Developing and maintaining web applications, implementing UI/UX designs, and improving web performance.",
    type: "Organization",
    logo: "/images/experiences/fuki.png",
  },
  {
    role: "Event Staff",
    company: "COMPFEST",
    date: "May 2024 – Nov 2024",
    description:
      "Coordinating event logistics, speakers, performers, vendors, and operational preparation.",
    type: "Organization",
    logo: "/images/experiences/compfest.png",
  },
  {
    role: "Student Mentor",
    company: "Dasar-Dasar Pemrograman 0",
    date: "Jun 2024 – Sep 2024",
    description:
      "Teaching foundational programming, control structures, data types, and algorithms through individual and group mentoring.",
    type: "Mentorship",
    logo: "/images/experiences/ddp0.jpg",
  },
  {
    role: "Student Mentor",
    company: "BETIS Fasilkom UI",
    date: "Jan 2024 – May 2024",
    description:
      "Providing focused tutoring to help students prepare for national university entrance exams (SNBT) through mentoring and review sessions.",
    type: "Mentorship",
    logo: "/images/experiences/betis.jpg",
  },
  {
    role: "PIC of Operational Division",
    company: "Gathering CSUI 23",
    date: "Nov 2023",
    description:
      "Coordinated technical operations, audiovisual staging, venue setup, and logistical workflow for the computer science cohort event.",
    type: "Organization",
    logo: "/images/experiences/gaung.jpg",
  },
];

export interface TechItem {
  name: string;
  src: string;
  category: "Languages" | "Frameworks" | "Data Science & AI" | "Databases" | "Tools";
  whiteBg?: boolean;
}

export const techStackCategories = [
  "Languages",
  "Frameworks",
  "Data Science & AI",
  "Databases",
  "Tools",
] as const;

export const techStackItems: TechItem[] = [
  // Languages
  { name: "Python", src: "/images/techStack/python.png", category: "Languages" },
  { name: "TypeScript", src: "/images/techStack/typescript.png", category: "Languages" },
  { name: "JavaScript", src: "/images/techStack/javascript.png", category: "Languages" },
  { name: "Go (Golang)", src: "/images/techStack/golang.svg", category: "Languages" },
  { name: "Java", src: "/images/techStack/java.png", category: "Languages" },
  { name: "Dart", src: "/images/techStack/dart.png", category: "Languages" },

  // Frameworks & Web
  { name: "Next.js", src: "/images/techStack/nextjs.png", category: "Frameworks" },
  { name: "React", src: "/images/techStack/react.png", category: "Frameworks" },
  { name: "Tailwind CSS", src: "/images/techStack/tailwind.png", category: "Frameworks" },
  { name: "Spring Boot", src: "/images/techStack/spring-boot.svg", category: "Frameworks" },
  { name: "Django", src: "/images/techStack/django.png", category: "Frameworks" },
  { name: "Flutter", src: "/images/techStack/flutter.png", category: "Frameworks" },
  { name: "Expo", src: "/images/techStack/expo.png", category: "Frameworks" },

  // Data Science & AI
  { name: "Pandas", src: "/images/techStack/pandas-white.svg", category: "Data Science & AI", whiteBg: true },
  { name: "NumPy", src: "/images/techStack/numpy.svg", category: "Data Science & AI" },
  { name: "Scikit-Learn", src: "/images/techStack/scikit-learn.svg", category: "Data Science & AI" },
  { name: "PyTorch", src: "/images/techStack/pytorch.svg", category: "Data Science & AI" },
  { name: "Matplotlib", src: "/images/techStack/matplotlib.png", category: "Data Science & AI" },
  { name: "Seaborn", src: "/images/techStack/seaborn.svg", category: "Data Science & AI" },

  // Databases & Backend
  { name: "PostgreSQL", src: "/images/techStack/postgres.png", category: "Databases" },
  { name: "MySQL", src: "/images/techStack/mysql.png", category: "Databases", whiteBg: true },
  { name: "Supabase", src: "/images/techStack/supabase.jpg", category: "Databases" },
  { name: "Firebase", src: "/images/techStack/firebase.png", category: "Databases" },

  // Tools & Ecosystem
  { name: "NextAuth.js", src: "/images/techStack/next-auth.png", category: "Tools" },
  { name: "Git", src: "/images/techStack/git.png", category: "Tools" },
  { name: "Docker", src: "/images/techStack/docker.svg", category: "Tools" },
  { name: "Figma", src: "/images/techStack/figma.png", category: "Tools" },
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
