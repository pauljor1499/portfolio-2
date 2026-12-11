import { Component } from 'react'
import { Button, Stack, Text } from '@mantine/core'

// Shown if the simulator's code fails to download.
export default class ViewBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <Stack align="center" py={120} role="alert">
        <Text c="gray.3">This part of the page could not be loaded.</Text>
        <Button variant="outline" color="cyan.4" onClick={() => window.location.reload()}>
          Try again
        </Button>
      </Stack>
    )
  }
}
