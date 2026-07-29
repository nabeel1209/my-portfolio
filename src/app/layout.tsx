import type { Metadata } from "next";
import { Inter, Poppins, Sora } from "next/font/google";
import "./globals.css";
import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

config.autoAddCss = false

const inter = Inter({ subsets: ["latin"] , variable:'--font-inter'});
const poppins = Poppins({subsets:["latin"], variable:'--font-poppins', weight:['100', '200', '300', '400', '500', '600', '700', '800', '900']});
const sora = Sora({subsets:['latin'], variable:'--font-sora'})

export const metadata: Metadata = {
  metadataBase: new URL("https://nabeelmuhammad.my.id"),
  title: "Nabeel Muhammad",
  description: "Nabeel Muhammad is an Information Systems student at Universitas Indonesia specializing in software engineering, web development, and data science. Explore my projects, skills, and experiences.",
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
    description: "Explore my projects, skills, and experiences in web development, software engineering, and data science.",
    url: "https://nabeelmuhammad.my.id",
    siteName: "Nabeel Muhammad Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/fotodiri.png",
        width: 1200,
        height: 630,
        alt: "Nabeel Muhammad - Software Engineer & Data Specialist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nabeel Muhammad",
    description: "Explore my journey in software engineering, web development, and data science.",
    images: ["/images/fotodiri.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://nabeelmuhammad.my.id/#person",
      "name": "Nabeel Muhammad",
      "url": "https://nabeelmuhammad.my.id",
      "image": "https://nabeelmuhammad.my.id/images/fotodiri.png",
      "jobTitle": "Software Engineer & Data Specialist",
      "worksFor": {
        "@type": "EducationalOrganization",
        "name": "Universitas Indonesia"
      },
      "sameAs": [
        "https://github.com/nabeel1209",
        "https://www.linkedin.com/in/nabeelmuhammad12/"
      ],
      "knowsAbout": [
        "Software Engineering",
        "Web Development",
        "Data Science",
        "Machine Learning",
        "Database Systems",
        "Python",
        "TypeScript",
        "Next.js"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://nabeelmuhammad.my.id/#website",
      "url": "https://nabeelmuhammad.my.id",
      "name": "Nabeel Muhammad Portfolio",
      "description": "Portfolio of Nabeel Muhammad - Information Systems student at Universitas Indonesia specializing in software engineering and data science.",
      "publisher": {
        "@id": "https://nabeelmuhammad.my.id/#person"
      },
      "inLanguage": "en-US"
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${sora.variable} ${poppins.variable} bg-[#09090b] text-[#f4f4f5] w-full min-h-screen flex flex-col items-center overflow-x-hidden selection:bg-white selection:text-black`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics/>
        <SpeedInsights/>
      </body>
    </html>
  );
}

