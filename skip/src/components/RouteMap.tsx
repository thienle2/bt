/** The dark atlas header from the confirm screen: origin on the left, glowing destination on the right. */
export function RouteMap({ from, to }: { from: string; to: string }) {
  return (
    <div className="routemap" role="img" aria-label={`Route from ${from} to ${to}`}>
      <img className="routemap-bg" src="/a/atlas.jpg" alt="" />
      <div className="routemap-glow">
        <div>
          <img src="/a/glow-sm.svg" alt="" />
        </div>
      </div>
      <div className="routemap-arc">
        <div>
          <img src="/a/arc.svg" alt="" />
        </div>
      </div>
      <div className="routemap-dot to">
        <img src="/a/route-dot-a.svg" alt="" />
      </div>
      <div className="routemap-dot from">
        <img src="/a/route-dot-b.svg" alt="" />
      </div>
      <span className="routemap-label from">{from}</span>
      <span className="routemap-label to">{to}</span>
    </div>
  );
}
