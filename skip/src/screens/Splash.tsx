import { SkipArt, StatusBar } from '../components/ui';
import { useStore } from '../state/store';

export function Splash() {
  const { onboard, notify } = useStore();
  return (
    <main className="screen splash">
      <StatusBar />
      <SkipArt variant="splash" />
      <header className="splash-head">
        <h1 className="wordmark">Skip</h1>
        <p className="splash-tag">
          Get there.
          <br />
          Skip the getting there.
        </p>
      </header>
      <div className="splash-actions">
        <button className="primary block tall" onClick={onboard} autoFocus>
          Get started!
        </button>
        <button
          className="textlink"
          onClick={() => {
            onboard();
            notify('Welcome back');
          }}
        >
          Log in
        </button>
      </div>
    </main>
  );
}
