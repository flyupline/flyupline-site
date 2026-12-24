import { PLANE, RUNWAY } from '../ui/Logo.jsx'
import { IconClock, IconHeadset } from '../ui/Icons.jsx'

// The logo's runway and airplane, staged as a take-off along a dashed flight path.
const PATH = 'M58 222 C 100 168, 160 140, 250 128 S 410 96, 492 58'
const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function FlightScene() {
  return (
    <div className="sk-scene" aria-hidden="true">
      <div className="sk-scene-card">
        <img className="sk-scene-photo" src="/assets/img/home2/vacation-flyup-line-banner.jpg" alt="" fetchPriority="high" />
        <span className="sk-cloud c1" />
      </div>
      <svg viewBox="0 0 560 320" className="sk-scene-svg">
        <defs>
          <mask id="trail-reveal">
            <path d={PATH} pathLength="1" className="sk-trail-mask" fill="none" stroke="#fff" strokeWidth="8" />
          </mask>
        </defs>
        <path d={PATH} fill="none" className="sk-trail" mask="url(#trail-reveal)" />
        <path d={RUNWAY} fill="var(--accent)" fillRule="evenodd" transform="translate(48 230) scale(0.5) translate(-574.6 -103.67)" />
        <g className="sk-scene-plane">
          {/* Plane glyph turned to point along +x so animateMotion can steer it. */}
          <g transform="rotate(48.75) scale(0.5) translate(-637 -49)">
            <path d={PLANE} fill="var(--accent)" />
          </g>
          {reduce ? (
            <animateMotion dur="0.01s" fill="freeze" rotate="auto" keyPoints="1;1" keyTimes="0;1" path={PATH} />
          ) : (
            <animateMotion dur="3.8s" fill="freeze" rotate="auto" calcMode="spline" keyPoints="0;0;1" keyTimes="0;0.12;1" keySplines="0 0 1 1;0.45 0 0.2 1" path={PATH} />
          )}
        </g>
      </svg>
      <div className="sk-scene-chip chip-a"><IconClock /> Options within 24 hours</div>
      <div className="sk-scene-chip chip-b"><IconHeadset /> Real people, 24/7</div>
    </div>
  )
}
