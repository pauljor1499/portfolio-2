# 5. Experience ("My Journey")

## Elements

| Element | Look |
| --- | --- |
| Columns | Two from 1200px, 60px gap |
| Left column | Education, then Certificates, 50px apart |
| Right column | Professional Experience |
| Headings | h3 at 18px, mono, gray.0 |
| Timeline | Cyan, 2px line, 28px bullets with 14px icons, all items active |
| Entry | Title (weight 600), period (14px cyan mono), place (14px italic gray.5), then description or bullet list in 14px gray.4 |

## Checklist

- [ ] Two education entries, one certificate, six jobs
- [ ] Each entry fades in as it appears

## Source (use exactly as written)

### `src/components/Resume.jsx`

````jsx
import { Box, Container, SimpleGrid, Timeline, Text, Title, List, Stack } from '@mantine/core'
import { IconSchool, IconCertificate, IconBriefcase } from '@tabler/icons-react'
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

          <Stack gap="lg">
            <Title order={3} fz="lg" c="gray.0" className="mono">
              Professional Experience
            </Title>
            <Timeline active={experience.length} bulletSize={28} lineWidth={2} color="cyan">
              {experience.map((job) => (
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
                    {job.bullets.map((b, i) => (
                      <List.Item key={i}>{b}</List.Item>
                    ))}
                  </List>
                </Timeline.Item>
              ))}
            </Timeline>
          </Stack>
        </SimpleGrid>
      </Container>
    </Box>
  )
}
````
