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
            <header className="sticky top-0 z-20 border-b border-border bg-card/80 backdrop-blur-md">
              <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 text-foreground sm:px-6 lg:px-8">
                <Link href="/" className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-indigo-600 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 dark:bg-indigo-500 dark:shadow-indigo-500/30">
                    AW
                  </span>
                  <div className="flex flex-col leading-tight">
                    <span className="font-display text-lg font-semibold">Aawiz</span>
                    <span className="text-xs text-muted-foreground">
                      Next.js 16 App Router
                    </span>
                  </div>
                </Link>
                <nav className="flex items-center gap-2 text-sm font-medium text-foreground">
                  <Link
                    href="/"
                    className="rounded-lg px-3 py-2 transition hover:bg-muted"
                  >
                    Form
                  </Link>
                  <Link
                    href="/dashboard"
                    className="rounded-lg px-3 py-2 transition hover:bg-muted"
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
