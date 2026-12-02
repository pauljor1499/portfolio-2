import { Stack, Title, Text, Box } from '@mantine/core'

export default function SectionTitle({ eyebrow, title, mb = 50 }) {
  return (
    <Stack gap={4} align="center" mb={mb} className="reveal">
      {eyebrow && (
        <Text fz="sm" fw={600} c="cyan.4" tt="uppercase" className="mono" style={{ letterSpacing: 3 }}>
          {'// '}
          {eyebrow}
        </Text>
      )}
      <Title order={2} fz={{ base: 26, sm: 32 }} c="gray.0">
        {title}
      </Title>
      <Box
        w={60}
        h={3}
        mt={6}
        style={{ background: 'var(--mantine-color-cyan-5)', borderRadius: 999, boxShadow: '0 0 12px rgba(10, 247, 235, 0.7)' }}
      />
    </Stack>
  )
}
