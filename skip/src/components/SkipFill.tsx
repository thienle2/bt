import { useId } from 'react';

// The Skip mark's outline and gradients, from logo-2.svg / logo-3.svg in the Figma export.
const W = 171.457;
const H = 199;
const SHAPE =
  'M18.551 48.3441C53.6856 31.4795 90.2255 16.0203 132.387 1.96652C154.873 -5.34146 171.457 8.43128 171.457 31.4795V167.52C171.457 190.569 154.873 204.341 132.387 197.033C90.2255 182.98 53.6856 167.52 18.551 150.656C7.02691 145.034 0 135.759 0 122.548V76.4517C0 63.2412 7.02691 53.9656 18.551 48.3441Z';

/** Width of the soft leading edge, as a fraction of the mark's width. */
const EDGE = 0.22;

/**
 * Loading state for a Skip: the mark starts as a 1px white outline and fills
 * with its gradient, sweeping left to right with a soft leading edge, as
 * `progress` goes from 0 to 1.
 */
export function SkipFill({ progress }: { progress: number }) {
  const id = useId().replace(/:/g, '');
  // The edge starts fully left of the mark and finishes fully right of it, so 0 is empty and 1 is solid.
  const solid = progress * (1 + EDGE) - EDGE;
  return (
    <div className="skipfill" aria-hidden>
      <div className="skipfill-bloom" style={{ opacity: progress }}>
        <img src="/a/logo-1.svg" alt="" />
      </div>
      <svg className="skipfill-svg" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" overflow="visible">
        <defs>
          <linearGradient id={`${id}l`} x1="20.5748" y1="35.82" x2="176.365" y2="140.583" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8F7CFF" />
            <stop offset="0.48" stopColor="#C7BEFF" />
            <stop offset="0.78" stopColor="#E0DAFF" />
            <stop offset="1" stopColor="#A99AFF" />
          </linearGradient>
          <radialGradient
            id={`${id}r`}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(133.736 95.52) scale(111.447 129.35)"
          >
            <stop stopColor="white" stopOpacity="0.92" />
            <stop offset="0.34" stopColor="#E8E2FF" stopOpacity="0.55" />
            <stop offset="1" stopColor="#B3A6FF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${id}m`} x1="0" y1="0" x2={W} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset={solid} stopColor="#fff" />
            <stop offset={solid + EDGE} stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id={`${id}k`} maskUnits="userSpaceOnUse" x="-2" y="-8" width={W + 4} height={H + 16}>
            <rect x="-2" y="-8" width={W + 4} height={H + 16} fill={`url(#${id}m)`} />
          </mask>
        </defs>
        <g mask={`url(#${id}k)`}>
          <path d={SHAPE} fill={`url(#${id}l)`} />
          <path d={SHAPE} fill={`url(#${id}r)`} />
        </g>
        <path
          d={SHAPE}
          fill="none"
          stroke="#fff"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          strokeOpacity={1 - 0.65 * progress}
        />
      </svg>
      <div className="skipfill-shine" style={{ opacity: progress }}>
        <img src="/a/logo-4.svg" alt="" />
      </div>
    </div>
  );
}
