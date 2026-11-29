import { notFound } from 'next/navigation';
import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import { services } from '@/lib/data';

export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params; const s = services.find((x) => x.slug === slug);
  return { title: s ? `${s.title} | Axion Creatives` : 'Service' };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (<>
    <SiteHeader />
    <main className="container section">
      <div className="sectionhead"><h1>{s.title}</h1><p>{s.summary}</p></div>
      <div className="duo">
        <article className="duo-card"><h3>What is included</h3><ul>{s.features.map((f) => <li key={f}>{f}</li>)}</ul></article>
        <article className="duo-card"><h3>At a glance</h3>
          <ul><li>Starting from ₹{s.from.toLocaleString('en-IN')}</li><li>Typical timeline: {s.timeline}</li><li>Best for: {s.best}</li></ul>
        </article>
      </div>
      <h2 style={{ marginTop: 40 }}>Technology</h2>
      <div className="techs">{s.tech.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="actions" style={{ marginTop: 32 }}>
        <a className="btn primary" href="/estimate">Estimate your cost</a>
        <a className="btn" href="/start">Start a project</a>
      </div>
    </main>
    <SiteFooter />
  </>);
}