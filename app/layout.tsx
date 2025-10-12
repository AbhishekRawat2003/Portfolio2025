// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import About from "./pages/about/page";
import Projects from "./pages/projects/page";
import Contact from "./pages/contact/page";

export const metadata: Metadata = {
  title: "Abhishek Rawat | Software Developer Portfolio",
  description:
    "Explore the portfolio of Abhishek Rawat — a passionate software developer skilled in Python, JavaScript, Next.js, and full-stack web development. View projects, education, and contact details.",
  keywords: [
    "Abhishek Rawat",
    "Software Developer",
    "Full Stack Developer",
    "Next.js Portfolio",
    "Web Developer",
    "Python Developer",
    "JavaScript Developer",
    "Frontend Developer",
    "React Developer",
    "Portfolio Website",
  ],
  authors: [{ name: "Abhishek Rawat", url: "https://github.com/AbhishekRawat2003" }],
  creator: "Abhishek Rawat",
  publisher: "Abhishek Rawat",
  metadataBase: new URL("https://portfolio2025-abhishekrawat2003.vercel.app"),
  openGraph: {
    title: "Abhishek Rawat | Software Developer Portfolio",
    description:
      "Discover Abhishek Rawat’s software development journey, skills, and projects in Python, JavaScript, and Next.js.",
    url: "https://portfolio2025-abhishekrawat2003.vercel.app",
    siteName: "Abhishek Rawat Portfolio",
    images: [
      {
        url: "/assets/image.jpeg",
        width: 1200,
        height: 630,
        alt: "Abhishek Rawat Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Rawat | Software Developer Portfolio",
    description:
      "Portfolio of Abhishek Rawat — Software Developer skilled in Python, JavaScript, and full-stack web technologies.",
    images: ["/assets/image.jpeg"],
    creator: "@abhishekrawat",
  },
  alternates: {
    canonical: "https://portfolio2025-abhishekrawat2003.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Site Verification */}
        <meta
          name="google-site-verification"
          content="YOUR_GOOGLE_VERIFICATION_CODE_HERE"
        />
        {/* Schema.org structured data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Abhishek Rawat",
              url: "https://portfolio2025-abhishekrawat2003.vercel.app",
              sameAs: [
                "https://github.com/AbhishekRawat2003",
                "https://www.linkedin.com/in/abhishekrawat2003",
              ],
              jobTitle: "Software Developer",
              worksFor: {
                "@type": "Organization",
                name: "Freelancer / Fresher",
              },
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Uttarakhand Technical University, Dehradun",
              },
              knowsAbout: [
                "JavaScript",
                "Next.js",
                "Python",
                "React",
                "Web Development",
                "APIs",
                "Docker",
                "MySQL",
              ],
            }),
          }}
        />
      </head>
      <body>
        {children}
        <About />
        <Projects />
        <Contact />
      </body>
    </html>
  );
}
