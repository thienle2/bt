import { useEffect, useLayoutEffect, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { Place, TileIcon } from '../data/places';
import { metaLine } from '../lib/geo';
import { useStore, type Tab } from '../state/store';

const a = (name: string) => `/a/${name}.svg`;

/* ---------- Device chrome ---------- */

export function StatusBar({ tone = 'light', solid }: { tone?: 'light' | 'dark'; solid?: boolean }) {
  return (
    <div className={`statusbar ${tone} ${solid ? 'solid' : ''}`} aria-hidden>
      <span className="statusbar-time">9:41</span>
      <span className="statusbar-island" />
      <img className="statusbar-icons" src={a(tone === 'dark' ? 'status-icons-alt' : 'status-icons')} alt="" />
    </div>
  );
}

const NAV: { id: Tab; label: string; icon: string; activeIcon?: string }[] = [
  { id: 'home', label: 'Home', icon: 'nav-home', activeIcon: 'nav-home-active' },
  { id: 'explore', label: 'Explore', icon: 'nav-explore', activeIcon: 'nav-explore-active' },
  { id: 'skips', label: 'Skips', icon: 'nav-skips' },
  { id: 'saved', label: 'Saved', icon: 'nav-saved' },
  { id: 'profile', label: 'Profile', icon: 'nav-profile' },
];

export function BottomNav({ active }: { active: Tab }) {
  const { tab } = useStore();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [hl, setHl] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const el = refs.current[active];
    if (el) setHl({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active]);

  return (
    <nav className="bottomnav" aria-label="Primary">
      {hl && <span className="bottomnav-highlight" style={{ transform: `translateX(${hl.left - 6}px)`, width: hl.width }} />}
      {NAV.map((n) => {
        const on = n.id === active;
        return (
          <button
            key={n.id}
            ref={(el) => (refs.current[n.id] = el)}
            className={`bottomnav-item ${on ? 'on' : ''}`}
            aria-current={on ? 'page' : undefined}
            onClick={() => tab(n.id)}
          >
            <img src={a(on && n.activeIcon ? n.activeIcon : n.icon)} alt="" width={24} height={24} />
            <span>{n.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

export function Toast() {
  const { toast } = useStore();
  return (
    <div className={`toast ${toast ? 'show' : ''}`} role="status" aria-live="polite">
      {toast}
    </div>
  );
}

/* ---------- Buttons ---------- */

type IconBtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { icon: string; size?: 30 | 32 | 36 | 44; label: string };

/** Frosted circular button used over photos and maps. */
export function IconButton({ icon, size = 36, label, className = '', ...rest }: IconBtnProps) {
  return (
    <button className={`iconbtn s${size} ${className}`} aria-label={label} title={label} {...rest}>
      <img src={a(icon)} alt="" />
    </button>
  );
}

export function HeartButton({ id, size = 30, className = '' }: { id: string; size?: 30 | 36; className?: string }) {
  const { saved, toggleSave } = useStore();
  const on = saved.includes(id);
  return (
    <IconButton
      icon={size === 36 ? 'heart' : 'heart-btn'}
      size={size}
      label={on ? 'Remove from saved' : 'Save'}
      aria-pressed={on}
      className={`heart ${on ? 'on' : ''} ${className}`}
      onClick={(e) => {
        e.stopPropagation();
        toggleSave(id);
      }}
    />
  );
}

export function SkipMark() {
  return <img className="skipmark" src={a('skip-mark')} alt="" width={17.32} height={20.1} />;
}

export function PrimaryButton({
  children,
  mark,
  block,
  className = '',
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { mark?: boolean; block?: boolean }) {
  return (
    <button className={`primary ${block ? 'block' : ''} ${className}`} {...rest}>
      <span>{children}</span>
      {mark && <SkipMark />}
    </button>
  );
}

/* ---------- Inputs & chips ---------- */

export function SearchTrigger({ onClick }: { onClick: () => void }) {
  return (
    <button className="searchfield" onClick={onClick}>
      <img src={a('search')} alt="" width={18} height={18} />
      <span className="searchfield-placeholder">Skip to a new place</span>
    </button>
  );
}

export function SuggestionChip({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button className="suggestion" onClick={onClick}>
      {children}
    </button>
  );
}

/* ---------- Place pieces ---------- */

const PINS = { xs: ['pin-xs', 7.79, 8.5], sm: ['pin-sm', 11, 12], md: ['pin-md', 11.87, 12.95] } as const;

export function Meta({ children, pin = 'xs', size = 12 }: { children: ReactNode; pin?: keyof typeof PINS; size?: 10 | 11 | 12 }) {
  const [src, w, h] = PINS[pin];
  return (
    <span className="meta" style={{ fontSize: size }}>
      <img src={a(src)} alt="" width={w} height={h} />
      <span>{children}</span>
    </span>
  );
}

export function useNow(intervalMs = 30_000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(t);
  }, [intervalMs]);
  return now;
}

const TILE: Record<TileIcon, string> = { building: 'tile-building', image: 'tile-image', umbrella: 'tile-umbrella' };

/**
 * The list row used for last viewed, suggested, recent and trending places.
 * `media` picks a photo thumbnail (57 or 79px) or the 40px icon tile.
 */
export function PlaceRow({
  place,
  media,
  titleSize = 14,
  onOpen,
  trailing,
}: {
  place: Place;
  media: 'thumb57' | 'thumb79' | 'tile';
  titleSize?: 12 | 14;
  onOpen: () => void;
  trailing?: ReactNode;
}) {
  const now = useNow();
  return (
    <div className="placerow">
      <button className="placerow-main" onClick={onOpen}>
        {media === 'tile' || !place.image ? (
          <span className="tile">
            <img src={a(TILE[place.icon])} alt="" width={24} height={24} />
          </span>
        ) : (
          <img className={`thumb ${media}`} src={place.image} alt="" />
        )}
        <span className="placerow-text">
          <strong style={{ fontSize: titleSize }}>{place.name}</strong>
          <span className="tagline">{place.tagline}</span>
          <Meta>{metaLine(place, now)}</Meta>
        </span>
      </button>
      {trailing}
    </div>
  );
}

export function Grabber({ onClick, label }: { onClick?: () => void; label?: string }) {
  return onClick ? (
    <button className="grabber" onClick={onClick} aria-label={label}>
      <span />
    </button>
  ) : (
    <div className="grabber" aria-hidden>
      <span />
    </div>
  );
}

/** Carousel position indicator, drawn to match the "scrolling photos" asset. */
export function PageDots({ count, index, size = 'lg' }: { count: number; index: number; size?: 'sm' | 'lg' }) {
  return (
    <span className={`pagedots ${size}`} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <i key={i} className={i === index ? 'on' : ''} />
      ))}
    </span>
  );
}

/* ---------- Brand art ---------- */

/** The large glowing Skip mark used on splash and while skipping. */
export function SkipArt({ variant }: { variant: 'splash' | 'skipping' }) {
  return (
    <div className={`skipart ${variant}`} aria-hidden>
      <div className="skipart-glow">
        <div className="skipart-glow-rot">
          <img src={a('glow-lg')} alt="" />
        </div>
      </div>
      <div className="skipart-logo l1">
        <img src={a('logo-1')} alt="" />
      </div>
      <div className="skipart-logo">
        <img src={a('logo-2')} alt="" />
      </div>
      <div className="skipart-logo">
        <img src={a('logo-3')} alt="" />
      </div>
      <div className="skipart-shine">
        <img src={a('logo-4')} alt="" />
      </div>
    </div>
  );
}
