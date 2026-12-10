import { useEffect, useMemo, useRef, useState } from 'react';
import { BottomNav, PlaceRow, StatusBar, SuggestionChip } from '../components/ui';
import { byId, PLACES, SUGGESTIONS, TRENDING_IDS, type Place } from '../data/places';
import { useStore } from '../state/store';

const ALL_SUGGESTIONS = SUGGESTIONS.flat();

function results(q: string): Place[] {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  const chip = ALL_SUGGESTIONS.find((c) => c.label.toLowerCase() === s);
  if (chip) return PLACES.filter((p) => p.tags.includes(chip.tag));
  return PLACES.filter((p) =>
    [p.name, p.location, p.landmark, p.tagline, ...p.tags].some((f) => f.toLowerCase().includes(s)),
  );
}

export function Search({ initial = '' }: { initial?: string }) {
  const { go, back, recent, searched, clearRecent } = useStore();
  const [q, setQ] = useState(initial);
  const input = useRef<HTMLInputElement>(null);
  const found = useMemo(() => results(q), [q]);

  useEffect(() => {
    input.current?.focus();
  }, []);

  const open = (id: string) => {
    searched(id);
    go({ name: 'detail', id });
  };

  return (
    <main className="screen search">
      <StatusBar solid />
      <div className="scroll search-scroll">
        <form
          className="stack-14 search-head"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (found[0]) open(found[0].id);
          }}
        >
          <label className="searchfield focused">
            <img src="/a/search.svg" alt="" width={18} height={18} />
            <span className="sr-only">Search destinations</span>
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && (q ? setQ('') : back())}
              placeholder="Skip to a new place"
              enterKeyHint="go"
              autoComplete="off"
            />
            {q && (
              <button type="button" className="clear" aria-label="Clear search" onClick={() => (setQ(''), input.current?.focus())}>
                <img src="/a/close.svg" alt="" width={16} height={16} />
              </button>
            )}
          </label>
          <div className="suggestion-rows">
            {SUGGESTIONS.map((row, i) => (
              <div className="suggestion-row" key={i}>
                {row.map((s) => (
                  <SuggestionChip key={s.label} onClick={() => setQ(s.label)}>
                    {s.label}
                  </SuggestionChip>
                ))}
              </div>
            ))}
          </div>
        </form>

        {q.trim() ? (
          <section className="stack-8" aria-live="polite">
            <h2 className="h-12">
              {found.length ? `${found.length} ${found.length === 1 ? 'place' : 'places'}` : 'No matches'}
            </h2>
            {found.length ? (
              <div className="stack-18">
                {found.map((p) => (
                  <PlaceRow key={p.id} place={p} media="tile" onOpen={() => open(p.id)} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <strong>We couldn’t find “{q.trim()}”</strong>
                <span>Try a city, a landmark, or a feeling like “somewhere romantic”.</span>
              </div>
            )}
          </section>
        ) : (
          <div className="stack-32">
            {recent.length > 0 && (
              <section className="stack-8">
                <div className="row-between">
                  <h2 className="h-12">Recent searches</h2>
                  <button className="textlink small" onClick={clearRecent}>
                    Clear
                  </button>
                </div>
                <div className="stack-18">
                  {recent.map((id) => {
                    const p = byId(id);
                    return p && <PlaceRow key={id} place={p} media="tile" onOpen={() => open(id)} />;
                  })}
                </div>
              </section>
            )}
            <section className="stack-8">
              <h2 className="h-12">Trending places</h2>
              <div className="stack-18">
                {TRENDING_IDS.map((id) => (
                  <PlaceRow key={id} place={byId(id)!} media="tile" onOpen={() => open(id)} />
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
      <BottomNav active="explore" />
    </main>
  );
}
