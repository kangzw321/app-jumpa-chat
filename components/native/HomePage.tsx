import { OfficialLink } from "./OfficialLink";
import type { NativeRouteProps } from './registry';
import { Section, Faq } from '@/components/Layout';
import { SiteHeader, SiteFooter } from '@/components/site/SiteChrome';
import { uiStringsFor } from '@/lib/ui-strings';
import { CopyLines, SectionCopy } from './Copy';

export default function HomePage({config,content}:NativeRouteProps) {
  const ui=uiStringsFor(config.language);
  const official='https://app.jumpa.chat/';
  const action=content.ctas.find(c=>c.href===official);
  return <><SiteHeader config={config}/><main id="main">
    <section id="official-access" className="ss-hero ss-lines" aria-labelledby="home-title">
      <div className="ss-hero-head"><h1 id="home-title">{content.h1}</h1></div>
      <div className="ss-hero-tool"><section className="ss-tool" data-shipsite-manual-tasks="" id="address">
        <div className="ss-tool-body"><div className="ss-tool-part"><CopyLines className="address-lede" text={content.heroText}/><p className="address-line">Jumpa’s official address is <strong className="host">app.jumpa.chat</strong></p><div className="hero-actions"><OfficialLink href={official} label={action?.label??ui.openJumpa}/><p className="hero-disclosure">{ui.disclosure}</p></div></div></div>
      </section></div>
    </section>
    <div className="guide-body">
      {content.sections.map((s,i)=><Section key={s.id} title={s.title} id={s.id} band={i%2===1} className={`guide-section home-section home-${s.id}`}>
        <SectionCopy section={s} checked={ui.checkedOn}/>
      </Section>)}
      <Section title={ui.faqTitle} id="faq" className="guide-section">
        <Faq items={content.faq ?? []}/>
        <a className="text-link legal-return" href="#official-access">{ui.backToAddress}</a>
      </Section>
    </div>
  </main><SiteFooter config={config}/></>;
}
