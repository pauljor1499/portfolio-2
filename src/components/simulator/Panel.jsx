import { Card } from '@mantine/core'
import { Heading } from '../dialog'

export default function Panel({ title, children, ...props }) {
  return (
    <Card component="section" aria-label={title} padding="md" radius="md" withBorder bg="dark.8" className="sim-panel" {...props}>
      <Heading>{title}</Heading>
      {children}
    </Card>
  )
}
