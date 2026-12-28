import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const site = "https://nabeelmuhammad.my.id";
const title = `${portfolio.name} | ${portfolio.role}`;
const description =
  "Nabeel Muhammad, data scientist and software engineer. Information Systems student at Universitas Indonesia. Machine learning, data analysis, web and mobile.";
const shareImage = {
  url: "/images/share.jpg",
  width: 1200,
  height: 630,
  alt: "Nabeel Muhammad, Data Scientist & Software Engineer, with an illustrated portrait",
};

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title,
  description,
  authors: [{ name: portfolio.name, url: site }],
  creator: portfolio.name,
  alternates: { canonical: site },
  openGraph: {
    title,
    description,
    url: site,
    siteName: portfolio.name,
    locale: "en_US",
    type: "website",
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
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
      "@type": "ProfilePage",
      "@id": `${site}/#page`,
      url: site,
      name: title,
      description,
      inLanguage: "en",
      isPartOf: { "@id": `${site}/#website` },
      mainEntity: { "@id": `${site}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site}/#person`,
      name: portfolio.name,
      url: site,
      image: `${site}${portfolio.portrait}`,
      description: portfolio.summary,
      jobTitle: portfolio.role,
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Indonesia",
        url: "https://www.ui.ac.id",
      },
      sameAs: portfolio.socials.map((social) => social.href),
      knowsAbout: [
        "Data Science",
        "Machine Learning",
        "Software Engineering",
        "Web Development",
        "Database Systems",
        "Python",
        "TypeScript",
        "Next.js",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site}/#website`,
      url: site,
      name: portfolio.name,
      publisher: { "@id": `${site}/#person` },
      inLanguage: "en",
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
