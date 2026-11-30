'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { estimator as cfg } from '@/lib/data';
import ProjectForm from './ProjectForm';

const inr = (n) => '₹' + (Math.round(n / 1000) * 1000).toLocaleString('en-IN');

/* Counts smoothly from the old price to the new one */
function useCountUp(target) {
  const [value, setValue] = useState(target);
  const current = useRef(target);

  useEffect(() => {
    const from = current.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const t = still ? 1 : Math.min(Math.max((now - start) / 500, 0), 1);
      current.current = from + (target - from) * (1 - Math.pow(1 - t, 3));
      setValue(current.current);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return value;
}

function Group({ step, legend, hint, options, selected, onPick }) {
  return (
    <fieldset className="cost-group">
      <legend className="cost-sr">{legend}</legend>
      <div className="cost-group-head" aria-hidden="true">
        <span className="cost-step">{step}</span>
        <div><h2>{legend}</h2><p>{hint}</p></div>
      </div>
      <div className="cost-chips">
        {options.map((o) => {
          const on = selected.includes(o);
          return (
            <button type="button" key={o} aria-pressed={on} className={on ? 'cost-chip on' : 'cost-chip'} onClick={() => onPick(o)}>
              <i aria-hidden="true">{on ? '✓' : '+'}</i>{o}
            </button>
          );
        })}
      </div>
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
  const low = useCountUp(est.low);
  const high = useCountUp(est.high);

  const summary = { type, platforms, features, from: est.low, to: Math.round(est.high) };
  const picked = [type, ...platforms, ...features];

  return (
    <div className="cost-layout">
      <div className="cost-form">
        <Group step="1" legend="What do you need?" hint="Pick one." options={Object.keys(cfg.types)} selected={[type]} onPick={setType} />
        <Group step="2" legend="Platforms" hint="Pick all that apply." options={Object.keys(cfg.platforms)} selected={platforms} onPick={(v) => toggle(platforms, setPlatforms, v)} />
        <Group step="3" legend="Features" hint="Add what your product needs." options={Object.keys(cfg.features)} selected={features} onPick={(v) => toggle(features, setFeatures, v)} />
      </div>

      <aside className={quote ? 'cost-result open' : 'cost-result'}>
        <div className="cost-price">
          <p>Estimated starting price</p>
          <strong aria-hidden="true"><span>{inr(low)}</span> <small>to</small> <span>{inr(high)}</span></strong>
          <div className="cost-sr" aria-live="polite">{inr(est.low)} to {inr(est.high)}</div>
        </div>
        <div className="cost-body">
          <h3>Your selection</h3>
          <ul className="cost-picked">
            {picked.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <p className="cost-note">A rough guide only. The final quote depends on scope and design.</p>
          {!quote
            ? <button type="button" className="cost-cta" onClick={() => setQuote(true)}>Request a quotation →</button>
            : <ProjectForm compact service={type} estimate={summary} />}
        </div>
      </aside>
    </div>
  );
}