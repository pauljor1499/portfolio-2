import { UnstyledButton } from '@mantine/core'
import Logo from './Logo'

export default function TechNode({ tech, onOpen }) {
  return (
    <UnstyledButton className="sim-node" onClick={() => onOpen(tech.id)} aria-label={`About ${tech.name}`} aria-haspopup="dialog">
      <Logo tech={tech} />
      {tech.name}
    </UnstyledButton>
  )
}
