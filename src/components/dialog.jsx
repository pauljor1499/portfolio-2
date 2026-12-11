import { Modal, Text } from '@mantine/core'

// The dark, cyan-edged dialog shared by the tech and project popups.
export function NeonModal(props) {
  return (
    <Modal
      centered
      size="lg"
      radius="md"
      overlayProps={{ backgroundOpacity: 0.7, blur: 6 }}
      styles={{
        content: { background: '#0d0d0f', border: '1px solid rgba(10, 247, 235, 0.4)', boxShadow: '0 0 40px rgba(10, 247, 235, 0.18)' },
        header: { background: '#0d0d0f' },
      }}
      {...props}
    />
  )
}

export function Heading({ children }) {
  return (
    <Text fz="sm" fw={600} c="cyan.4" tt="uppercase" className="mono" style={{ letterSpacing: 2 }}>
      {'// '}
      {children}
    </Text>
  )
}
