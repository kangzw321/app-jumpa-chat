import type { NativeRouteProps } from './registry';
import { SiteFooter, SiteHeader } from '@/components/site/SiteChrome';
import { HeroTool, Section } from '@/components/Layout';
import { OfficialLink } from './OfficialLink';
import { SectionCopy } from './Copy';
import { uiStringsFor } from '@/lib/ui-strings';

export default function HomePage({ config, content }: NativeRouteProps) {
  const page = content as unknown as typeof import('@/content/home.json');
  const strings = uiStringsFor(config.language);
  const address = page.sections[0];
  const experience = page.sections[1];
  return <>
    <SiteHeader config={config} />
    <main id="main" data-reading="guide" data-official-host="app.jumpa.chat">
      <HeroTool id="official-address" title={page.h1} className="home-hero">
        <section className="official-address-card" aria-label={strings.destination} data-shipsite-tool="official-address" data-tool-output data-state="result">
          <span className="official-url-label">{strings.destination}</span>
          <div className="official-url"><span>app.</span><span>jumpa.</span><span>chat</span></div>
          <OfficialLink href={page.ctas[0].href} label={page.ctas[0].label} />
        </section>
        <p>{page.heroText}</p>
      </HeroTool>
      <Section id={address.id} title={address.title} className="home-official">
        <SectionCopy section={address} />
      </Section>
      <Section id={experience.id} title={experience.title} band className="home-experience">
        <SectionCopy section={experience} />
      </Section>
    </main>
    <SiteFooter config={config} />
  </>;
}
