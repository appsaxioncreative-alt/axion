import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import SourceSection from '@/components/SourceSection';
import CtaBand from '@/components/CtaBand';
import { PipelineTerminal, Vitals, PracticeCards, TechMarquee } from '@/components/EngineeringLive';
import { practices, tech } from '@/lib/content';
import '@/components/engineering.css';

export const metadata = { title: 'Engineering | Axion Creatives' };

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="eng-hero">
          <div className="eng-hero-inner">
            <div>
              <p className="eng-kicker">Engineering</p>
              <h1>Code you can <em>watch</em> ship.</h1>
              <p className="eng-hero-lead">
                Every product we build goes through the same automated pipeline: tested, audited and
                deployed with a rollback always ready.
              </p>
              <div className="eng-hero-badges">
                <span>Automated tests</span>
                <span>Zero-downtime deploys</span>
                <span>Edge delivery</span>
              </div>
            </div>
            <PipelineTerminal />
          </div>
        </section>

        <SourceSection />

        <section className="container section">
          <div className="sectionhead">
            <h2>Performance we measure</h2>
            <p>Quality is tracked on every release, not assumed.</p>
          </div>
          <Vitals />
        </section>

        <section className="container section">
          <div className="sectionhead">
            <h2>Engineering behind every launch</h2>
            <p>The practices we bring to every product, so what we ship is fast, reliable and built to grow.</p>
          </div>
          <PracticeCards items={practices} />
        </section>

        <section className="container section">
          <div className="sectionhead"><h2>Built with modern tools</h2></div>
          <TechMarquee items={tech} />
        </section>

        <CtaBand />
      </main>
      <SiteFooter />
    </>
  );
}