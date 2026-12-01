import { useEffect } from "react";
import { gymConfig, type GoogleReviewsPayload } from "../config/types";
import { safeUrl } from "../utils/links";

interface SeoHeadProps {
  googleData: GoogleReviewsPayload | null;
}

export function SeoHead({ googleData }: SeoHeadProps) {
  useEffect(() => {
    document.title = gymConfig.seo.title || `${gymConfig.name} — ${gymConfig.tagline}`;

    const setMeta = (attr: "name" | "property", key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setMeta("name", "description", gymConfig.seo.description);
    setMeta("property", "og:title", gymConfig.seo.title);
    setMeta("property", "og:description", gymConfig.seo.description);
    setMeta("property", "og:site_name", gymConfig.name);
    setMeta("property", "og:url", window.location.origin + window.location.pathname);
    setMeta("name", "twitter:title", gymConfig.seo.title);
    setMeta("name", "twitter:description", gymConfig.seo.description);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin + window.location.pathname;

    // Schema.org JSON-LD: strictly omit unverified placeholder addresses, hours, or ratings
    const schemaData: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "ExerciseGym",
      name: gymConfig.name,
      description: gymConfig.seo.description,
      url: window.location.origin + window.location.pathname,
    };

    const sameAs = [
      gymConfig.social.instagram,
      gymConfig.social.facebook,
      gymConfig.google.profileUrl,
    ]
      .filter((u) => Boolean(u && u.startsWith("http")))
      .map((u) => safeUrl(u, ""));

    if (sameAs.length > 0) {
      schemaData.sameAs = sameAs;
    }

    if (gymConfig.seo.includeVerifiedLocationInSchema && !gymConfig.contact.isPlaceholderAddress) {
      schemaData.address = {
        "@type": "PostalAddress",
        streetAddress: gymConfig.contact.addressLine1,
        addressLocality: gymConfig.contact.addressLine2,
        addressCountry: "IN",
      };
      if (gymConfig.contact.phoneHref) {
        schemaData.telephone = gymConfig.contact.phoneHref;
      }
    }

    if (
      googleData?.status === "live" &&
      typeof googleData.rating === "number" &&
      typeof googleData.userRatingCount === "number" &&
      googleData.userRatingCount > 0
    ) {
      schemaData.aggregateRating = {
        "@type": "AggregateRating",
        ratingValue: googleData.rating,
        reviewCount: googleData.userRatingCount,
      };
    }

    const scriptId = "gym-structured-data";
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = scriptId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(schemaData);
  }, [googleData]);

  return null;
}
