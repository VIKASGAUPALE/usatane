import seoConfig from "./seoConfig.json";

export const SITE_URL = seoConfig.siteUrl;
export const SEO_CONFIG = seoConfig.routes;

export const normalizePathname = (pathname) => {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
};

export const getSEOConfig = (pathname) => {
  const normalized = normalizePathname(pathname);
  return SEO_CONFIG[normalized] || null;
};
