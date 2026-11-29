'use client';
import { useState } from 'react';
import { faqGroups } from '@/lib/data';

export default function FaqExplorer() {
  const groups = Object.keys(faqGroups);
  const [tab, setTab] = useState(groups[0]);
  const [q, setQ] = useState('');
  const all = Object.entries(faqGroups).flatMap(([g, items]) => items.map(([a, b]) => [g, a, b]));
  const shown = q ? all.filter(([, a, b]) => (a + b).toLowerCase().includes(q.toLowerCase())) : all.filter(([g]) => g === tab);
  return (
    <div>
      <input className="faq-search" type="search" placeholder="Search questions" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search FAQ" />
      {!q && <div className="chips">{groups.map((g) => (
        <button key={g} aria-pressed={tab === g} className={tab === g ? 'chip on' : 'chip'} onClick={() => setTab(g)}>{g}</button>))}</div>}
      <div className="faq">
        {shown.map(([g, a, b]) => <details key={a}><summary>{a}</summary><p>{b}</p></details>)}
        {!shown.length && <p>No match. Send us your question through the <a href="/start">enquiry form</a>.</p>}
      </div>
    </div>
  );
}