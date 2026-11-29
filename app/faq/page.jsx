import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import FaqExplorer from '@/components/FaqExplorer';
export const metadata = { title: 'Pricing, timelines, maintenance and technology | Axion Creatives' };

export default function Page() {
  return (<>
    <SiteHeader />
    <main className="container section">
      <div className="sectionhead"><h1>Pricing, timelines, maintenance and technology</h1><p>Search or browse by topic.</p></div>
      <FaqExplorer />
    </main>
    <SiteFooter />
  </>);
}