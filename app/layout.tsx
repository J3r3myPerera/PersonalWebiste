import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const hanken = localFont({
  src: "./fonts/HankenGrotesk-latin.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-hanken",
});

const title = "Jeremy Perera, Software Engineer in Colombo";
const description =
  "Jeremy Perera is a software engineer at IFS in Colombo and a First Class Honours graduate in Software Engineering, working in web, backend and machine learning.";

export const metadata: Metadata = {
  metadataBase: new URL("https://jeremyperera.com"),
  title,
  description,
  keywords: [
    "Jeremy Perera",
    "Dinuka Perera",
    "Software Engineer",
    "First Class Honours",
    "Federated Learning",
    "IFS",
    "Portfolio",
    "Sri Lanka",
  ],
  authors: [{ name: "Jeremy Perera" }],
  openGraph: { title, description, type: "website", locale: "en_GB" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={hanken.variable}
    >
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
