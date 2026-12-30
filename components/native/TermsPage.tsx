import type { NativeRouteProps as NativePageProps } from "./registry";
import { Section } from "@/components/Layout";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { CopyLines, SectionCopy } from "./Copy";
import { uiStringsFor } from "@/lib/ui-strings";
import { PolicyNav } from "./PolicyNav";

export default function TermsPage({ config, content }: NativePageProps) {
  const strings = uiStringsFor(config.language);
  return <><SiteHeader config={config} /><main id="main" className="site-main legal-page terms-page ss-container">
    <header className="page-intro terms-intro"><h1>{content.h1}</h1><CopyLines text={content.heroText} /><PolicyNav config={config} contentKey="terms" /></header>
    <div className="terms-ledger">{content.sections.map((section, index) => {
      return <Section key={section.id} id={section.id} title={section.title}><SectionCopy section={section} checked={strings.checkedOn}/>{index === content.sections.length - 1 ? <a className="text-link legal-return" href="/#official-access">{strings.backToGuide}</a> : null}</Section>;
    })}</div>
  </main><SiteFooter config={config} /></>;
}
