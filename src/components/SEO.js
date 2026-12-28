import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  SITE_URL,
  getSEOConfig,
  normalizePathname,
} from "../seo/seoData";

const setMeta = (attribute, key, content) => {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
};

const setLink = (rel, href, hreflang) => {
  let selector = `link[rel="${rel}"]`;
  if (hreflang) {
    selector += `[hreflang="${hreflang}"]`;
  }

  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    if (hreflang) {
      element.setAttribute("hreflang", hreflang);
    }
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
};

const removeLink = (rel, hreflang) => {
  let selector = `link[rel="${rel}"]`;
  if (hreflang) {
    selector += `[hreflang="${hreflang}"]`;
  }
  document.head.querySelector(selector)?.remove();
};

const getCanonical = (pathname) => {
  const normalized = normalizePathname(pathname);
  return normalized === "/" ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
};

const SEO = () => {
  const location = useLocation();

  useEffect(() => {
    const config = getSEOConfig(location.pathname);
    const canonical = getCanonical(location.pathname);
    const pageSchema = document.getElementById("page-schema");

    document.documentElement.lang = "mr";

    if (!config) {
      document.title = "पृष्ठ सापडले नाही | ग्रामपंचायत उसाटणे";
      setMeta("name", "description", "विनंती केलेले पृष्ठ ग्रामपंचायत उसाटणे वेबसाइटवर सापडले नाही.");
      setMeta("name", "robots", "noindex, nofollow");
      removeLink("canonical");
      removeLink("alternate", "mr-IN");
      removeLink("alternate", "x-default");
      pageSchema?.remove();
      return;
    }

    document.title = config.title;
    setMeta("name", "description", config.description);
    setMeta("name", "robots", "index, follow, max-image-preview:large");
    setMeta("name", "language", "Marathi");
    setMeta("name", "author", "ग्रामपंचायत उसाटणे");
    setMeta("property", "og:title", config.title);
    setMeta("property", "og:description", config.description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:site_name", "ग्रामपंचायत उसाटणे");
    setMeta("property", "og:locale", "mr_IN");
    setMeta("property", "og:locale:alternate", "en_IN");
    setMeta("property", "og:image", `${SITE_URL}/images/sj1.jpg`);
    setMeta("property", "og:image:alt", "ग्रामपंचायत उसाटणे");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", config.title);
    setMeta("name", "twitter:description", config.description);
    setMeta("name", "twitter:image", `${SITE_URL}/images/sj1.jpg`);
    setMeta("name", "twitter:image:alt", "ग्रामपंचायत उसाटणे");
    setLink("canonical", canonical);
    setLink("alternate", canonical, "mr-IN");
    setLink("alternate", canonical, "x-default");

    const normalized = normalizePathname(location.pathname);
    const breadcrumbItems = normalized === "/"
      ? [
          {
            "@type": "ListItem",
            position: 1,
            name: config.breadcrumbName,
            item: `${SITE_URL}/`,
          },
        ]
      : [
          {
            "@type": "ListItem",
            position: 1,
            name: "मुख्य पृष्ठ",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: config.breadcrumbName,
            item: canonical,
          },
        ];

    const schema = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${canonical}#webpage`,
          url: canonical,
          name: config.title,
          description: config.description,
          inLanguage: "mr-IN",
          isPartOf: {
            "@id": `${SITE_URL}/#website`,
          },
          about: {
            "@id": `${SITE_URL}/#organization`,
          },
          breadcrumb: {
            "@id": `${canonical}#breadcrumb`,
          },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${canonical}#breadcrumb`,
          itemListElement: breadcrumbItems,
        },
      ],
    };

    let schemaElement = pageSchema;
    if (!schemaElement) {
      schemaElement = document.createElement("script");
      schemaElement.id = "page-schema";
      schemaElement.type = "application/ld+json";
      document.head.appendChild(schemaElement);
    }
    schemaElement.textContent = JSON.stringify(schema);
  }, [location.pathname]);

  return null;
};

export default SEO;
