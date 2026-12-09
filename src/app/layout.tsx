import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/site/theme-provider";
import "./globals.css";

/** PP Neue Montreal Variable — la familia oficial de FDS (licenciada, repo privado). */
const ppNeue = localFont({
  src: "../fonts/PPNeueMontreal-Variable.woff2",
  variable: "--font-pp-neue",
  weight: "100 900",
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Polen — Design System",
    template: "%s · Polen",
  },
  description:
    "El design system de FDS: tokens, componentes y patrones de motion documentados con previews en vivo y código real.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${ppNeue.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-fg"
          >
            Saltar al contenido
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
