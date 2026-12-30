import type { SiteConfig } from "@/lib/site-config";
import { uiStringsFor } from "@/lib/ui-strings";

export function PolicyNav({ config, contentKey }: { config: SiteConfig; contentKey: string }) {
  const strings = uiStringsFor(config.language);
  const routes = config.routes.filter(route => ["/terms/", "/privacy/", "/cookies/"].includes(route.path));
  return <nav className="policy-nav" aria-label={strings.policyNavigation}>
    {routes.map(route => <a key={route.path} href={route.path} aria-current={route.contentKey === contentKey ? "page" : undefined}>{route.navLabel}</a>)}
  </nav>;
}
