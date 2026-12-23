import "./globals.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "@/components/navigations/navbar";
import { assistant } from "@/lib/fonts";

import { METADATA } from "@/lib/texts";
import { SITE_URL } from "@/lib/constants";
import { SessionProvider } from "next-auth/react";
import { GoogleTagManager } from "@next/third-parties/google";

export const metadata = {
   metadataBase: new URL(SITE_URL),
   title: {
      template: `%s | ${METADATA.siteTitle}`,
      default: METADATA.siteTitle,
   },
   description: METADATA.homePage.description,
   keywords: [
      "שמלות צנועות",
      "שמלות צנועות להשכרה",
      "שמלות ערב להשכרה",
      "שמלות ערב צנועות",
      "תהילה בר-לב",
      "שמלות לאירועים צנועות",
      "השכרת שמלות ערב באשקלון"
   ],
   alternates: {
      canonical: "./",
   },
   robots: {
      index: true,
      follow: true,
      googleBot: {
         index: true,
         follow: true,
         "max-image-preview": "large",
         "max-snippet": -1,
         "max-video-preview": -1,
      },
   },
   openGraph: {
      type: "website",
      locale: "he_IL",
      url: SITE_URL,
      siteName: METADATA.siteTitle,
      title: METADATA.siteTitle,
      description: METADATA.homePage.description,
   },
   twitter: {
      card: "summary_large_image",
      title: METADATA.siteTitle,
      description: METADATA.homePage.description,
   },
};

export default async function RootLayout({ children }) {
   return (
      <html lang="he" dir="rtl">
         <GoogleTagManager gtmId="GTM-5BZ9KN4L" />
         <body
            className={`${assistant.className} h-dvh flex flex-col text-xl overflow-auto`}
         >
            <SessionProvider>
               <header>
                  <Navbar />
               </header>
               <main className="w-full h-full flex-grow flex flex-col">{children}</main>
            </SessionProvider>
         </body>
      </html>
   );
}
