import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Laxmi Khatri | Full Stack Developer",
  description: "Full Stack Developer specializing in MERN stack, Next.js, AI integration, and cloud infrastructure. Experienced with real-time systems, DevOps, and leading development teams.",
  keywords: "Full Stack Developer, MERN, Next.js, React, Node.js, TypeScript, AI, Cloud, AWS, Docker",
  authors: [{ name: "Laxmi Khatri" }],
  openGraph: {
    title: "Laxmi Khatri | Full Stack Developer",
    description: "Full Stack Developer specializing in MERN stack, Next.js, AI integration, and cloud infrastructure.",
    url: "https://laxmikhatri.com",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
