import { useId } from 'react';

// The Skip mark's outline and gradients, from logo-2.svg / logo-3.svg in the Figma export.
const W = 171.457;
const H = 199;
const SHAPE =
  'M18.551 48.3441C53.6856 31.4795 90.2255 16.0203 132.387 1.96652C154.873 -5.34146 171.457 8.43128 171.457 31.4795V167.52C171.457 190.569 154.873 204.341 132.387 197.033C90.2255 182.98 53.6856 167.52 18.551 150.656C7.02691 145.034 0 135.759 0 122.548V76.4517C0 63.2412 7.02691 53.9656 18.551 48.3441Z';

/** Clip region rising from the bottom, with a soft wave on its surface that flattens out at 0% and 100%. */
function liquid(progress: number, phase: number) {
  const level = H * (1 - progress);
  const amp = 5 * Math.sin(Math.PI * progress);
  let d = `M-4 ${H + 4} L-4 ${level}`;
  for (let x = -4; x <= W + 4; x += 6) d += ` L${x} ${(level + amp * Math.sin(x / 20 + phase)).toFixed(2)}`;
  return `${d} L${W + 4} ${H + 4} Z`;
}

/**
 * Loading state for a Skip: the mark starts as a 1px white outline and fills
 * with its gradient from the bottom up as `progress` goes from 0 to 1.
 */
export function SkipFill({ progress, phase }: { progress: number; phase: number }) {
  const id = useId().replace(/:/g, '');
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
          <clipPath id={`${id}c`}>
            <path d={liquid(progress, phase)} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id}c)`}>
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
