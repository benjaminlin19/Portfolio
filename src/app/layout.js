/**
 * The shell around every page: fonts, header, footer, global styles.
 */
// Fonts are bundled with the site (no request to Google = faster first paint).
import "@fontsource/chakra-petch/500.css"; // squared techno font for headings
import "@fontsource/chakra-petch/700.css";
import "@fontsource/jetbrains-mono/400.css"; // monospace for small labels / numbers
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";
import siteConfig from "@/site.config";

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Portfolio`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.intro,
  openGraph: {
    title: `${siteConfig.name} — Portfolio`,
    description: siteConfig.intro,
    type: "website",
  },
};

export const viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Marks that JavaScript is on, so fade-ins only hide content when they can also reveal it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');",
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
