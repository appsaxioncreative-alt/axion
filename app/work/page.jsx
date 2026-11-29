import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import Works from '@/components/Works';
import Tracker from '@/components/Tracker';
import CtaBand from '@/components/CtaBand';
import { getProjects } from '@/lib/projects';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Our work | Axion Creatives' };

export default async function Page() {
  const projects = await getProjects();
  return (<>
    <Tracker />
    <SiteHeader />
    <main>
      <section className="container section">
        <div className="sectionhead"><h1>Our work</h1><p>Live demos across fitness, fashion, e-commerce, education and healthcare. Open any to explore.</p></div>
        <Works projects={projects} />
      </section>
      <CtaBand title="Want something like this?" />
    </main>
    <SiteFooter />
  </>);
}