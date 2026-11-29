'use client';
import { useMemo, useState } from 'react';
import { estimator as cfg } from '@/lib/data';
import ProjectForm from './ProjectForm';

const inr = (n) => '₹' + (Math.round(n / 1000) * 1000).toLocaleString('en-IN');

function Group({ legend, options, selected, onPick }) {
  return (
    <fieldset><legend>{legend}</legend>
      <div className="chips">{options.map((o) => (
        <button type="button" key={o} aria-pressed={selected.includes(o)} className={selected.includes(o) ? 'chip on' : 'chip'} onClick={() => onPick(o)}>{o}</button>
      ))}</div>
    </fieldset>
  );
}

export default function Estimator() {
  const [type, setType] = useState('Mobile app');
  const [platforms, setPlatforms] = useState(['Android']);
  const [features, setFeatures] = useState([]);
  const [quote, setQuote] = useState(false);

  const toggle = (list, set, v) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const est = useMemo(() => {
    const low = cfg.types[type] + platforms.reduce((s, p) => s + cfg.platforms[p], 0) + features.reduce((s, f) => s + cfg.features[f], 0);
    return { low, high: low * (1 + cfg.range) };
  }, [type, platforms, features]);

  const summary = { type, platforms, features, from: est.low, to: Math.round(est.high) };
  return (
    <div className="estimator">
      <div className="est-form">
        <Group legend="What do you need?" options={Object.keys(cfg.types)} selected={[type]} onPick={setType} />
        <Group legend="Platforms" options={Object.keys(cfg.platforms)} selected={platforms} onPick={(v) => toggle(platforms, setPlatforms, v)} />
        <Group legend="Features" options={Object.keys(cfg.features)} selected={features} onPick={(v) => toggle(features, setFeatures, v)} />
      </div>
      <aside className="est-result" aria-live="polite">
        <p>Estimated starting price</p>
        <strong>{inr(est.low)} to {inr(est.high)}</strong>
        <small>A rough guide only. The final quote depends on scope and design.</small>
        {!quote
          ? <button className="btn primary" onClick={() => setQuote(true)}>Request a quotation</button>
          : <ProjectForm compact service={type} estimate={summary} />}
      </aside>
    </div>
  );
}