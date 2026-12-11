# 5. Experience ("My Journey")

## Elements

| Element | Look |
| --- | --- |
| Columns | Two from 1200px, 60px gap |
| Left column | Education, then Certificates, 50px apart |
| Right column | Professional Experience |
| Headings | h3 at 18px, mono, gray.0 |
| Timeline | Cyan, 2px line, 28px bullets with 14px icons, all items active |
| See more | Starts with the two newest jobs, three bullets each. A cyan outline button shows all jobs and bullets; **See less** closes them and scrolls back to the list heading |
| Entry | Title (weight 600), period (14px cyan mono), place (14px italic gray.5), then description or bullet list in 14px gray.4 |

## Checklist

- [ ] Two education entries, one certificate, two jobs until **See more**, then six
- [ ] Each entry fades in as it appears

## Source (use exactly as written)

### `src/components/Resume.jsx`

````jsx
import { useRef, useState } from 'react'
import { Box, Button, Container, SimpleGrid, Timeline, Text, Title, List, Stack } from '@mantine/core'
import { IconSchool, IconCertificate, IconBriefcase, IconChevronDown, IconChevronUp } from '@tabler/icons-react'
import SectionTitle from './SectionTitle'
import { education, certificates, experience } from '../data/portfolioData'

function EduTimeline({ icon: Icon, heading, items }) {
  return (
    <Stack gap="lg">
      <Title order={3} fz="lg" c="gray.0" className="mono">
        {heading}
      </Title>
      <Timeline active={items.length} bulletSize={28} lineWidth={2} color="cyan">
        {items.map((item) => (
          <Timeline.Item key={item.title} className="reveal" bullet={<Icon size={14} />} title={<Text c="gray.0" fw={600}>{item.title}</Text>}>
            <Text c="cyan.4" fz="sm" fw={600} mt={2} className="mono">
              {item.period}
            </Text>
            <Text c="gray.5" fz="sm" fs="italic" mt={2}>
              {item.place}
            </Text>
            <Text c="gray.4" fz="sm" mt={6}>
              {item.description}
            </Text>
          </Timeline.Item>
        ))}
      </Timeline>
    </Stack>
  )
}

// What shows before "See more".
const FEW_JOBS = 2
const FEW_BULLETS = 3

function Experience() {
  const [all, setAll] = useState(false)
  const column = useRef(null)
  const jobs = all ? experience : experience.slice(0, FEW_JOBS)

  const toggle = () => {
    // Closing removes a lot of page above the button, so go back to the start of the list.
    if (all) column.current.scrollIntoView({ block: 'start' })
    setAll(!all)
  }

  return (
    <Stack gap="lg" ref={column} style={{ scrollMarginTop: 80 }}>
      <Title order={3} fz="lg" c="gray.0" className="mono">
        Professional Experience
      </Title>
      <Timeline active={jobs.length} bulletSize={28} lineWidth={2} color="cyan">
        {jobs.map((job) => (
          <Timeline.Item
            key={job.title + job.period}
            className="reveal"
            bullet={<IconBriefcase size={14} />}
            title={<Text c="gray.0" fw={600}>{job.title}</Text>}
          >
            <Text c="cyan.4" fz="sm" fw={600} mt={2} className="mono">
              {job.period}
            </Text>
            <Text c="gray.5" fz="sm" fs="italic" mt={2}>
              {job.place}
            </Text>
            <List c="gray.4" fz="sm" mt={8} spacing={4} size="sm">
              {(all ? job.bullets : job.bullets.slice(0, FEW_BULLETS)).map((b, i) => (
                <List.Item key={i}>{b}</List.Item>
              ))}
            </List>
          </Timeline.Item>
        ))}
      </Timeline>
      <Button
        variant="outline"
        color="cyan.4"
        style={{ alignSelf: 'flex-start' }}
        aria-expanded={all}
        rightSection={all ? <IconChevronUp size={16} /> : <IconChevronDown size={16} />}
        onClick={toggle}
      >
        {all ? 'See less' : 'See more'}
      </Button>
    </Stack>
  )
}

export default function Resume() {
  return (
    <Box id="resume" py={100} style={{ background: '#000' }}>
      <Container size="lg">
        <SectionTitle eyebrow="Experience" title="My Journey" />

        <SimpleGrid cols={{ base: 1, lg: 2 }} spacing={60}>
          <Stack gap={50}>
            <EduTimeline icon={IconSchool} heading="Education" items={education} />
            <EduTimeline icon={IconCertificate} heading="Certificates" items={certificates} />
          </Stack>

          <Experience />
        </SimpleGrid>
      </Container>
    </Box>
  )
}
````
