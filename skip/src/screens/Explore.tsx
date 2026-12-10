import { useState } from 'react';
import { BottomNav, Grabber, IconButton, PlaceRow, SearchTrigger, StatusBar, SuggestionChip } from '../components/ui';
import { byId, EXPLORE_IDS, SUGGESTIONS } from '../data/places';
import { useStore } from '../state/store';

// Map dots are positioned in the 402×874 design frame.
const MAP_DOTS: [number, number][] = [
  [376, 327], [50, 427], [23, 148], [381, 427], [312, 275], [154, 116], [4, -4],
];

export function Explore() {
  const { go, notify } = useStore();
  const [expanded, setExpanded] = useState(false);
  const [recentering, setRecentering] = useState(false);

  return (
    <main className="screen explore">
      <div className={`map ${recentering ? 'recenter' : ''}`} aria-label="Map of Boston's North End" role="img">
        <img className="map-img" src="/a/map.jpg" alt="" />
        <div className="map-beam">
          <div>
            <img src="/a/user-beam.svg" alt="" />
          </div>
        </div>
        {MAP_DOTS.map(([x, y], i) => (
          <img key={i} className="map-dot" src="/a/map-dot.svg" alt="" style={{ left: x, top: y }} />
        ))}
      </div>
      <StatusBar />

      <IconButton
        icon="locate"
        size={44}
        label="Center on my location"
        className="locate"
        onClick={() => {
          setRecentering(true);
          window.setTimeout(() => setRecentering(false), 600);
          notify('You’re in the North End, Boston');
        }}
      />

      <section className={`sheet floating ${expanded ? 'expanded' : ''}`} aria-label="Find a destination">
        <Grabber onClick={() => setExpanded((e) => !e)} label={expanded ? 'Collapse' : 'Expand'} />
        <div className="sheet-scroll">
          <div className="stack-14">
            <div className="stack-10">
              <h1 className="h-18">Where do you want to skip to?</h1>
              <SearchTrigger onClick={() => go({ name: 'search' })} />
            </div>
            <div className="suggestion-rows">
              {SUGGESTIONS.map((row, i) => (
                <div className="suggestion-row" key={i}>
                  {row.map((s) => (
                    <SuggestionChip key={s.label} onClick={() => go({ name: 'search', query: s.label })}>
                      {s.label}
                    </SuggestionChip>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="stack-8">
            <h2 className="h-12">Suggested places</h2>
            <div className="stack-18">
              {EXPLORE_IDS.map((id) => {
                const p = byId(id)!;
                return <PlaceRow key={id} place={p} media="thumb79" onOpen={() => go({ name: 'detail', id })} />;
              })}
            </div>
          </div>
        </div>
      </section>

      <BottomNav active="explore" />
    </main>
  );
}
