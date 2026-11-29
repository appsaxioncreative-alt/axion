import Works from '@/components/Works';
import Tracker from '@/components/Tracker';
import Hero from '@/components/Hero';
import HeaderScroll from '@/components/HeaderScroll';
import ScrollReveal from '@/components/ScrollReveal';
import CtaBand from '@/components/CtaBand';
import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import { getProjects } from '@/lib/projects';
import { homeServices, whyUs } from '@/lib/content';
import StatsGauges from '@/components/StatsGauges';
export const dynamic = 'force-dynamic';
import WhyUs from '@/components/WhyUs';
import '@/components/why.css';
import WorkIntro from '@/components/WorkIntro';
import '@/components/work.css';
export default async function Home() {
  const projects = await getProjects();
  return (
    <>
      <Tracker />
      <ScrollReveal />
      <HeaderScroll />
      <SiteHeader />

      <main>
        <Hero />

        
        <StatsGauges />

        <section className="container section work-wrap" id="works">
  <WorkIntro count={projects.length} />

  <div className="work-stage">
    <Works projects={projects} />
  </div>

  <div className="work-cta">
    <div>
      <strong>Like what you see?</strong>
      <span>Browse every project, or tell us about yours.</span>
    </div>
    <div className="work-cta-btns">
      <a className="btn line" href="/work">See all projects <span className="work-arrow">→</span></a>
      <a className="btn go" href="/estimate">Start yours <span className="work-arrow">→</span></a>
    </div>
  </div>
</section>

        <section className="container section" id="services">
          <div className="sectionhead"><h2>What we build</h2><p>End-to-end development to help you build, grow and scale your ideas.</p></div>
          <div className="cards four">
            {homeServices.map(([t, d, href]) => (
              <a className="card" href={href} key={t}><h3>{t}</h3><p>{d}</p><p><strong>Learn more</strong></p></a>
            ))}
          </div>
          <div className="actions" style={{ marginTop: 24 }}>
            <a className="btn" href="/services">View all services</a>
            <a className="btn" href="/estimate">Get a price estimate</a>
          </div>
        </section>

               <section className="container section why-wrap" id="why">
          <div className="sectionhead">
            <span className="why-kicker">Why Axion</span>
            <h2>Why work with us</h2>
            <p>A small, focused team that treats your product like our own.</p>
          </div>

          <WhyUs items={whyUs} />

          <div className="why-actions">
            <a className="btn primary" href="/about">About us <span className="why-arrow">→</span></a>
            <a className="btn" href="/process">Our process <span className="why-arrow">→</span></a>
          </div>
        </section>

        <CtaBand title="Your idea could be the next product we build" />
      </main>

      <SiteFooter />
    </>
  );
}