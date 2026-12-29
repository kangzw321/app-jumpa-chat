"use client";

import { useEffect } from "react";
import siteConfig from "../lib/site-config.json";

type Tags = {
  ga4?: string;
  gtm?: string;
  clarity?: string;
  cloudflare?: string;
  plausible?: { src: string; domain: string };
};

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
    clarity: ((...args: unknown[]) => void) & { q?: IArguments[] };
  }
}

function load(src: string, attributes: Record<string, string> = {}) {
  if (Array.from(document.scripts).some(script => script.src === src)) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  for (const [name, value] of Object.entries(attributes)) script.setAttribute(name, value);
  document.head.appendChild(script);
}

let initialized = false;

export default function Analytics() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production" || initialized) return;
    const tags = (siteConfig as { analyticsTags?: Tags }).analyticsTags;
    if (!tags) return;
    initialized = true;
    const { ga4, gtm, clarity, cloudflare, plausible } = tags;
    if (ga4 || gtm) window.dataLayer = window.dataLayer || [];
    if (ga4) {
      window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", ga4);
      load(`https://www.googletagmanager.com/gtag/js?id=${ga4}`);
    }
    if (gtm) {
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      load(`https://www.googletagmanager.com/gtm.js?id=${gtm}`);
    }
    if (clarity) {
      window.clarity = window.clarity || function () {
        (window.clarity.q = window.clarity.q || []).push(arguments);
      };
      load(`https://www.clarity.ms/tag/${clarity}`);
    }
    if (cloudflare) {
      load("https://static.cloudflareinsights.com/beacon.min.js", {
        "data-cf-beacon": JSON.stringify({ token: cloudflare }),
      });
    }
    if (plausible?.domain && plausible.src) {
      try {
        if (new URL(plausible.src).protocol === "https:") {
          load(plausible.src, { "data-domain": plausible.domain });
        }
      } catch { /* Ignore malformed configuration. */ }
    }
  }, []);
  return null;
}
