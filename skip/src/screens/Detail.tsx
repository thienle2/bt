import { useEffect, useRef, useState } from 'react';
import { HeartButton, IconButton, Meta, PageDots, PrimaryButton, StatusBar, useNow } from '../components/ui';
import { byId } from '../data/places';
import { costOf, localTime, originFor, toC } from '../lib/geo';
import { useStore } from '../state/store';

const CLAMP = 232;

export function Detail({ id }: { id: string }) {
  const { back, go, notify, viewed, credits, away } = useStore();
  const p = byId(id)!;
  const now = useNow();
  const [slide, setSlide] = useState(0);
  const [more, setMore] = useState(false);
  const [menu, setMenu] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const origin = originFor(away);
  const cost = costOf(p, origin);
  const photos = p.gallery ?? (p.image ? [p.image] : []);
  const here = away === p.id;

  useEffect(() => viewed(id), [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const share = async () => {
    const text = `${p.name} — ${p.location}`;
    try {
      if (navigator.share) await navigator.share({ title: p.name, text });
      else {
        await navigator.clipboard.writeText(text);
        notify('Link copied');
      }
    } catch {
      /* dismissed */
    }
  };

  const long = p.description.length > CLAMP;
  const shown = more || !long ? p.description : p.description.slice(0, CLAMP);

  return (
    <main className="screen detail">
      <div className="hero">
        {photos.length ? (
          <div
            className="hero-track"
            ref={track}
            onScroll={(e) => setSlide(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
            aria-label={`${p.name} photos`}
          >
            {photos.map((src, i) => (
              <img key={src} src={src} alt={i === 0 ? p.name : ''} draggable={false} />
            ))}
          </div>
        ) : (
          <div className="hero-fallback">
            <img src="/a/atlas.jpg" alt="" />
          </div>
        )}
        {photos.length > 1 && (
          <button
            className="hero-dots"
            aria-label={`Photo ${slide + 1} of ${photos.length}. Next photo`}
            onClick={() => {
              const el = track.current!;
              el.scrollTo({ left: ((slide + 1) % photos.length) * el.clientWidth, behavior: 'smooth' });
            }}
          >
            <PageDots count={photos.length} index={slide} />
          </button>
        )}
        <IconButton icon="back" label="Back" className="hero-back" onClick={back} />
        <div className="hero-actions">
          <IconButton icon="share" label="Share" onClick={share} />
          <HeartButton id={p.id} size={36} />
          <div className="menu-anchor">
            <IconButton icon="more" label="More options" aria-expanded={menu} onClick={() => setMenu((m) => !m)} />
            {menu && (
              <div className="menu" role="menu" onMouseLeave={() => setMenu(false)}>
                <button
                  role="menuitem"
                  onClick={async () => {
                    setMenu(false);
                    try {
                      await navigator.clipboard.writeText(p.address);
                      notify('Address copied');
                    } catch {
                      notify(p.address);
                    }
                  }}
                >
                  Copy address
                </button>
                <button
                  role="menuitem"
                  onClick={() => {
                    setMenu(false);
                    notify('Thanks — we’ll take a look');
                  }}
                >
                  Report a problem
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <StatusBar tone={photos.length ? 'dark' : 'light'} />

      <section className="sheet detail-sheet">
        <div className="sheet-scroll detail-body">
          <div className="stack-12">
            <div className="stack-6">
              <h1 className="h-24">{p.name}</h1>
              <div className="detail-sub">
                <span className="rating">
                  <img src="/a/star.svg" alt="" width={11} height={10.3} />
                  <b>{p.rating.toFixed(2)}</b>
                  <span>({p.reviews} reviews)</span>
                </span>
                <Meta pin="md" size={11}>
                  <b>{p.location}</b>
                </Meta>
              </div>
            </div>
            <dl className="stats">
              <div>
                <dt>Local time</dt>
                <dd>{localTime(p.tz, now, 'upper')}</dd>
              </div>
              <div>
                <dt>Weather</dt>
                <dd>
                  {p.tempF}°F/{toC(p.tempF)}°C
                </dd>
              </div>
              <div>
                <dt>Avg. time spent</dt>
                <dd>{p.avgTime}</dd>
              </div>
              <div>
                <dt>Travel duration</dt>
                <dd>Instant</dd>
              </div>
            </dl>
          </div>

          <p className="description">
            {long && !more ? (
              <>
                {shown.slice(0, -10)}
                <span className="fade">{shown.slice(-10)}</span>{' '}
              </>
            ) : (
              <>{shown} </>
            )}
            {long && (
              <button className="seemore" onClick={() => setMore((m) => !m)} aria-expanded={more}>
                {more ? 'See less' : 'See more'}
              </button>
            )}
          </p>

          {p.nearby && (
            <section className="stack-8">
              <h2 className="h-14">What’s nearby?</h2>
              <div className="carousel nearby">
                {p.nearby.map((n) => (
                  <article className="nearbycard" key={n.name}>
                    <img src={n.image} alt="" />
                    <strong>{n.name}</strong>
                    <Meta pin="sm" size={11}>
                      {n.walk}
                    </Meta>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        <footer className="detail-bar">
          <span className="credits">
            <img src="/a/coins.svg" alt="" width={15} height={15} />
            {cost} credits
          </span>
          <div className="detail-cta">
            {here ? (
              <>
                <PrimaryButton mark onClick={() => go({ name: 'confirmHome', id: p.id })}>
                  Skip home
                </PrimaryButton>
                <small>You’re here now</small>
              </>
            ) : (
              <>
                <PrimaryButton mark onClick={() => go({ name: 'confirm', id: p.id })}>
                  Skip there!
                </PrimaryButton>
                <small>{credits < cost ? `You have ${credits} credits` : away ? `Straight from ${origin.name}` : 'You can return home anytime'}</small>
              </>
            )}
          </div>
        </footer>
      </section>
    </main>
  );
}
