import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import CtaBand from '@/components/CtaBand';
import { StudioWindow, StoryCards, WhySteps, IndustryExplorer } from '@/components/AboutLive';
import { about, whyUs, industries } from '@/lib/content';
import '@/components/about.css';

export const metadata = { title: 'About | Axion Creatives' };

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="abt-hero">
          <div className="abt-hero-inner">
            <div>
              <p className="abt-kicker">About Axion Creatives</p>
              <h1>Software built to <em>last</em>.</h1>
              <p className="abt-hero-lead">A software studio focused on building products that last.</p>
              <div className="abt-hero-badges">
                {industries.map(([title]) => <span key={title}>{title}</span>)}
              </div>
            </div>
            <StudioWindow items={about} />
          </div>
        </section>

        <section className="container section">
          <div className="sectionhead">
            <h2>Who we are</h2>
          </div>
          <StoryCards items={about} />
        </section>

        <section className="container section">
          <div className="sectionhead">
            <h2>Why work with us</h2>
          </div>
          <WhySteps items={whyUs} />
        </section>

        <section className="container section">
          <div className="sectionhead">
            <h2>Industries we serve</h2>
            <p>Experience across sectors, with solutions shaped to each one.</p>
          </div>
          <IndustryExplorer items={industries} />
        </section>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}