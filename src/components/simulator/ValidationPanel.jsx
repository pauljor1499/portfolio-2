import { Alert, Button, Group, Stack, Text } from '@mantine/core'

function Finding({ rule, onFix }) {
  return (
    <Group justify="space-between" wrap="nowrap" align="center" gap="sm">
      <Text fz="sm" c="gray.3">
        {rule.message}
      </Text>
      {rule.fix && (
        <Button size="compact-xs" variant="outline" color="cyan.4" onClick={() => onFix(rule.fix)} style={{ flexShrink: 0 }}>
          {rule.fix.label}
        </Button>
      )}
    </Group>
  )
}

export default function ValidationPanel({ errors, hints, onFix }) {
  return (
    <Stack gap="xs" aria-live="polite">
      {errors.length > 0 ? (
        <Alert color="red" title="This will not run yet" variant="light">
          <Stack gap="xs">
            {errors.map((rule) => (
              <Finding key={rule.id} rule={rule} onFix={onFix} />
            ))}
          </Stack>
        </Alert>
      ) : (
        <Text fz="sm" c="teal.4">
          ✓ These parts fit together. Add a task to see them work.
        </Text>
      )}
      {hints.length > 0 && (
        <details className="sim-hints">
          <summary>
            {hints.length} {hints.length === 1 ? 'suggestion' : 'suggestions'}
          </summary>
          <Stack gap="xs" mt="xs">
            {hints.map((rule) => (
              <Finding key={rule.id} rule={rule} onFix={onFix} />
            ))}
          </Stack>
        </details>
      )}
    </Stack>
  )
}
