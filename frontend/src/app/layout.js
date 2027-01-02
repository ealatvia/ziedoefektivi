import "./globals.css";
import { getGlobal } from "../utils/strapi";
import { buildMetadata } from "../utils/seo";
import { GCScript } from "next-goatcounter";
import "@fontsource-variable/inter/opsz-italic.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/elements/CookieBanner";
import { CookiesNextProvider } from "cookies-next";
import { FacebookPixel } from "@/components/elements/FacebookPixel";

export async function generateMetadata() {
  const global = await getGlobal();

  return buildMetadata(global, {});
}

export default async function RootLayout({ children }) {
  const global = await getGlobal();

  return (
    <html lang="lv" className="h-full">
      <CookiesNextProvider pollingOptions={{ enabled: true, intervalMs: 1000 }}>
        <head>
          {/* Google Tag Manager: consent defaults (denied until the cookie banner is accepted) */}
          <script
            dangerouslySetInnerHTML={{
              __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  });
`,
            }}
          />
          {/* Google Tag Manager snippet, as provided by Google */}
          <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5RB27HVL"></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
`,
            }}
          />
          {global.goatcounterId && (
            <GCScript siteUrl={`https://${global.goatcounterId}.goatcounter.com/count`} />
          )}
          {global.facebookPixelId && (
            <FacebookPixel pixelId={global.facebookPixelId} />
          )}
        </head>
        <body className="flex min-h-full flex-col">
          <Navbar global={global} />
          {children}
          <Footer global={global} />
          <CookieBanner facebookPixelId={global.trackersFacebookPixelId} />
        </body>
      </CookiesNextProvider>
    </html>
  );
}
