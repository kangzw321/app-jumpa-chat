"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { SiteConfig } from "@/lib/site-config";
import { Brand, Header } from "@/components/Layout";
import { uiStringsFor } from "@/lib/ui-strings";

function currentPath(pathname: string, href: string): boolean {
  const normal = (value: string) => value === "/" ? value : value.replace(/\/$/, "");
  return normal(pathname) === normal(href);
}

export function SiteHeader({ config }: { config: SiteConfig; currentPath?: string }): ReactNode {
  const pathname = usePathname();
  const strings = uiStringsFor(config.language);
  const links = config.nav.map((item) => (
    <a key={item.href} href={item.href} aria-current={currentPath(pathname, item.href) ? "page" : undefined}>{item.label}</a>
  ));
  return (
    <>
      <a className="ss-skip skip-link" href="#main">{strings.skipToContent}</a>
      <Header
        brand={<Brand name={config.brandName} logo={config.brandLogo} href="/" />}
        links={links}
        menuLabel={strings.menu}
      />
    </>
  );
}

export function SiteFooter({ config }: { config: SiteConfig }): ReactNode {
  return (
    <footer className="ss-footer site-footer" data-chrome="site">
      <div className="ss-container">
        <div className="footer-brand">
          <Brand name={config.brandName} logo={config.brandLogo} href="/" />
        </div>
        <div className="ss-footer-columns">
          {config.footerGroups?.map((group) => (
            <nav key={group.title} aria-label={group.title} className="footer-group">
              <h2>{group.title}</h2>
              {group.links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            </nav>
          ))}
        </div>
        <div className="ss-footer-small">
          <span>{config.footerNote}</span>
          <a href="https://shipsite.ai" rel="noopener noreferrer">{uiStringsFor(config.language).madeWith}</a>
        </div>
      </div>
    </footer>
  );
}
