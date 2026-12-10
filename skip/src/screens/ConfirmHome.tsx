import { RouteMap } from '../components/RouteMap';
import { Grabber, IconButton, Meta, PrimaryButton, StatusBar, useNow } from '../components/ui';
import { byId, HOME, PLACES } from '../data/places';
import { costOf, fmtMiles, milesBetween, originFor } from '../lib/geo';
import { useStore } from '../state/store';

function since(iso: string | undefined, now: Date) {
  if (!iso) return 'Just now';
  const mins = Math.max(1, Math.round((now.getTime() - new Date(iso).getTime()) / 60_000));
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  return `${h}h ${mins % 60}m`;
}

/**
 * Shown before skipping home. Confirms the trip back, and offers the nearest
 * places to skip on to instead — users don't have to go home first.
 */
export function ConfirmHome({ id }: { id: string }) {
  const { back, go, skips, credits } = useStore();
  const now = useNow();
  const here = byId(id)!;
  const origin = originFor(id);
  const arrived = skips.find((s) => s.id === id)?.at;

  const onward = PLACES.filter((p) => p.id !== id && p.image)
    .map((p) => ({ p, miles: milesBetween(origin, p), cost: costOf(p, origin) }))
    .sort((a, b) => a.miles - b.miles)
    .slice(0, 5);

  return (
    <main className="screen confirm">
      <RouteMap from={origin.name} to={HOME.name} />
      <StatusBar />
      <IconButton icon="back" label="Back" className="confirm-back" onClick={back} />

      <section className="sheet confirm-sheet" aria-labelledby="home-title">
        <Grabber />
        <div className="sheet-scroll confirm-body">
          <h1 id="home-title" className="h-18 medium center">
            Ready to head home?
          </h1>

          <div className="homecard">
            <img className="homecard-map" src="/a/map.jpg" alt="" />
            <span className="homecard-pin" aria-hidden />
            <div className="homecard-label">
              <strong>Home</strong>
              <span>North End, Boston, MA</span>
            </div>
          </div>

          <dl className="kv">
            <div>
              <dt>Leaving</dt>
              <dd>{here.name}</dd>
            </div>
            <div>
              <dt>Time here</dt>
              <dd>{since(arrived, now)}</dd>
            </div>
            <div>
              <dt>Distance</dt>
              <dd>{fmtMiles(milesBetween(origin, HOME))} miles</dd>
            </div>
            <div>
              <dt>Cost</dt>
              <dd>Free</dd>
            </div>
          </dl>

          <section className="stack-8 onward" aria-labelledby="onward-title">
            <div className="stack-4">
              <h2 id="onward-title" className="h-14">
                Not ready to go home?
              </h2>
              <p className="sub">Skip straight from {origin.name} to somewhere new. You have {credits} credits.</p>
            </div>
            <div className="carousel onward-list" role="list">
              {onward.map(({ p, miles, cost }) => {
                const short = cost > credits;
                return (
                  <button
                    key={p.id}
                    role="listitem"
                    className="onwardcard"
                    onClick={() => go({ name: 'confirm', id: p.id })}
                    aria-label={`Skip to ${p.name}, ${cost} credits`}
                  >
                    <img src={p.image} alt="" />
                    <strong>{p.name}</strong>
                    <Meta pin="sm" size={11}>
                      {fmtMiles(miles)} mi ‧ <b className={short ? 'warn' : ''}>{cost} credits</b>
                    </Meta>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="confirm-cta">
          <PrimaryButton block mark onClick={() => go({ name: 'skipping', id, direction: 'home' })}>
            Confirm Skip home
          </PrimaryButton>
        </div>
      </section>
    </main>
  );
}
