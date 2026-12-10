import { IconButton, Meta, PrimaryButton, StatusBar } from '../components/ui';
import { byId, HOME } from '../data/places';
import { fmtMiles } from '../lib/geo';
import { useStore } from '../state/store';

export function Arrival({ id }: { id: string }) {
  const { tab, go, notify, reminderAt, skips } = useStore();
  const trip = skips.find((s) => s.id === id);
  const p = byId(id)!;
  const bg = p.arrivalImage ?? p.image ?? '/a/atlas.jpg';
  const picks = p.arrivalPicks ?? p.nearby?.slice(0, 3) ?? [];
  const remindText = reminderAt
    ? new Date(reminderAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    : null;

  return (
    <main className="screen arrival">
      <img className="arrival-bg" src={bg} alt="" />
      <StatusBar tone={p.arrivalImage || p.image ? 'dark' : 'light'} />

      <section className="sheet arrival-sheet" aria-labelledby="arrival-title">
        <IconButton icon="close" size={32} label="Close" className="arrival-close" onClick={() => tab('home')} />
        <div className="sheet-scroll arrival-body">
          <div className="stack-4">
            <h1 id="arrival-title" className="h-24">
              Welcome to {p.name}!
            </h1>
            <p className="sub">
              You’ve skipped {fmtMiles(trip?.miles ?? 0)} miles{trip?.from && trip.from !== HOME.name ? ` from ${trip.from}` : ''}. Now make the most of being here.
            </p>
          </div>

          {picks.length > 0 && (
            <section className="stack-8">
              <div className="row-between">
                <h2 className="h-14">A few things nearby</h2>
                <button className="textlink seeall" onClick={() => go({ name: 'detail', id })}>
                  See all <img src="/a/arrow-right.svg" alt="" width={14} height={14} />
                </button>
              </div>
              <div className="stack-12">
                {picks.map((n) => (
                  <button key={n.name} className="nearbyrow" onClick={() => notify(`Directions to ${n.name} · ${n.walk}`)}>
                    <img className="nearbyrow-img" src={n.image} alt="" />
                    <span className="nearbyrow-text">
                      <strong>{n.name}</strong>
                      <span>{n.kind}</span>
                      <Meta pin="sm" size={10}>
                        {n.walk}
                      </Meta>
                    </span>
                    <img src="/a/arrow-right.svg" alt="" width={14} height={14} />
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="arrival-cta">
          <p>{remindText ? `We’ll remind you to head home at ${remindText}` : 'Your return is always one tap away'}</p>
          <PrimaryButton block mark onClick={() => go({ name: 'confirmHome', id })}>
            Skip home
          </PrimaryButton>
        </div>
      </section>
    </main>
  );
}
