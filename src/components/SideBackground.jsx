import HeroBackground from './HeroBackground'

// Repeats the hero's background along the left and right edges of the sections inside it.
export default function SideBackground({ children }) {
  return (
    <div className="side-bg">
      {children}
      <div className="side-bg-layer" aria-hidden="true">
        <div className="side-bg-view">
          <HeroBackground />
        </div>
      </div>
    </div>
  )
}
