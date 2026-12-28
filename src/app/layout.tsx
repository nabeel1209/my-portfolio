import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import "./globals.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";

config.autoAddCss = false;

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://nabeelmuhammad.my.id"),
  title: `${portfolio.name} | ${portfolio.role}`,
  description:
    "Nabeel Muhammad is a data scientist and software engineer studying Information Systems at Universitas Indonesia, working in machine learning, data analysis, and web and mobile software.",
  keywords: [
    "Nabeel Muhammad",
    "Universitas Indonesia",
    "Information Systems",
    "Data Science",
    "Software Engineering",
    "Web Development",
    "Full Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "Business Analytics",
    "Data Analytics",
    "Portfolio",
  ],
  authors: [{ name: "Nabeel Muhammad", url: "https://nabeelmuhammad.my.id" }],
  creator: "Nabeel Muhammad",
  publisher: "Nabeel Muhammad",
  alternates: {
    canonical: "https://nabeelmuhammad.my.id",
  },
  openGraph: {
    title: "Nabeel Muhammad",
    description:
      "Data Scientist and Software Engineer. Explore my work in data science, machine learning, and full-stack development.",
    url: "https://nabeelmuhammad.my.id",
    siteName: "Nabeel Muhammad Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/nabeel-portrait.jpg",
        width: 1254,
        height: 1254,
        alt: "Illustrated portrait of Nabeel Muhammad, Data Scientist and Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nabeel Muhammad",
    description:
      "Data Scientist and Software Engineer. Explore my work in data science, machine learning, and full-stack development.",
    images: ["/images/nabeel-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://nabeelmuhammad.my.id/#person",
      name: "Nabeel Muhammad",
      url: "https://nabeelmuhammad.my.id",
      image: "https://nabeelmuhammad.my.id/images/nabeel-portrait.jpg",
      jobTitle: portfolio.role,
      worksFor: {
        "@type": "EducationalOrganization",
        name: "Universitas Indonesia",
      },
      sameAs: [
        "https://github.com/nabeel1209",
        "https://www.linkedin.com/in/nabeelmuhammad12/",
      ],
      knowsAbout: [
        "Software Engineering",
        "Web Development",
        "Data Science",
        "Machine Learning",
        "Database Systems",
        "Python",
        "TypeScript",
        "Next.js",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://nabeelmuhammad.my.id/#website",
      url: "https://nabeelmuhammad.my.id",
      name: "Nabeel Muhammad Portfolio",
      description:
        "Portfolio of Nabeel Muhammad - Information Systems student at Universitas Indonesia specializing in data science and software engineering.",
      publisher: {
        "@id": "https://nabeelmuhammad.my.id/#person",
      },
      inLanguage: "en-US",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
