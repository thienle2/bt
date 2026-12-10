import { useEffect } from 'react';
import { Toast } from './components/ui';
import { Arrival } from './screens/Arrival';
import { Confirm } from './screens/Confirm';
import { ConfirmHome } from './screens/ConfirmHome';
import { Detail } from './screens/Detail';
import { Explore } from './screens/Explore';
import { Home } from './screens/Home';
import { Search } from './screens/Search';
import { Skipping } from './screens/Skipping';
import { Splash } from './screens/Splash';
import { Profile, Saved, Skips } from './screens/Tabs';
import { useStore, type Route } from './state/store';

function Screen({ route }: { route: Route }) {
  switch (route.name) {
    case 'splash':
      return <Splash />;
    case 'home':
      return <Home />;
    case 'explore':
      return <Explore />;
    case 'search':
      return <Search initial={route.query} />;
    case 'detail':
      return <Detail id={route.id} />;
    case 'confirm':
      return <Confirm id={route.id} />;
    case 'confirmHome':
      return <ConfirmHome id={route.id} />;
    case 'skipping':
      return <Skipping id={route.id} direction={route.direction} remind={route.remind} />;
    case 'arrival':
      return <Arrival id={route.id} />;
    case 'skips':
      return <Skips />;
    case 'saved':
      return <Saved />;
    case 'profile':
      return <Profile />;
  }
}

export function App() {
  const { route, depth, back } = useStore();
  const key = `${depth}-${route.name}-${'id' in route ? route.id : ''}`;

  // Escape steps back, like a swipe-back gesture on device.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return;
      if ((e.target as HTMLElement).tagName === 'INPUT') return;
      if (['detail', 'confirm', 'confirmHome', 'search'].includes(route.name)) back();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [route.name, back]);

  return (
    <div className="stage">
      <div className="device">
        <div className="viewport" key={key}>
          <Screen route={route} />
        </div>
        <Toast />
      </div>
    </div>
  );
}
