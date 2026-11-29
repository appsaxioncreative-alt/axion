'use client';
import { useState } from 'react';

const GITHUB = 'https://github.com/ShanNoushad'; // EDIT: your GitHub profile or repo URL

const FILES = {
  'Flutter': { name: 'project_status.dart', code: `class ProjectStatus extends StatelessWidget {
  const ProjectStatus({super.key, required this.id});
  final String id;

  @override
  Widget build(BuildContext context) {
    // Live data: the UI updates the moment Firestore changes
    return StreamBuilder<DocumentSnapshot>(
      stream: FirebaseFirestore.instance
          .collection('projects').doc(id).snapshots(),
      builder: (context, snap) {
        if (!snap.hasData) return const CircularProgressIndicator();
        final p = snap.data!.data() as Map<String, dynamic>;
        return ListTile(
          title: Text(p['title']),
          subtitle: Text(p['status']),
        );
      },
    );
  }
}` },
  'Next.js': { name: 'api/enquiry/route.js', code: `export const dynamic = 'force-dynamic';

export async function POST(req) {
  const b = await req.json();
  // Validate, then store the enquiry in Firestore
  if (!b.name || !b.idea) {
    return Response.json({ error: 'Missing fields' }, { status: 400 });
  }
  await db().collection('enquiries').add({
    name: b.name,
    idea: b.idea,
    status: 'new',
    createdAt: new Date(),
  });
  return Response.json({ ok: true });
}` },
};

const KW = 'class|extends|return|const|final|import|export|async|await|if|new|function|void|static|super|required';
const TOKEN = new RegExp(`(//.*$|'[^']*'|\\b(?:${KW})\\b)`);

function Line({ text }) {
  return text.split(TOKEN).map((part, i) => {
    if (i % 2 === 0) return part;
    const cls = part.startsWith('//') ? 'c' : part.startsWith("'") ? 's' : 'k';
    return <span key={i} className={cls}>{part}</span>;
  });
}

export default function SourceSection() {
  const [tab, setTab] = useState('Flutter');
  const f = FILES[tab];
  return (
    <section className="container section" id="source">
      <div className="sectionhead">
        <h2>Behind every product, there&rsquo;s a line of code.</h2>
        <p>The same patterns run through everything we ship: real-time data, clean APIs and a codebase you can hand over.</p>
      </div>

      <div className="src-grid">
        <div className="codewin">
          <div className="codebar">
            <i /><i /><i />
            <div className="codetabs" role="tablist">
              {Object.keys(FILES).map((k) => (
                <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{k}</button>
              ))}
            </div>
            <span className="codefile">{f.name}</span>
          </div>
          <pre tabIndex={0}><code>{f.code.split('\n').map((l, i) => <div key={i}><Line text={l} /></div>)}</code></pre>
        </div>

        <div className="arch">
          <h3>How it fits together</h3>
          <svg viewBox="0 0 520 230" role="img" aria-label="Flutter app and Next.js web call API routes, which use Firebase and Cloudinary" fill="none" stroke="currentColor" strokeWidth="1.5">
            <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L7 4L0 8z" fill="currentColor" stroke="none" /></marker></defs>
            <rect x="6" y="20" width="130" height="50" rx="10" /><text x="71" y="50" textAnchor="middle" stroke="none">Flutter app</text>
            <rect x="6" y="160" width="130" height="50" rx="10" /><text x="71" y="190" textAnchor="middle" stroke="none">Next.js web</text>
            <rect x="195" y="90" width="130" height="50" rx="10" /><text x="260" y="120" textAnchor="middle" stroke="none">API routes</text>
            <rect x="384" y="20" width="130" height="50" rx="10" /><text x="449" y="50" textAnchor="middle" stroke="none">Firebase</text>
            <rect x="384" y="160" width="130" height="50" rx="10" /><text x="449" y="190" textAnchor="middle" stroke="none">Cloudinary</text>
            <path d="M136 50 L195 105" markerEnd="url(#ar)" /><path d="M136 185 L195 125" markerEnd="url(#ar)" />
            <path d="M325 105 L384 55" markerEnd="url(#ar)" /><path d="M325 125 L384 180" markerEnd="url(#ar)" />
          </svg>
          <p className="muted">Clients and APIs talk over secure connections. Data lives in Firebase, media in Cloudinary.</p>
          <a className="btn primary" href={GITHUB} target="_blank" rel="noopener noreferrer">Explore the source on GitHub ↗</a>
        </div>
      </div>
    </section>
  );
}