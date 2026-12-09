import "./globals.css";
import { Inter } from "next/font/google";
import Header from "../components/Header";
import ChristmasEffects from "../components/ChristmasEffects";
import Footer from "../components/Footer";
import ViewTransitionProvider from "../components/ViewTransitionProvider";
import { LanguageProvider } from "../components/LanguageProvider";
import SinonEasterEgg from "../components/SinonEasterEgg";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>

      <body className={inter.className}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.dataset.theme=t;}catch(e){}})();`,
          }}
        />
        <LanguageProvider>
          <ChristmasEffects />
          <SinonEasterEgg />
          <Header />

          <ViewTransitionProvider>
            {children}
          </ViewTransitionProvider>

          <Footer />
        </LanguageProvider>
      </body>
      <Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=G-Z3JG2E8KMV" />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-Z3JG2E8KMV');
          `,
        }}
      />
    </html>
  );
}
