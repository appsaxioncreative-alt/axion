import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import CtaBand from '@/components/CtaBand';
import { about, whyUs, industries } from '@/lib/content';
export const metadata = { title: 'About | Axion Creatives' };

const Cards = ({ items, cls }) => (
  <div className={`cards ${cls}`}>{items.map(([t, d]) => <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
);

export default function Page() {
  return (<>
    <SiteHeader />
    <main>
      <section className="container section">
        <div className="sectionhead"><h1>About Axion Creatives</h1><p>A software studio focused on building products that last.</p></div>
        <Cards items={about} cls="three" />
      </section>
      <section className="container section">
        <div className="sectionhead"><h2>Why work with us</h2></div>
        <Cards items={whyUs} cls="four" />
      </section>
      <section className="container section">
        <div className="sectionhead"><h2>Industries we serve</h2><p>Experience across sectors, with solutions shaped to each one.</p></div>
        <Cards items={industries} cls="five" />
      </section>
      <CtaBand />
    </main>
    <SiteFooter />
  </>);
}