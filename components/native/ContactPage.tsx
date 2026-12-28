import type { NativeRouteProps as NativePageProps } from "./registry";
import { Section } from "@/components/Layout";
import { SiteFooter, SiteHeader } from "@/components/site/SiteChrome";
import ContactForm from "./ContactForm";
import { CopyLines, SectionCopy } from "./Copy";
import { uiStringsFor } from "@/lib/ui-strings";

export default function ContactPage({ config, content }: NativePageProps) {
  const strings = uiStringsFor(config.language);
  return <><SiteHeader config={config} /><main id="main" className="site-main contact-page ss-container">
    <div className="contact-intro"><header className="page-intro"><h1>{content.h1}</h1><CopyLines text={content.heroText} /></header><ContactForm strings={strings} /></div>
    <div className="contact-sections">{content.sections.map((section, index) => {
      return <Section key={section.id} id={section.id} title={section.title} className={`contact-${section.id}`}><SectionCopy section={section} checked={strings.checkedOn}/>{index === content.sections.length - 1 ? <a className="text-link legal-return" href="/#official-access">{strings.backToGuide}</a> : null}</Section>;
    })}</div>
  </main><SiteFooter config={config} /></>;
}
