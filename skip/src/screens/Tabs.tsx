// Skips, Saved and Profile aren't in the Figma file. They extend the same
// visual language so the bottom nav never leads to a dead end.
import { BottomNav, HeartButton, PlaceRow, PrimaryButton, SkipMark, StatusBar } from '../components/ui';
import { byId } from '../data/places';
import { useStore } from '../state/store';

function Empty({ title, body, action }: { title: string; body: string; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="empty tall">
      <SkipMark />
      <strong>{title}</strong>
      <span>{body}</span>
      {action && (
        <button className="primary compact" onClick={action.onClick}>
          <span>{action.label}</span>
        </button>
      )}
    </div>
  );
}

export function Skips() {
  const { skips, go, tab } = useStore();
  return (
    <main className="screen tabscreen">
      <StatusBar solid />
      <div className="scroll tab-scroll">
        <h1 className="h-24">Your Skips</h1>
        {skips.length ? (
          <div className="stack-18">
            {skips.map((s) => {
              const p = byId(s.id)!;
              const when = new Date(s.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
              return (
                <div key={s.at} className="stack-4">
                  <span className="caption">
                    {when} ‧ {s.miles.toLocaleString('en-US')} miles ‧ {s.cost} credits
                  </span>
                  <PlaceRow place={p} media="thumb57" onOpen={() => go({ name: 'detail', id: p.id })} />
                </div>
              );
            })}
          </div>
        ) : (
          <Empty title="No Skips yet" body="Places you skip to will show up here." action={{ label: 'Find a place', onClick: () => tab('explore') }} />
        )}
      </div>
      <BottomNav active="skips" />
    </main>
  );
}

export function Saved() {
  const { saved, go, tab } = useStore();
  return (
    <main className="screen tabscreen">
      <StatusBar solid />
      <div className="scroll tab-scroll">
        <h1 className="h-24">Saved</h1>
        {saved.length ? (
          <div className="stack-18">
            {saved.map((id) => {
              const p = byId(id)!;
              return <PlaceRow key={id} place={p} media="thumb57" onOpen={() => go({ name: 'detail', id })} trailing={<HeartButton id={id} />} />;
            })}
          </div>
        ) : (
          <Empty title="Nothing saved yet" body="Tap the heart on any place to keep it here for later." action={{ label: 'Browse places', onClick: () => tab('home') }} />
        )}
      </div>
      <BottomNav active="saved" />
    </main>
  );
}

export function Profile() {
  const { credits, skips, saved, addCredits, reset } = useStore();
  const miles = skips.reduce((n, s) => n + s.miles, 0);
  return (
    <main className="screen tabscreen">
      <StatusBar solid />
      <div className="scroll tab-scroll">
        <h1 className="h-24">Profile</h1>
        <div className="profile-card">
          <span className="avatar" aria-hidden>
            MR
          </span>
          <div>
            <strong>Maya Reyes</strong>
            <span>Boston, MA</span>
          </div>
        </div>
        <dl className="stats wide">
          <div>
            <dt>Credits</dt>
            <dd>{credits}</dd>
          </div>
          <div>
            <dt>Skips</dt>
            <dd>{skips.length}</dd>
          </div>
          <div>
            <dt>Miles skipped</dt>
            <dd>{miles.toLocaleString('en-US')}</dd>
          </div>
          <div>
            <dt>Saved</dt>
            <dd>{saved.length}</dd>
          </div>
        </dl>
        <PrimaryButton block onClick={() => addCredits(50)}>
          Add 50 credits
        </PrimaryButton>
        <button className="ghost block" onClick={() => window.confirm('Reset all prototype data?') && reset()}>
          Reset prototype
        </button>
      </div>
      <BottomNav active="profile" />
    </main>
  );
}
