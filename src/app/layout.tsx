import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Abreham Shewaye | Full-Stack Developer Portfolio",
  description: "Portfolio of Abreham Shewaye, a 2025 Computer Science graduate and Full-Stack Developer specializing in Laravel, Node, Express, React, Inertia, JWT, MongoDB, and MySQL.",
  keywords: ["Abreham Shewaye", "Full-Stack Developer", "Next.js Portfolio", "Laravel", "React", "InertiaJS", "NodeJS", "ExpressJS", "Computer Science Graduate 2025"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Inline script to prevent theme flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })()
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col relative selection:bg-indigo-500 selection:text-white dark:selection:bg-indigo-400 dark:selection:text-zinc-900">
        {/* Noise overlay */}
        <div className="noise-overlay absolute inset-0 z-50 pointer-events-none" />
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col z-10 relative">
          {children}
        </div>
      </body>
    </html>
  );
}
