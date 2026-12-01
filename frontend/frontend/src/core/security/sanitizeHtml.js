import DOMPurify from "dompurify";

const SANITIZE_OPTIONS = Object.freeze({
  USE_PROFILES: { html: true, mathMl: true, svg: true, svgFilters: true },
  FORBID_TAGS: ["base", "embed", "form", "iframe", "object", "script", "style"],
  FORBID_ATTR: ["srcdoc"],
  ALLOW_DATA_ATTR: true,
});

/** Remove executable markup from document HTML before rendering or parsing. */
export function sanitizeRichHtml(value) {
  if (typeof value !== "string" || value.length === 0) return "";
  return DOMPurify.sanitize(value, SANITIZE_OPTIONS);
}

export function sanitizeReferenceHtml(value) {
  if (typeof value !== "string" || value.length === 0) return "";
  return DOMPurify.sanitize(value, {
    ALLOWED_TAGS: ["b", "em", "i", "strong", "sub", "sup", "u"],
    ALLOWED_ATTR: [],
    ALLOW_DATA_ATTR: false,
  });
}
