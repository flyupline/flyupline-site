import { PLANE, RUNWAY } from '../ui/Logo.jsx'
import { IconClock, IconHeadset, IconPause, IconPlay } from '../ui/Icons.jsx'

// A window seat: the shade lifts on load to show the destination on the board,
// while the logo's plane takes off along a route drawn around the window.
const PATH = 'M-46 470 C -96 300, -70 90, 90 -6 S 330 -20, 440 -52'
const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function FlightScene({ dests, index, paused, onToggle }) {
  const n = dests.length
  // Keep only the outgoing, current and next photos mounted: the crossfade works and the rest load on demand.
  const mounted = new Set([(index + n - 1) % n, index, (index + 1) % n])
  return (
    <div className="sk-scene">
      <div className="sk-window" aria-hidden="true">
        <div className="sk-window-glass">
          {dests.map((d, i) => mounted.has(i) && (
            <img key={d.name} src={d.img} alt="" className={i === index ? 'is-on' : undefined} fetchPriority={i === 0 ? 'high' : undefined} />
          ))}
          <span className="sk-cloud c1" />
          <span className="sk-window-shade" />
        </div>
      </div>
      <svg viewBox="0 0 400 500" className="sk-scene-svg" aria-hidden="true">
        <defs>
          <mask id="trail-reveal" maskUnits="userSpaceOnUse" x="-200" y="-200" width="800" height="900">
            <path d={PATH} pathLength="1" className="sk-trail-mask" fill="none" stroke="#fff" strokeWidth="8" />
          </mask>
        </defs>
        <path d={PATH} fill="none" className="sk-trail" mask="url(#trail-reveal)" />
        <path d={RUNWAY} fill="var(--accent)" fillRule="evenodd" transform="translate(-50 478) scale(0.5) translate(-574.6 -103.67)" />
        <g className="sk-scene-plane">
          {/* Plane glyph turned to point along +x so animateMotion can steer it. */}
          <g transform="rotate(48.75) scale(0.5) translate(-637 -49)">
            <path d={PLANE} fill="var(--accent)" />
          </g>
          {reduce ? (
            <animateMotion dur="0.01s" fill="freeze" rotate="auto" keyPoints="1;1" keyTimes="0;1" path={PATH} />
          ) : (
            <animateMotion dur="4.8s" fill="freeze" rotate="auto" calcMode="spline" keyPoints="0;0;1" keyTimes="0;0.15;1" keySplines="0 0 1 1;0.45 0 0.2 1" path={PATH} />
          )}
        </g>
      </svg>
      <div className="sk-scene-chip chip-a" aria-hidden="true"><IconClock /> Options within 24 hours</div>
      <div className="sk-scene-chip chip-b" aria-hidden="true"><IconHeadset /> Real people, 24/7</div>
      <button type="button" className="sk-window-toggle" onClick={onToggle} aria-label={paused ? 'Play destination slideshow' : 'Pause destination slideshow'}>
        {paused ? <IconPlay /> : <IconPause />}
      </button>
    </div>
  )
}
