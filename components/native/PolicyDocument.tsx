import type { SiteConfig } from '@/lib/site-config';
import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome';
import { HeroTool, Section } from '@/components/Layout';
import { CopyLines } from './Copy';

export type PolicyContent = {
  h1: string;
  heroText: string;
  schema?: { dateModified?: string };
  sections: { id: string; title: string; body?: string; items?: { title: string; body: string }[] }[];
};

export default function PolicyDocument({ config, content }: { config: SiteConfig; content: PolicyContent }) {
  return <>
    <a className="ss-skip skip-link" href="#main">Skip to content</a>
    <SiteHeader config={config}/>
    <main id="main" className="policy-document">
      <HeroTool id="policy" title={content.h1} className="guide-hero policy-hero">
        <div className="guide-answer policy-intro"><CopyLines text={content.heroText}/>{content.schema?.dateModified && <p className="document-date">Last updated <time dateTime={content.schema.dateModified}>{content.schema.dateModified}</time></p>}</div>
      </HeroTool>
      <nav className="document-index" aria-label="On this page"><h2>On this page</h2><ol>{content.sections.map(section=><li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol></nav>
      {content.sections.map(section=><Section key={section.id} id={section.id} title={section.title} data-reading="">
        {section.body && <div className="section-copy"><CopyLines text={section.body}/></div>}
        {section.items && <div className="guide-items">{section.items.map(item=><article key={item.title}><h3>{item.title}</h3><CopyLines text={item.body}/></article>)}</div>}
      </Section>)}
      <section className="closing-action"><div><h2>Need the official web address?</h2><a className="ss-primary" href="/#official-address">Check the official address</a></div></section>
    </main>
    <SiteFooter config={config}/>
  </>;
}
