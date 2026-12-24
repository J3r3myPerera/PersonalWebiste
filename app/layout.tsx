import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const display = Red_Hat_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
});

const text = Red_Hat_Text({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-text",
});

const title = "Jeremy Perera, Software Engineer and Researcher in Colombo";
const description =
  "Jeremy Perera is a software engineer and researcher in Colombo with a First Class Honours degree. Projects in web, backend and machine learning, plus open source work.";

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
  themeColor: "#eceff3",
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
      className={`${display.variable} ${text.variable}`}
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
