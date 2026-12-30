import type { NativeRouteProps } from './registry';
import { Section, Faq } from '@/components/Layout';
import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome';
import { CopyLines, SectionCopy } from './Copy';
import { uiStringsFor } from '@/lib/ui-strings';

export default function LoginPage({config, content}: NativeRouteProps) {
  const ui = uiStringsFor(config.language);
  return <><SiteHeader config={config}/><main id="main" className="login-page ss-container">
    <div className="login-layout"><header className="page-intro"><h1>{content.h1}</h1><CopyLines text={content.heroText}/></header>
    <div className="login-sections">{content.sections.map(s => <Section key={s.id} title={s.title} id={s.id} className={`login-section login-${s.id}`}>
      <SectionCopy section={s} checked={ui.checkedOn}/>
    </Section>)}
    <Section title={ui.faqTitle} id="faq" className="login-section login-faq">
      <Faq items={content.faq ?? []}/>
      <a className="text-link legal-return" href="/#official-access">{ui.backToGuide}</a>
    </Section></div></div>
  </main><SiteFooter config={config}/></>;
}
