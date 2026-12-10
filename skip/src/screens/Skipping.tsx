import { useEffect, useRef, useState } from 'react';
import { SkipFill } from '../components/SkipFill';
import { StatusBar } from '../components/ui';
import { byId, HOME } from '../data/places';
import { useStore } from '../state/store';

const DURATION = 3200;

export function Skipping({ id, direction, remind }: { id: string; direction: 'there' | 'home'; remind?: number }) {
  const { back, replace, completeSkip, returnHome, tab, notify } = useStore();
  const p = byId(id)!;
  const [{ progress, phase }, setAnim] = useState({ progress: 0, phase: 0 });
  const done = useRef(false);
  const dest = direction === 'home' ? HOME.name : p.location.split(',')[0];

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / DURATION);
      // ease-in-out so the bar lingers briefly before "arriving"
      setAnim({ progress: k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2, phase: (t - start) / 160 });
      if (k < 1) raf = requestAnimationFrame(tick);
      else if (!done.current) {
        done.current = true;
        if (direction === 'there') {
          completeSkip(id, remind ?? null);
          replace({ name: 'arrival', id });
        } else {
          returnHome();
          tab('home');
          notify(`Welcome back to ${HOME.name}`);
        }
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main className="screen skipping">
      <div className="skipping-glow" style={{ opacity: 0.35 + 0.65 * progress }} aria-hidden>
        <div>
          <img src="/a/glow-lg.svg" alt="" />
        </div>
      </div>
      <StatusBar />
      <header className="skipping-head">
        <h1 className="skipping-title" aria-live="polite">
          Skipping to {dest}...
        </h1>
        <p className="skipping-note">This will only take a moment!</p>
      </header>
      <div
        className="skipping-mark"
        role="progressbar"
        aria-label={`Skipping to ${dest}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <SkipFill progress={progress} phase={phase} />
      </div>
      <button
        className="ghost cancel"
        onClick={() => {
          done.current = true;
          back();
          notify('Skip cancelled — no credits used');
        }}
      >
        Cancel
      </button>
    </main>
  );
}
