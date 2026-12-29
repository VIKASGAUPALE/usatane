const fs = require("fs");
const path = require("path");
const seoConfig = require("../src/seo/seoConfig.json");

const buildDirectory = path.resolve(__dirname, "..", "build");
const siteUrl = seoConfig.siteUrl;

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const setMeta = (html, attribute, key, content) => {
  const selector = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}=["']${escapeRegExp(key)}["'])[^>]*>`,
    "i"
  );
  const element = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;

  if (selector.test(html)) {
    return html.replace(selector, element);
  }

  return html.replace("</head>", `  ${element}\n</head>`);
};

const setLink = (html, rel, href, hreflang) => {
  const languageSelector = hreflang
    ? `(?=[^>]*\\bhreflang=["']${escapeRegExp(hreflang)}["'])`
    : "";
  const selector = new RegExp(
    `<link\\b(?=[^>]*\\brel=["']${escapeRegExp(rel)}["'])${languageSelector}[^>]*>`,
    "i"
  );
  const languageAttribute = hreflang ? ` hreflang="${hreflang}"` : "";
  const element = `<link rel="${rel}"${languageAttribute} href="${escapeHtml(href)}" />`;

  if (selector.test(html)) {
    return html.replace(selector, element);
  }

  return html.replace("</head>", `  ${element}\n</head>`);
};

const buildPageSchema = (pathname, config, canonical) => {
  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: pathname === "/" ? config.breadcrumbName : "मुख्य पृष्ठ",
      item: `${siteUrl}/`,
    },
  ];

  if (pathname !== "/") {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 2,
      name: config.breadcrumbName,
      item: canonical,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: config.title,
        description: config.description,
        inLanguage: "mr-IN",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${canonical}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: breadcrumbItems,
      },
    ],
  };
};

const renderPage = (template, pathname, config) => {
  const canonical = pathname === "/" ? `${siteUrl}/` : `${siteUrl}${pathname}`;
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(config.title)}</title>`
  );

  html = setMeta(html, "name", "description", config.description);
  html = setMeta(html, "name", "robots", "index, follow, max-image-preview:large");
  html = setMeta(html, "property", "og:title", config.title);
  html = setMeta(html, "property", "og:description", config.description);
  html = setMeta(html, "property", "og:url", canonical);
  html = setMeta(html, "name", "twitter:title", config.title);
  html = setMeta(html, "name", "twitter:description", config.description);
  html = setLink(html, "canonical", canonical);
  html = setLink(html, "alternate", canonical, "mr-IN");
  html = setLink(html, "alternate", canonical, "x-default");

  const schema = JSON.stringify(buildPageSchema(pathname, config, canonical))
    .replace(/</g, "\\u003c");
  const schemaElement = `<script id="page-schema" type="application/ld+json">${schema}</script>`;
  const existingSchema = /<script\b(?=[^>]*\bid=["']page-schema["'])[^>]*>[\s\S]*?<\/script>/i;

  if (existingSchema.test(html)) {
    html = html.replace(existingSchema, schemaElement);
  } else {
    html = html.replace("</head>", `  ${schemaElement}\n</head>`);
  }

  return html;
};

const templatePath = path.join(buildDirectory, "index.html");
if (!fs.existsSync(templatePath)) {
  throw new Error(`Build output not found: ${templatePath}`);
}

const template = fs.readFileSync(templatePath, "utf8");

Object.entries(seoConfig.routes).forEach(([pathname, config]) => {
  const html = renderPage(template, pathname, config);
  const outputPath = pathname === "/"
    ? templatePath
    : path.join(buildDirectory, pathname.slice(1), "index.html");

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html);
});
