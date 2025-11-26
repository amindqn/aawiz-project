import type { Metadata } from "next";
import Link from "next/link";
import { Manrope, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import "@/styles/globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aawiz Demo | Next.js App Router",
  description: "Form validation with Zod and dashboard data fetching demo.",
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
      className={`${manrope.variable} ${spaceGrotesk.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased transition-colors duration-200">
        <ThemeProvider>
          <div className="min-h-screen">
            <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/70 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/70">
              <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-600 text-sm font-bold text-white shadow-lg shadow-indigo-600/30">
                    AW
                  </span>
                  <div className="flex flex-col leading-tight">
                    <span className="font-display text-lg font-semibold">Aawiz</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      Next.js 14 App Router
                    </span>
                  </div>
                </Link>
                <nav className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <Link
                    href="/"
                    className="rounded-lg px-3 py-2 transition hover:bg-slate-100 dark:hover:bg-slate-800/70"
                  >
                    Form
                  </Link>
                  <Link
                    href="/dashboard"
                    className="rounded-lg px-3 py-2 transition hover:bg-slate-100 dark:hover:bg-slate-800/70"
                  >
                    Dashboard
                  </Link>
                  <ThemeToggle />
                </nav>
              </div>
            </header>
            <main className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-10 sm:px-6 lg:px-8">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
