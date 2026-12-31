import type { NativeRouteProps } from './registry';
import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome';
import { HeroTool, Section } from '@/components/Layout';
import { ContactForm } from './ContactForm';
import { CopyLines, SectionCopy } from './Copy';
import { uiStringsFor } from '@/lib/ui-strings';

export default function ContactPage({config,content}:NativeRouteProps) {
  const page = content as unknown as typeof import('@/content/contact.json');
  const strings = uiStringsFor(config.language);
  return <>
    <SiteHeader config={config}/>
    <main id="main">
      <HeroTool id="contact-form" title={page.h1} className="guide-hero contact-hero"><div className="contact-opening"><CopyLines text={page.heroText}/><ContactForm/></div></HeroTool>
      {page.sections.map((section,index)=><Section key={section.id} id={section.id} title={section.title} band={index===0}><SectionCopy section={section} checked={strings.checkedOn}/></Section>)}
    </main>
    <SiteFooter config={config}/>
  </>;
}
