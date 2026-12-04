/** Public address of the site, used for canonical links, the sitemap and structured data. */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const SITE_URL = (process.env.SITE_URL || (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3210")).replace(/\/$/, "");

export const absolute = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`);

/**
 * Preview mode: on Vercel the store has no lasting disk, so its database lives in temporary storage and is
 * rebuilt from the demo content whenever an instance starts. Visitors are told, and search engines kept out.
 * Set STORE_PREVIEW=0 once the store has a hosted database.
 */
export const PREVIEW = Boolean(process.env.VERCEL) && process.env.STORE_PREVIEW !== "0";
