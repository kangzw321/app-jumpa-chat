import type { NativeRouteProps } from './registry';
import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome';
import { Faq, HeroTool, Section } from '@/components/Layout';
import { SectionCopy } from './Copy';
import { uiStringsFor } from '@/lib/ui-strings';

export default function SafetyPage({ config, content }: NativeRouteProps) {
  const page = content as unknown as typeof import('@/content/is_jumpa_chat_safe.json');
  const strings = uiStringsFor(config.language);
  return <>
    <SiteHeader config={config} />
    <main id="main" className="safety-page">
      <HeroTool id="safety-guide" title={page.h1} className="guide-hero safety-hero">
        <div className="safety-opening">
          <p>{page.heroText}</p>
          <a className="ss-primary" href={page.ctas[0].href}>{page.ctas[0].label}</a>
        </div>
      </HeroTool>
      {page.sections.map((section, index) => (
        <Section
          key={section.id}
          id={section.id}
          title={section.title}
          band={index === 0 || index === 3 || index === 6}
          className={`safety-section safety-section-${index + 1}`}
        >
          <SectionCopy section={section} checked={strings.checkedOn} />
        </Section>
      ))}
      <Section id="safety-faq" title={strings.faqTitle} className="guide-faq">
        <Faq items={page.faq.map((item) => ({ question: item.question, answer: item.answer }))} />
      </Section>
    </main>
    <SiteFooter config={config} />
  </>;
}
