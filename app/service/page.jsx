import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import { services } from '@/lib/data';
export const metadata = { title: 'Services | Axion Creatives' };

export default function Services() {
  return (<>
    <SiteHeader />
    <main className="container section">
      <div className="sectionhead"><h1>Services</h1><p>Pick a service to see features, timelines, technology and starting prices.</p></div>
      <div className="cards three">
        {services.map((s) => (
          <a className="card" href={`/services/${s.slug}`} key={s.slug}>
            <h3>{s.title}</h3><p>{s.summary}</p>
            <p><strong>From ₹{s.from.toLocaleString('en-IN')}</strong> · {s.timeline}</p>
          </a>))}
      </div>
    </main>
    <SiteFooter />
  </>);
}