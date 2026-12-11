// Most logos need a light tile on the dark theme; the white GitHub mark needs a dark one.
export default function Logo({ tech }) {
  return (
    <span className={`sim-logo${tech.icon.endsWith('/github.png') ? ' is-dark' : ''}`}>
      <img src={tech.icon} alt="" />
    </span>
  )
}
