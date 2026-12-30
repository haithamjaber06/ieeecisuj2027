import { Bebas_Neue, Inter } from "next/font/google";
import BehindWebsite from "@/components/BehindWebsite/BehindWebsite";
import Eid from "@/components/Eid/Eid";
import Footer from "@/components/Footer/Footer";
import Nav from "@/components/Nav/Nav";
import { webmaster } from "@/lib/content";
import { pageMetadata, SITE_NAME } from "@/lib/metadata";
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

export const metadata = {
  ...pageMetadata({
    description:
      "The IEEE Computational Intelligence Society student chapter at the University of Jordan. We teach AI and related skills.",
  }),
  metadataBase: new URL("https://ieeecis-uj.org"),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
};

export const viewport = { themeColor: "#050508" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${bebas.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="btn btn-sky skip" href="#content">
          Skip to content
        </a>
        <Nav />
        <main id="content" tabIndex={-1}>
          {children}
          <div className="wrap">
            <BehindWebsite webmaster={webmaster} />
          </div>
        </main>
        <Footer />
        <Eid />
      </body>
    </html>
  );
}
