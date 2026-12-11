import { Affix, ActionIcon, Transition } from '@mantine/core'
import { useWindowScroll } from '@mantine/hooks'
import { IconArrowUp } from '@tabler/icons-react'

export default function ScrollTop() {
  const [{ y }, scrollTo] = useWindowScroll()

  return (
    <Affix position={{ bottom: 24, right: 24 }} zIndex={150}>
      <Transition transition="slide-up" mounted={y > 400}>
        {(styles) => (
          <ActionIcon
            size={48}
            radius="xl"
            color="cyan"
            aria-label="Scroll to top"
            onClick={() => scrollTo({ y: 0 })}
            style={{ ...styles, color: '#000', boxShadow: '0 0 24px rgba(10, 247, 235, 0.45)' }}
          >
            <IconArrowUp size={24} />
          </ActionIcon>
        )}
      </Transition>
    </Affix>
  )
}
