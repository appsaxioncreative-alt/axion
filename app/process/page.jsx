import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import CtaBand from '@/components/CtaBand';
import { steps, duo } from '@/lib/content';
export const metadata = { title: 'Process and support | Axion Creatives' };

export default function Page() {
  return (<>
    <SiteHeader />
    <main>
      <section className="container section">
        <div className="sectionhead"><h1>From idea to launch, and beyond</h1><p>Launch day is the start of our work, not the end.</p></div>
        <ol className="steps">
          {steps.map(([t, d], i) => <li key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}
        </ol>
      </section>
      <section className="container section">
        <div className="sectionhead"><h2>We don&rsquo;t just build it. We stay with it.</h2><p>After-service is as important to us as development. Your product keeps needing care after it launches, and we keep showing up.</p></div>
        <div className="duo">
          {duo.map(([t, s, list]) => (
            <article className="duo-card" key={t}>
              <h3>{t}</h3><p className="duo-slogan">{s}</p>
              <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
        <p className="banner">Development builds your product. After-service protects your investment.</p>
        <div className="actions" style={{ marginTop: 24 }}><a className="btn" href="/client">Open the client portal</a></div>
      </section>
      <CtaBand />
    </main>
    <SiteFooter />
  </>);
}