import { pinyon, playFairDisplay } from "@/lib/fonts";
import cover from "@/images/Cover.jpg";
import Link from "next/link";
import { ROUTES, SITE_URL } from "@/lib/constants";
import { METADATA } from "@/lib/texts";
import Image from "next/image";

export const metadata = METADATA.homePage;

function App() {
   return (
      <section className="h-full flex flex-col relative w-full overflow-hidden">
         {/* Optimized Background Image for LCP & Image SEO */}
         <Image
            src={cover}
            fill
            alt="תהילה בר-לב - סטודיו שמלות ערב צנועות להשכרה באשקלון"
            className="object-cover object-center -z-10"
            placeholder="blur"
            priority
         />
         <h1 className="sr-only">תהילה בר-לב - סטודיו לשמלות כלה וערב להשכרה</h1>
         
         {/* JSON-LD LocalBusiness Schema for local SEO */}
         <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
               __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "LocalBusiness",
                  "name": "סטודיו תהילה בר-לב - שמלות ערב צנועות להשכרה",
                  "description": METADATA.homePage.description,
                  "image": `${SITE_URL}/opengraph-image.jpg`,
                  "logo": `${SITE_URL}/icon.jpg`,
                  "url": SITE_URL,
                  "telephone": "+972-55-310-0884",
                  "address": {
                     "@type": "PostalAddress",
                     "streetAddress": "אשקלון, ישראל",
                     "addressLocality": "אשקלון",
                     "addressCountry": "IL"
                  },
                  "geo": {
                     "@type": "GeoCoordinates",
                     "latitude": "31.6688",
                     "longitude": "34.5743"
                  },
                  "sameAs": [
                     "https://wa.link/yzlzaa",
                     "https://www.instagram.com/tehilabarlev?igsh=MXJjMHVtN284d2U3OQ=="
                  ]
               }),
            }}
         />

         {/* Mobile View: Cozy bottom glass drawer */}
         <div className="mt-auto w-full bg-white/45 backdrop-blur-lg border-t border-white/25 shadow-2xl rounded-t-[2rem] pt-4 pb-5 px-4 flex flex-col gap-1 items-center text-center transition-all duration-300 hover:bg-white/55 md:hidden">
            <h2 className={`${playFairDisplay.className} text-2xl font-bold tracking-wide text-neutral-800 uppercase`}>
               New Collection
            </h2>
            <span className={`${pinyon.className} text-3xl text-primary font-medium -mt-1`}>
               {new Date().getFullYear()}
            </span>
            <p className="text-[14px] font-normal text-neutral-700 tracking-wider leading-relaxed max-w-[280px] break-keep">
               שמלות ערב צנועות להשכרה <br /> מאת המעצבת תהילה בר-לב
            </p>
            <Link
               href={ROUTES.catalog.path}
               className="btn btn-primary mt-1 px-8 py-2.5 h-auto min-h-0 text-lg font-medium rounded-full tracking-wide shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-95 w-full max-w-[220px]"
            >
               לשמלות
            </Link>
         </div>

         {/* Desktop/Tablet View: Split Asymmetric Magazine Layout */}
         <div className="hidden md:flex absolute bottom-16 start-0 end-0 justify-between items-end w-full px-16 lg:px-24 select-none animate-fade-in gap-8">
            {/* Left Side: Sub-text and Button (aligned to start/left, renders on the right side of the screen in RTL) */}
            <div className="flex flex-col items-start text-start max-w-md relative pb-2 pl-4">
               <h3 className="font-bold text-2xl lg:text-3xl text-neutral-900 leading-tight">
                  שמלות ערב צנועות להשכרה
               </h3>
               <p className="text-base lg:text-lg font-light text-neutral-600 mt-2 mb-8">
                  מאת המעצבת תהילה בר-לב
               </p>
               
               <Link
                  href={ROUTES.catalog.path}
                  className="bg-neutral-900 text-white border border-neutral-900 hover:bg-transparent hover:text-neutral-900 px-12 py-4 text-lg font-medium tracking-widest transition-all duration-300 hover:shadow-lg active:scale-95"
               >
                  לשמלות
               </Link>
            </div>

            {/* Right Side: Title and Year (aligned to end/right) */}
            <div className="flex flex-col items-end text-end relative pr-4">
               <h2 className={`${playFairDisplay.className} text-4xl lg:text-6xl font-extralight tracking-widest text-neutral-900 uppercase leading-none`}>
                  New <br />
                  Collection
               </h2>
               <span className={`${pinyon.className} text-5xl lg:text-7xl text-primary font-medium mt-2`}>
                  {new Date().getFullYear()}
               </span>
            </div>
         </div>
      </section>
   );
}

export default App;
