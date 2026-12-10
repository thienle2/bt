import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { byId } from '../data/places';
import { costOf, milesBetween, originFor } from '../lib/geo';

export type Tab = 'home' | 'explore' | 'skips' | 'saved' | 'profile';

export type Route =
  | { name: 'splash' }
  | { name: Tab }
  | { name: 'search'; query?: string }
  | { name: 'detail'; id: string }
  | { name: 'confirm'; id: string }
  /** Confirm returning home from `id`, with the option to skip somewhere else instead. */
  | { name: 'confirmHome'; id: string }
  | { name: 'skipping'; id: string; direction: 'there' | 'home'; remind?: number }
  | { name: 'arrival'; id: string };

/** `from` is the origin's display name ("Boston" or the previous destination's city). */
export type SkipRecord = { id: string; at: string; cost: number; miles: number; from?: string };

type Persisted = {
  onboarded: boolean;
  credits: number;
  saved: string[];
  recent: string[];
  lastViewed: string;
  skips: SkipRecord[];
  /** Place the user is currently at, or null when home in Boston. */
  away: string | null;
  reminderAt: string | null;
};

const KEY = 'skip-prototype-v1';
const START_CREDITS = 120;

const DEFAULTS: Persisted = {
  onboarded: false,
  credits: START_CREDITS,
  saved: [],
  recent: ['tokyo', 'berlin', 'cape-town'],
  lastViewed: 'rio',
  skips: [],
  away: null,
  reminderAt: null,
};

function load(): Persisted {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

type Store = Persisted & {
  route: Route;
  depth: number;
  toast: string | null;
  go: (r: Route) => void;
  replace: (r: Route) => void;
  back: () => void;
  tab: (t: Tab) => void;
  notify: (msg: string) => void;
  toggleSave: (id: string) => void;
  viewed: (id: string) => void;
  searched: (id: string) => void;
  clearRecent: () => void;
  completeSkip: (id: string, reminderMins: number | null) => void;
  returnHome: () => void;
  onboard: () => void;
  addCredits: (n: number) => void;
  reset: () => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Persisted>(load);
  const [stack, setStack] = useState<Route[]>(() => [data.onboarded ? { name: 'home' } : { name: 'splash' }]);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number>();

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch {
      /* private mode: prototype still works for this session */
    }
  }, [data]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const patch = (p: Partial<Persisted>) => setData((d) => ({ ...d, ...p }));

  const store = useMemo<Store>(() => {
    const route = stack[stack.length - 1];
    return {
      ...data,
      route,
      depth: stack.length,
      toast,
      go: (r) => setStack((s) => [...s, r]),
      replace: (r) => setStack((s) => [...s.slice(0, -1), r]),
      back: () => setStack((s) => (s.length > 1 ? s.slice(0, -1) : s)),
      tab: (t) => setStack([{ name: t }]),
      notify,
      toggleSave: (id) => {
        const on = !data.saved.includes(id);
        patch({ saved: on ? [id, ...data.saved] : data.saved.filter((x) => x !== id) });
        const p = byId(id);
        notify(on ? `Saved ${p?.name ?? 'place'}` : `Removed from Saved`);
      },
      viewed: (id) => patch({ lastViewed: id }),
      searched: (id) => patch({ recent: [id, ...data.recent.filter((x) => x !== id)].slice(0, 3) }),
      clearRecent: () => patch({ recent: [] }),
      completeSkip: (id, reminderMins) => {
        const p = byId(id)!;
        setData((d) => {
          const origin = originFor(d.away);
          const cost = costOf(p, origin);
          return {
            ...d,
            credits: d.credits - cost,
            away: id,
            reminderAt: reminderMins ? new Date(Date.now() + reminderMins * 60_000).toISOString() : null,
            skips: [{ id, at: new Date().toISOString(), cost, miles: Math.round(milesBetween(origin, p)), from: origin.name }, ...d.skips],
          };
        });
      },
      returnHome: () => patch({ away: null, reminderAt: null }),
      onboard: () => {
        patch({ onboarded: true });
        setStack([{ name: 'home' }]);
      },
      addCredits: (n) => {
        patch({ credits: data.credits + n });
        notify(`Added ${n} credits`);
      },
      reset: () => {
        setData(DEFAULTS);
        setStack([{ name: 'splash' }]);
      },
    };
  }, [data, stack, toast, notify]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore outside StoreProvider');
  return s;
}
