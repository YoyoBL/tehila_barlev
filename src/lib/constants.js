import { TEXTS } from "./texts";

export const SITE_URL = "https://tehilabarlev.com";

export const ROUTES = {
   home: { path: "/", title: TEXTS.routesTitles.home },
   about: { path: "/about", title: TEXTS.routesTitles.about },
   catalog: { path: "/catalog", title: TEXTS.routesTitles.catalog },
   guide: { path: "/guide", title: TEXTS.routesTitles.guide },
   whatsapp: { path: "https://wa.link/yzlzaa" },
   instagram: {
      path: "https://www.instagram.com/tehilabarlev?igsh=MXJjMHVtN284d2U3OQ==",
   },
   newDress: { path: "/admin/new-dress", title: TEXTS.routesTitles.newDress },
};

export const WS_LINK = "https://wa.me/972553100884";

const TAGS = [...TEXTS.tags];

export const ILS = "₪";

export const U_CARE_API_BASEURL = "https://api.uploadcare.com";
export const U_CARE_CDN_BASEURL = "https://ucarecdn.com";
export const U_CARE_PUBLIC_KEY = "833cac450f04ae30bf74";

export const LS_FAVORITES_KEY = "favDresses";
