import { useState } from 'react';
import { BottomNav, HeartButton, Meta, PageDots, PlaceRow, SearchTrigger, SkipMark, StatusBar, useNow } from '../components/ui';
import { byId, FILTERS, NEAR_IDS, PLACES, QUIET_IDS, type Place, type Tag } from '../data/places';
import { localTime, metaLine } from '../lib/geo';
import { useStore } from '../state/store';

export function Home() {
  const { go, lastViewed, away } = useStore();
  const [filter, setFilter] = useState<'all' | Tag>('all');
  const now = useNow();

  const match = (p: Place) => filter === 'all' || p.tags.includes(filter);
  const quiet = (filter === 'all' ? QUIET_IDS.map((id) => byId(id)!) : PLACES.filter((p) => p.image && match(p)));
  const near = NEAR_IDS.map((id) => byId(id)!).filter(match);
  const last = byId(lastViewed);
  const awayPlace = away ? byId(away) : null;
  const open = (id: string) => go({ name: 'detail', id });

  return (
    <main className="screen home">
      <StatusBar solid />
      <div className="scroll home-scroll">
        {awayPlace && <AwayCard place={awayPlace} />}

        <div className="filters" role="tablist" aria-label="Filter places">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              className={`filterchip ${filter === f.id ? 'on' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              <img src={`/a/${f.icon}.svg`} alt="" width={f.id === 'hidden' ? 14 : 12} height={f.id === 'hidden' ? 14 : 12} />
              {f.label}
            </button>
          ))}
        </div>

        <section className="home-search">
          <h1 className="h-18">Where do you want to skip to?</h1>
          <SearchTrigger onClick={() => go({ name: 'search' })} />
        </section>

        {last && filter === 'all' && (
          <section className="stack-8">
            <h2 className="h-16">Last viewed</h2>
            <PlaceRow place={last} media="thumb57" titleSize={12} onOpen={() => open(last.id)} trailing={<HeartButton id={last.id} />} />
          </section>
        )}

        <section className="stack-8">
          <h2 className="h-16">{filter === 'all' ? 'Somewhere quiet to decompress' : FILTERS.find((f) => f.id === filter)!.label}</h2>
          {quiet.length ? (
            <div className="carousel" role="list">
              {quiet.map((p) => (
                <article className="squarecard" role="listitem" key={p.id}>
                  <button className="squarecard-hit" onClick={() => open(p.id)}>
                    <img className="squarecard-img" src={p.image} alt="" />
                    <strong>{p.name}</strong>
                    <Meta pin="sm">{p.location}</Meta>
                  </button>
                  <HeartButton id={p.id} className="on-photo" />
                </article>
              ))}
            </div>
          ) : (
            <p className="empty-inline">Nothing here yet. Try another filter or search for a place.</p>
          )}
        </section>

        {near.length > 0 && (
          <section className="stack-8">
            <h2 className="h-16">Places near you</h2>
            <div className="stack-20">
              {near.map((p) => (
                <article className="widecard" key={p.id}>
                  <button className="widecard-hit" onClick={() => open(p.id)}>
                    <span className="widecard-media">
                      <img src={p.image} alt="" />
                      <PageDots count={4} index={0} size="sm" />
                    </span>
                    <span className="widecard-text">
                      <strong>{p.name}</strong>
                      <span className="tagline">{p.tagline}</span>
                      <Meta pin="sm">{metaLine(p, now)}</Meta>
                    </span>
                  </button>
                  <HeartButton id={p.id} className="on-photo" />
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      <button className="primary floating" onClick={() => go({ name: 'explore' })}>
        <span>Skip</span>
        <SkipMark />
      </button>
      <BottomNav active="home" />
    </main>
  );
}

/** Pinned to the top of Home while the user is away: where they are, and the way back. */
function AwayCard({ place }: { place: Place }) {
  const { go, tab, skips, reminderAt } = useStore();
  const now = useNow();
  const arrived = skips.find((s) => s.id === place.id)?.at;
  // Relative times: the card already shows destination-local time, so a clock time here would be ambiguous.
  const mins = (iso: string) => Math.abs(Math.round((new Date(iso).getTime() - now.getTime()) / 60_000));
  const dur = (m: number) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)}h ${m % 60}m`);
  const city = place.location.split(',')[0];

  return (
    <section className="awaycard" aria-label={`You're at ${place.name}`}>
      <img className="awaycard-bg" src={place.arrivalImage ?? place.image ?? '/a/atlas.jpg'} alt="" />
      <button className="awaycard-hit" onClick={() => go({ name: 'detail', id: place.id })} aria-label={`Open ${place.name}`} />
      <div className="awaycard-top">
        <span className="livechip">
          <i aria-hidden /> You’re in {city}
        </span>
        <span className="awaycard-time">{localTime(place.tz, now)} local</span>
      </div>
      <div className="awaycard-body">
        <strong>{place.name}</strong>
        <span>
          {arrived ? `Arrived ${dur(Math.max(1, mins(arrived)))} ago` : 'Exploring now'}
          {reminderAt && new Date(reminderAt) > now ? ` ‧ Reminder in ${dur(Math.max(1, mins(reminderAt)))}` : ''}
        </span>
      </div>
      <div className="awaycard-actions">
        <button className="primary compact" onClick={() => go({ name: 'confirmHome', id: place.id })}>
          <span>Skip home</span>
          <SkipMark />
        </button>
        <button className="ghost" onClick={() => tab('explore')}>
          Skip somewhere new
        </button>
      </div>
    </section>
  );
}
