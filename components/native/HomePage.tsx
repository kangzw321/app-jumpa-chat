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
    <section id="official-access" className="ss-hero ss-lines" data-split="" aria-labelledby="home-title">
      <div className="ss-hero-head"><h1 id="home-title">{content.h1}</h1><p>{ui.independent}</p></div>
      <div className="ss-hero-tool"><section className="ss-tool" aria-labelledby="destination-title">
        <div className="ss-tool-body"><div className="ss-tool-part">
          <h2 id="destination-title" className="destination-label">{ui.destination}</h2>
          <p className="address-line"><span className="address-segment">https</span><span className="address-punctuation">://</span><span className="address-segment">app</span><span className="address-punctuation">.</span><span className="address-segment address-segment-current">jumpa.chat</span><span className="address-punctuation">/</span></p>
          <ul className="condition-list">{ui.conditions.map(([name,detail])=><li key={name}><span className="condition-name">{name}</span><br/><span className="condition-detail">{detail}</span></li>)}</ul>
          <OfficialLink href={official} label={action?.label??ui.openJumpa}/> 
          <p className="independent-note">{ui.disclosure}</p>
        </div></div>
      </section></div>
      <div className="ss-hero-intro"><CopyLines text={content.heroText.replace(ui.independent,'')}/></div>
    </section>
    <div className="guide-body">{content.sections.map((s,i)=>{
      const last=i===content.sections.length-1;
      if (['sign-in', 'browser-access', 'sources'].includes(s.id)) {
        return <div key={s.id} id={s.id} className="guide-part ss-container">
          <Faq items={[{question: s.title, answer: <SectionCopy section={s} checked={ui.checkedOn}/>}]} />
        </div>;
      }
      return <div key={s.id} className="guide-part">
        {last && content.faq?.length ? <Section title={ui.faqTitle} id="faq"><Faq items={content.faq}/></Section>:null}
        <Section title={s.title} id={s.id} band={i%2===1} className={last?'return':'guide-section'}>
          <SectionCopy section={s} checked={ui.checkedOn}/>
          {last && <a className="ss-primary" href="#official-access">{ui.openJumpa}</a>}
        </Section>
      </div>;
    })}</div>
  </main><SiteFooter config={config}/></>;
}
