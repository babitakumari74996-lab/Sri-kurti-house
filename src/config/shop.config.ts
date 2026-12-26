/**
 * Central shop configuration — the ONLY place client-specific data lives.
 *
 * This repo is a template clone. To onboard a new client, duplicate the repo,
 * then edit THIS FILE only (plus render.yaml + .env.example). Components read
 * every client detail from here — never hardcode shop data in JSX/TSX.
 *
 * NOTE ON ENV OVERRIDES: each value falls back to the VITE_* env var when set
 * at build time (Render dashboard → Environment). Keep the names EXACTLY as
 * written here — env var names are case-sensitive on Render (BUG 4.4).
 */

const env = import.meta.env as Record<string, string | undefined>;

export const shopConfig = {
  /** Display name — shown in nav logo, footer, page titles, JSON-LD. */
  shopName: env["VITE_SHOP_NAME"]?.trim() || "Sri Kurti House",

  /** Short brand line — used in hero subtitle and footer blurb. */
  tagline:
    env["VITE_SHOP_TAGLINE"]?.trim() ||
    "Authentic handcrafted Lucknowi Chikankari kurtis, suits, and ethnic wear",

  tagline_footer:
    env["VITE_SHOP_TAGLINE"]?.trim() ||
    "Sri Kurti House (formally Khanna Chikan Art) is a wholesale and retail Chikankari studio in Chowk, Lucknow, specialising in handcrafted Lucknowi Chikan kurtis, modal & georgette sets, shararas, gowns, sarees, and custom ethnic wear since 1995.",

  /** Year the store was founded — used in the "House" story. */
  foundedYear: env["VITE_SHOP_FOUNDED_YEAR"] ?? "1995",

  /** Brand accent — primary color from brand identity. */
  primaryColor: "#1A1A1A",
  /** Secondary brand color — complementary shade. */
  secondaryColor: "#FFFFFF",

  /**
   * WhatsApp number — DIGITS ONLY + country code (91XXXXXXXXXX format).
   * No "+", no spaces, no dashes or the wa.me link breaks (BUG 4.2).
   * Official studio contact.
   */
  whatsappNumber: env["VITE_WHATSAPP_NUMBER"]?.trim() || "918853077168",

  /** Instagram handle (no "@" required in value, kept for display). */
  instagramHandle: env["VITE_INSTAGRAM_HANDLE"] ?? "srikurtihouse_",

  /** Public contact email — footer, account profile, JSON-LD. */
  contactEmail: env["VITE_CONTACT_EMAIL"] ?? "khannasajal63@gmail.com",

  /** Deployed site URL — JSON-LD `sameAs` + OG URL. */
  websiteUrl:
    env["VITE_WEBSITE_URL"] ?? "https://www.instagram.com/srikurtihouse_/",

  /**
   * Products: this template ships a STATIC catalog in `src/lib/products.ts`
   * (no backend — static frontend only). Products live in that file because
   * they need bundled image imports; components consume them via the
   * `products` export. Swap the file contents to change the catalog.
   */
  productsSource: "static", // "static" (no backend in this repo)

  /** Store location — footer "Visit the store" + JSON-LD. */
  address: {
    street: env["VITE_SHOP_STREET"] ?? "Gol Darwaza, Akhbari Gate",
    locality: env["VITE_SHOP_LOCALITY"] ?? "Chowk",
    city: env["VITE_SHOP_CITY"] ?? "Lucknow",
    region: env["VITE_SHOP_REGION"] ?? "Uttar Pradesh",
    postalCode: env["VITE_SHOP_POSTAL"] ?? "226003",
    country: "India",
  },

  /**
   * Google Maps listing link — used by the "Find us on Map" button.
   */
  googleMapsUrl:
    env["VITE_GOOGLE_MAPS_URL"] ??
    "https://google.com",

  /** Google Maps embed (iframe) URL — leave "" until an embed link is provided. */
  googleMapsEmbedUrl: env["VITE_GOOGLE_MAPS_EMBED_URL"] ?? "",

  /** Display phone (spaces fine) + tel: href (digits only). */
  phone: "+91 88530 77168",
  phoneHref: "+918853077168",

  /** Opening hours line — footer + boutiques. */
  hours: env["VITE_SHOP_HOURS"] ?? "Mon – Sun · 10:30 AM - 8:30 PM",

  /** Geo coordinates for JSON-LD — approximate for Gol Darwaza, Chowk, Lucknow. */
  lat: 26.8665,
  lng: 80.9056,

  /** Hero headline — first line white, second line gold italic. */
  hero: {
    part1: "Sri Kurti House",
    part2: "Lucknowi Chikan Art",
  },

  /**
   * Today's Fashion configuration — when set, replaces the default shop
   * configuration for a "Today's Fashion" brand setup. All values fall back
   * to the shopConfig defaults when empty strings are provided.
   */
  todayFashion: {
    /** Enable Today's Fashion brand mode. */
    enabled: env["VITE_TODAY_FASHION_ENABLED"] !== "false",
    /** Display name — shown in nav logo, footer, page titles, JSON-LD. */
    shopName: env["VITE_TODAY_FASHION_SHOP_NAME"] ?? "Sri Kurti House",
    /** City — used in page titles and descriptions. */
    city: env["VITE_TODAY_FASHION_CITY"] ?? "Lucknow",
    /** Street address — footer "Visit the store". */
    street: env["VITE_TODAY_FASHION_STREET"] ?? "Gol Darwaza, Akhbari Gate",
    /** Locality — used in full address. */
    locality: env["VITE_TODAY_FASHION_LOCALITY"] ?? "Chowk",
    /** Region — used in full address. */
    region: env["VITE_TODAY_FASHION_REGION"] ?? "Uttar Pradesh",
    /** Postal code. */
    postalCode: env["VITE_TODAY_FASHION_POSTAL"] ?? "226003",
    /** Country. */
    country: "India",
    /** Google Maps URL. */
    googleMapsUrl:
      env["VITE_TODAY_FASHION_GOOGLE_MAPS_URL"] ??
      "https://google.com",
    /** Contact email. */
    contactEmail:
      env["VITE_TODAY_FASHION_CONTACT_EMAIL"] ?? "khannasajal63@gmail.com",
    /** Instagram handle. */
    instagramHandle:
      env["VITE_TODAY_FASHION_INSTAGRAM_HANDLE"] ?? "srikurtihouse_",
    /** WhatsApp number. */
    whatsappNumber:
      env["VITE_TODAY_FASHION_WHATSAPP_NUMBER"] ?? "918853077168",
    /** Opening hours. */
    hours:
      env["VITE_TODAY_FASHION_HOURS"] ?? "Mon – Sun · 10:30 – 20:30",
    /** Latitude for JSON-LD. */
    lat: env["VITE_TODAY_FASHION_LAT"]
      ? parseFloat(env["VITE_TODAY_FASHION_LAT"])
      : 26.8665,
    /** Longitude for JSON-LD. */
    lng: env["VITE_TODAY_FASHION_LNG"]
      ? parseFloat(env["VITE_TODAY_FASHION_LNG"])
      : 80.9056,
  } as const,
} as const;

/** Short hand for components: shopName + city for descriptions. */
export const shop = {
  name:
    shopConfig.todayFashion.enabled && shopConfig.todayFashion.shopName
      ? shopConfig.todayFashion.shopName
      : shopConfig.shopName,
  city:
    shopConfig.todayFashion.enabled && shopConfig.todayFashion.city
      ? shopConfig.todayFashion.city
      : shopConfig.address.city,
  tagline:
    shopConfig.todayFashion.enabled && shopConfig.todayFashion.shopName
      ? `${shopConfig.todayFashion.shopName} — Fashion Store in ${shopConfig.todayFashion.city}`
      : shopConfig.tagline,
  fullAddress:
    shopConfig.todayFashion.enabled && shopConfig.todayFashion.shopName
      ? `${shopConfig.todayFashion.street}, ${shopConfig.todayFashion.locality}, ${shopConfig.todayFashion.city}, ${shopConfig.todayFashion.region} ${shopConfig.todayFashion.postalCode}, ${shopConfig.todayFashion.country}`
      : `${shopConfig.address.street}, ${shopConfig.address.locality}, ${shopConfig.address.city}, ${shopConfig.address.region} ${shopConfig.address.postalCode}, ${shopConfig.address.country}`,
} as const;
