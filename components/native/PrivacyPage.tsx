import type { NativeRouteProps as NativePageProps } from "./registry";
import { Section } from "@/components/Layout";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import { CopyLines, SectionCopy } from "./Copy";
import { uiStringsFor } from "@/lib/ui-strings";
import { PolicyNav } from "./PolicyNav";

export default function PrivacyPage({ config, content }: NativePageProps) {
  const strings = uiStringsFor(config.language);
  return <><SiteHeader config={config} /><main id="main" className="site-main legal-page privacy-page ss-container">
    <header className="page-intro"><h1 className="text-display">{content.h1}</h1><CopyLines text={content.heroText} /><PolicyNav config={config} contentKey="privacy" /></header>
    <div className="legal-layout"><aside className="page-index" aria-label={strings.pageContents}><strong>{strings.pageContents}</strong>{content.sections.map((section) => <a key={section.id} href={`#${section.id}`}>{section.title}</a>)}</aside><div className="legal-sections">
      {content.sections.map((section, index) => {
        return <Section key={section.id} id={section.id} title={section.title}><SectionCopy section={section} checked={strings.checkedOn}/>{index === content.sections.length - 1 ? <a className="text-link legal-return" href="/#official-access">{strings.backToGuide}</a> : null}</Section>;
      })}
    </div></div>
  </main><SiteFooter config={config} /></>;
}
