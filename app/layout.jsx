import { Bebas_Neue, Inter } from "next/font/google";
import "@/styles/tokens.css";
import "@/styles/globals.css";

// Fonts are downloaded at build time and served from our own site.
const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bebas",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const title = "IEEE CIS UJ";
const description =
  "The IEEE Computational Intelligence Society student chapter at the University of Jordan. We teach AI and related skills.";

export const metadata = {
  metadataBase: new URL("https://ieeecis-uj.org"),
  title: { default: title, template: `%s | ${title}` },
  description,
  openGraph: { title, description, siteName: title, type: "website", locale: "en_US" },
};

export const viewport = { themeColor: "#050508" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
