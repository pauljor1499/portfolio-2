// A two-way link between two layers. A packet travels along it only while a step uses it.
export default function Connector({ forward, back, connected, direction, stepKey, paused }) {
  return (
    <div className={`sim-link${connected ? '' : ' is-missing'}${direction ? ' is-active' : ''}`}>
      <span className="sim-link-label">
        {forward} <span className="sim-wide">→</span>
        <span className="sim-narrow">↓</span>
      </span>
      <span className="sim-line">
        {direction && (
          <span key={stepKey} className={`sim-track is-${direction}`} style={{ animationPlayState: paused ? 'paused' : 'running' }}>
            <span className="sim-packet" data-testid="packet" />
          </span>
        )}
      </span>
      <span className="sim-link-label">
        <span className="sim-wide">←</span>
        <span className="sim-narrow">↑</span> {back}
      </span>
    </div>
  )
}
