"use client";

import { useEffect, useRef, useState } from "react";

// Adsterra snippets supplied by the owner. Keep them verbatim.
const CODES = {
  "A": "<script async fetchpriority=\"high\" data-cfasync=\"false\" src=\"https://bauval.org/21/a2ec7f53f3e2374bc8ae46e34b6df283\"></script>\n<div id=\"container-a2ec7f53f3e2374bc8ae46e34b6df283\"></div>",
  "B": "<script>\n  atOptions = {\n    'key' : 'e699e3b702f16ecaae3f1fc915fc3842',\n    'format' : 'iframe',\n    'height' : 90,\n    'width' : 728,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bauval.org/22/e699e3b702f16ecaae3f1fc915fc3842\"></script>",
  "C": "<script>\n  atOptions = {\n    'key' : '99a61738545d022294b36b926207d99e',\n    'format' : 'iframe',\n    'height' : 250,\n    'width' : 300,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bauval.org/22/99a61738545d022294b36b926207d99e\"></script>",
  "D": "<script>\n  atOptions = {\n    'key' : '8c492ed776c78467de59479311ce1ec7',\n    'format' : 'iframe',\n    'height' : 50,\n    'width' : 320,\n    'params' : {}\n  };\n</script>\n<script data-cfasync=\"false\" src=\"https://bauval.org/22/8c492ed776c78467de59479311ce1ec7\"></script>"
} as const;

const SIZES = {
  B: { width: 728, height: 90 },
  C: { width: 300, height: 250 },
  D: { width: 320, height: 50 },
} as const;

const DESKTOP = "(min-width: 768px)";

function Banner({ unit }: { unit: "B" | "C" | "D" }) {
  const { width, height } = SIZES[unit];
  const srcDoc =
    '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">' +
    '<style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style>' +
    "</head><body>" + CODES[unit] + "</body></html>";
  return (
    <iframe
      key={unit}
      data-adsterra-unit={unit}
      title={"Advertisement " + width + "x" + height}
      width={width}
      height={height}
      srcDoc={srcDoc}
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      scrolling="no"
      style={{ display: "block", border: 0, width, height, maxWidth: "100%", overflow: "hidden" }}
    />
  );
}

export function ResponsiveAd() {
  const [unit, setUnit] = useState<"B" | "D" | null>(null);
  useEffect(() => {
    const media = window.matchMedia(DESKTOP);
    const update = () => setUnit(media.matches ? "B" : "D");
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  return (
    <aside className="adsterra-slot adsterra-responsive" aria-label="Advertisement" data-adsterra-slot="responsive">
      <span className="adsterra-label">Advertisement</span>
      <div className="adsterra-space">{unit ? <Banner key={unit} unit={unit} /> : null}</div>
    </aside>
  );
}

export function MiddleAd() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <aside className="adsterra-slot adsterra-middle" aria-label="Advertisement" data-adsterra-slot="middle">
      <span className="adsterra-label">Advertisement</span>
      <div className="adsterra-space">{mounted ? <Banner unit="C" /> : null}</div>
    </aside>
  );
}

export function NativeAd() {
  const holder = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = holder.current;
    if (!node) return;
    // Recreate the supplied elements so the script runs after hydration and
    // after client-side navigation. The container is in place before loading.
    const template = document.createElement("template");
    template.innerHTML = CODES.A;
    for (const original of Array.from(template.content.children)) {
      if (original.tagName === "SCRIPT") {
        const script = document.createElement("script");
        for (const attr of Array.from(original.attributes)) script.setAttribute(attr.name, attr.value);
        node.appendChild(script);
      } else {
        node.appendChild(document.importNode(original, true));
      }
    }
    return () => {
      node.replaceChildren();
    };
  }, []);
  return (
    <aside className="adsterra-slot adsterra-native" aria-label="Advertisement" data-adsterra-slot="native">
      <span className="adsterra-label">Advertisement</span>
      <div className="adsterra-space adsterra-native-space" ref={holder} />
    </aside>
  );
}
