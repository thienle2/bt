import { useState } from 'react';
import { Grabber, IconButton, PrimaryButton, StatusBar } from '../components/ui';
import { byId, HOME } from '../data/places';
import { costOf } from '../lib/geo';
import { useStore } from '../state/store';

const REMINDERS: { label: string; mins: number | 'custom' }[] = [
  { label: 'In 30 minutes', mins: 30 },
  { label: 'In 1 hour', mins: 60 },
  { label: 'In 2 hours', mins: 120 },
  { label: 'Custom', mins: 'custom' },
];

export function Confirm({ id }: { id: string }) {
  const { back, go, credits, tab } = useStore();
  const p = byId(id)!;
  const cost = costOf(p);
  const [remind, setRemind] = useState(true);
  const [choice, setChoice] = useState(0);
  const [custom, setCustom] = useState(90);
  const short = p.location.split(',')[0];
  const enough = credits >= cost;
  const mins = REMINDERS[choice].mins === 'custom' ? custom : (REMINDERS[choice].mins as number);

  return (
    <main className="screen confirm">
      <div className="routemap" role="img" aria-label={`Route from ${HOME.name} to ${short}`}>
        <img className="routemap-bg" src="/a/atlas.jpg" alt="" />
        <div className="routemap-glow">
          <div>
            <img src="/a/glow-sm.svg" alt="" />
          </div>
        </div>
        <div className="routemap-arc">
          <div>
            <img src="/a/arc.svg" alt="" />
          </div>
        </div>
        <div className="routemap-dot to">
          <img src="/a/route-dot-a.svg" alt="" />
        </div>
        <div className="routemap-dot from">
          <img src="/a/route-dot-b.svg" alt="" />
        </div>
        <span className="routemap-label from">{HOME.name}</span>
        <span className="routemap-label to">{short}</span>
      </div>
      <StatusBar />
      <IconButton icon="back" label="Back" className="confirm-back" onClick={back} />

      <section className="sheet confirm-sheet" aria-labelledby="confirm-title">
        <Grabber />
        <div className="sheet-scroll confirm-body">
          <h1 id="confirm-title" className="h-18 medium center">
            Confirm final destination
          </h1>
          {p.image ? <img className="confirm-photo" src={p.image} alt="" /> : <div className="confirm-photo blank" />}
          <div className="confirm-place">
            <img src="/a/place-badge.svg" alt="" width={40} height={40} />
            <div>
              <strong>{p.name}</strong>
              <span>{p.address}</span>
            </div>
          </div>
          <dl className="kv">
            <div>
              <dt>Arrival</dt>
              <dd>{p.arrivalPoint}</dd>
            </div>
            <div>
              <dt>Stay duration</dt>
              <dd>Unlimited</dd>
            </div>
            <div>
              <dt>Cost</dt>
              <dd className={enough ? '' : 'warn'}>
                {cost} credits{!enough && ` · you have ${credits}`}
              </dd>
            </div>
          </dl>

          <div className="reminder">
            <div className="reminder-head">
              <img src="/a/bell.svg" alt="" width={24} height={24} />
              <div>
                <strong id="remind-label">Set a reminder to Skip back home</strong>
                <span>Get a notification to return home at a time that works for you</span>
              </div>
              <button
                role="switch"
                aria-checked={remind}
                aria-labelledby="remind-label"
                className={`toggle ${remind ? 'on' : ''}`}
                onClick={() => setRemind((r) => !r)}
              >
                <span />
              </button>
            </div>
            {remind && (
              <div className="reminder-chips" role="radiogroup" aria-label="Remind me">
                {REMINDERS.map((r, i) => (
                  <button key={r.label} role="radio" aria-checked={choice === i} className={`pill ${choice === i ? 'on' : ''}`} onClick={() => setChoice(i)}>
                    {r.label}
                  </button>
                ))}
              </div>
            )}
            {remind && REMINDERS[choice].mins === 'custom' && (
              <label className="custom-time">
                <span>Remind me in</span>
                <select value={custom} onChange={(e) => setCustom(Number(e.target.value))}>
                  {[15, 45, 90, 180, 240, 360, 480].map((m) => (
                    <option key={m} value={m}>
                      {m < 60 ? `${m} minutes` : `${m / 60} hours`}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        </div>

        <div className="confirm-cta">
          {enough ? (
            <PrimaryButton block mark onClick={() => go({ name: 'skipping', id, direction: 'there', remind: remind ? mins : undefined })}>
              Confirm Skip
            </PrimaryButton>
          ) : (
            <>
              <p className="warn-note">You need {cost - credits} more credits for this Skip.</p>
              <PrimaryButton block onClick={() => tab('profile')}>
                Get more credits
              </PrimaryButton>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
