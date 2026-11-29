import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import ProjectForm from '@/components/ProjectForm';
export const metadata = { title: 'Start a project | Axion Creatives' };

export default function Page() {
  return (<>
    <SiteHeader />
    <main className="container section">
      <div className="sectionhead"><h1>Start a project</h1><p>Tell us about your idea. We reply within 1 to 2 working days.</p></div>
      <ProjectForm />
    </main>
    <SiteFooter />
  </>);
}