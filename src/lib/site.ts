/**
 * The site's public address, used for Google and share images. Vercel fills in its own address,
 * and switches to the custom domain on the next build after one is connected.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "https://softlakes.com");

/**
 * Business details used across the site: header, footer, contact page, form and Google data.
 */
export const site = {
  name: "Softlakes",
  url: siteUrl.replace(/\/$/, ""),
  /** Digits only, with country code, e.g. 8801XXXXXXXXX. Empty = the contact form uses email. */
  whatsapp: "8801840658222",
  /** Shown as text. It becomes a tap-to-call link once it has real digits. */
  phone: "+880 1840-658222",
  email: "softlakes.support@gmail.com",
  address: {
    bn: "জান-ই-সাবা হাউজিং, জামিল নগর, বগুড়া",
    en: "Jan E Shaba Housing, Jamil Nagar, Bogura",
    /** For search engines. */
    street: "Jan E Shaba Housing, Jamil Nagar",
    city: "Bogura",
  },
};

export const phoneHref = /x/i.test(site.phone) ? null : `tel:${site.phone.replace(/[^\d+]/g, "")}`;
export const paths = { home: "/", services: "/services/", work: "/work/", contact: "/contact/" } as const;
export type PageKey = keyof typeof paths;
export const pageKeys = Object.keys(paths) as PageKey[];
