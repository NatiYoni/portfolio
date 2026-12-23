/**
 * Resolves the canonical site URL for metadata, sitemap and robots.
 * On Vercel this is picked up automatically from the production domain.
 * Set NEXT_PUBLIC_SITE_URL to override it (for example, a custom domain).
 */
export function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return new URL(`https://${vercel}`);

  return new URL("http://localhost:3000");
}
