import { Button, Group, List, Text, TextInput } from '@mantine/core'
import { MAX_TITLE } from '../../simulator/engine'
import Panel from './Panel'

export default function DemoApp({ title, onTitle, onAdd, canAdd, tasks, rejected }) {
  return (
    <Panel title="Task Manager (demo app)">
      <form
        onSubmit={(event) => {
          event.preventDefault()
          if (canAdd) onAdd()
        }}
      >
        <Group align="flex-end" gap="xs" mt="sm" wrap="nowrap">
          <TextInput label="New task" value={title} maxLength={MAX_TITLE} onChange={(event) => onTitle(event.currentTarget.value)} style={{ flex: 1 }} />
          <Button type="submit" color="cyan" c="#000" disabled={!canAdd}>
            Add task
          </Button>
        </Group>
      </form>
      {rejected && (
        <Text fz="sm" c="red.4" mt="xs" role="alert">
          Title is required. Nothing was saved.
        </Text>
      )}
      <Text fz="xs" c="gray.5" mt="sm" tt="uppercase" fw={600}>
        Saved tasks
      </Text>
      {tasks.length ? (
        <List fz="sm" c="gray.2" mt={4} aria-label="Saved tasks">
          {tasks.map((task) => (
            <List.Item key={task.id}>{task.title}</List.Item>
          ))}
        </List>
      ) : (
        <Text fz="sm" c="gray.6">
          None yet
        </Text>
      )}
    </Panel>
  )
}
