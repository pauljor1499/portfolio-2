import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@mantine/core/styles.css'
import { MantineProvider, createTheme } from '@mantine/core'
import './index.css'
import App from './App.jsx'

const theme = createTheme({
  primaryColor: 'cyan',
  primaryShade: 5,
  colors: {
    cyan: [
      '#e3fffd',
      '#b0fffa',
      '#7dfff6',
      '#4afdf3',
      '#2afaef',
      '#0af7eb',
      '#00d9ce',
      '#00b0a6',
      '#00877f',
      '#005e58',
    ],
    dark: [
      '#d4d4d8',
      '#a1a1aa',
      '#71717a',
      '#52525b',
      '#3f3f46',
      '#27272a',
      '#18181b',
      '#131316',
      '#0d0d0f',
      '#000000',
    ],
  },
  fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
  fontFamilyMonospace: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  headings: { fontFamily: "'Space Grotesk', sans-serif", fontWeight: '700' },
  defaultRadius: 'md',
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <App />
    </MantineProvider>
  </StrictMode>,
)
