# 6. Projects ("My Projects")

## Elements

| Element | Look |
| --- | --- |
| Filters | All, Web Dev, UI/UX, Mobile Dev, Wordpress, DevOps, QA Automation. Centred chips in mono, 10px apart, 50px below; selected is solid cyan |
| Grid | 1 / 2 (768px) / 3 (1200px) columns, 20px gap |
| Card | dark.8, dark.4 border, 16px padding, image flush to the top edges |
| Image | 220px tall, cover, 20% grayscale; hover zooms to 108% in full color (350ms) |
| Click | Opens a dialog: cover image, **What it is**, numbered **How I built it** (concepts: a note and **How I would build it**), then tool badges |
| Text | Title (weight 600), then tag in 14px cyan mono |
| Concept badge | Small cyan outline badge under the title of projects not built yet; those are left out of the tech dialogs |

## Checklist

- [ ] Twenty-six cards under All, thirteen of them badged Concept; every filter shows at least three; each filter narrows the list
- [ ] Newly filtered cards still fade in
- [ ] Every card opens its dialog

## Source (use exactly as written)

### `src/components/Portfolio.jsx`

````jsx
import { useState, useMemo } from 'react'
import { Box, Container, Chip, Group, SimpleGrid, Card, Text, Badge } from '@mantine/core'
import SectionTitle from './SectionTitle'
import ProjectDialog from './ProjectDialog'
import { filters, projects } from '../data/portfolioData'

export default function Portfolio() {
  const [active, setActive] = useState('all')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(
    () => (active === 'all' ? projects : projects.filter((p) => p.category === active)),
    [active],
  )

  return (
    <Box id="portfolio" py={100} style={{ background: '#000' }}>
      <Container size="lg">
        <SectionTitle eyebrow="Projects" title="My Projects" />

        <Group justify="center" mb={50}>
          <Chip.Group value={active} onChange={setActive}>
            <Group gap="xs" justify="center" className="mono">
              {filters.map((f) => (
                <Chip key={f.value} value={f.value} variant="filled" color="cyan" radius="sm">
                  {f.label}
                </Chip>
              ))}
            </Group>
          </Chip.Group>
        </Group>

        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing="lg">
          {filtered.map((project, i) => (
            <Card key={project.title + i} component="button" type="button" onClick={() => setSelected(project)} aria-haspopup="dialog" padding="md" radius="md" withBorder bg="dark.8" className="hover-card reveal project-card" style={{ borderColor: 'var(--mantine-color-dark-4)', '--d': `${(i % 3) * 90}ms` }}>
              <Card.Section>
                <div className="portfolio-img-wrap">
                  <img src={project.img} alt={project.title} loading="lazy" />
                </div>
              </Card.Section>
              <Text fw={600} c="gray.0" mt="md">
                {project.title}
              </Text>
              {project.concept && (
                <Badge variant="outline" color="cyan.4" size="sm" mt={4}>
                  Concept
                </Badge>
              )}
              <Text fz="sm" c="cyan.4" mt={2} className="mono">
                {project.tag}
              </Text>
            </Card>
          ))}
        </SimpleGrid>
        <ProjectDialog project={selected} onClose={() => setSelected(null)} />
      </Container>
    </Box>
  )
}
````

### `src/components/ProjectDialog.jsx`

````jsx
import { Stack, Text, Group, Badge, List, Image } from '@mantine/core'
import { NeonModal, Heading } from './dialog'
import { projectDetails } from '../data/projectDetails'

export default function ProjectDialog({ project, onClose }) {
  const details = project && projectDetails[project.title]

  return (
    <NeonModal
      opened={Boolean(project)}
      onClose={onClose}
      title={
        <Text fw={700} fz="lg" c="gray.0">
          {project?.title}
        </Text>
      }
    >
      {project && (
        <Stack gap="md">
          <Image src={project.img} alt="" h={220} fit="cover" radius="md" />

          {project.concept && (
            <Text fz="sm" c="gray.5" fs="italic">
              Concept: an idea I have not built yet.
            </Text>
          )}

          {details ? (
            <>
              <Heading>What it is</Heading>
              <Text fz="sm" c="gray.3">
                {details.about}
              </Text>
              <Heading>{project.concept ? 'How I would build it' : 'How I built it'}</Heading>
              <List type="ordered" fz="sm" c="gray.3" spacing={6}>
                {details.steps.map((step) => (
                  <List.Item key={step}>{step}</List.Item>
                ))}
              </List>
            </>
          ) : (
            <Text fz="sm" c="gray.4">
              Details coming soon.
            </Text>
          )}

          <Heading>{project.concept ? 'Planned tools' : 'Tools used'}</Heading>
          <Group gap="xs">
            {project.tag.split(' + ').map((tool) => (
              <Badge key={tool} variant="light" color="cyan" tt="none">
                {tool}
              </Badge>
            ))}
          </Group>
        </Stack>
      )}
    </NeonModal>
  )
}
````

### `src/data/projectDetails.js`

````js
// Plain-language text for the project dialog, keyed by project title.
// about: what the project is for. steps: how it was built (or would be, for concepts).
export const projectDetails = {
  CloudSpry: {
    about: 'A platform that helps companies keep track of their cloud accounts and what they spend on them.',
    steps: [
      'Built the screens people use to manage accounts, billing and their connected AWS accounts.',
      'Connected those screens to the server so the information shown stays current.',
      'Added secure sign-in, including a second verification step and account recovery.',
      'Connected outside services for monitoring, notifications and payments.',
    ],
  },
  EruditionTX: {
    about: 'An education platform used by administrators, staff, teachers and students.',
    steps: [
      'Built screens for each type of user, reusing the same building blocks so they feel consistent.',
      'Wrote the server side that saves information and applies the rules of the platform.',
      'Tested the screens automatically and checked the data exchange before releases.',
      'Found and fixed problems reported during testing.',
    ],
  },
  MathMatters: {
    about: 'A website that helps students learn and practice math.',
    steps: [
      'Built the pages students see, designed to work on different screen sizes.',
      'Created the server side that handles requests from those pages.',
      'Set up a database to keep the information organized and safe.',
    ],
  },
  'Homeschool Application': {
    about: 'An app that helps parents guide their children through learning at home.',
    steps: [
      'Created separate experiences for parents and children.',
      'Added learning activities, practice assignments and notifications.',
      'Added progress tracking so parents can see how a child is doing.',
      'Set up a database to keep records and how they relate to each other.',
    ],
  },
  'Cloud Infrastructure & Deployment Automation': {
    about: 'The setup that gets new versions of web applications online reliably.',
    steps: [
      'Packaged each application so it runs the same way on every computer.',
      'Automated building, testing and publishing, so releases need less manual work.',
      'Looked after the servers the applications run on and fixed release problems.',
    ],
  },
  'UI & API Test Automation': {
    about: 'Automatic checks that confirm an application still works after changes.',
    steps: [
      'Wrote scripts that click through the application the way a person would.',
      'Checked that the server returns the right information.',
      'Reported the problems found so they could be fixed before users saw them.',
    ],
  },
  'Nikke Ecommerce Site': {
    about: 'An online store for browsing and buying sports products.',
    steps: [
      'Built the store pages from reusable pieces.',
      'Kept track of the shopping choices as visitors move between pages.',
      'Styled the site to match a sports brand look.',
    ],
  },
  'Employee Management System': {
    about: 'A tool for keeping employee records in one place.',
    steps: [
      'Built screens for viewing and updating employee information.',
      'Organized the app into reusable parts so it is easier to maintain.',
      'Styled it to be clear and consistent.',
    ],
  },
  'Ecommerce Site': {
    about: 'An online store that the owner can manage without writing code.',
    steps: [
      'Set up the website and its design in Wordpress.',
      'Added the store features: product listings, cart and checkout.',
      'Arranged the pages so products are easy to find.',
    ],
  },
  'Fitness Site': {
    about: 'A website for a fitness business, with an online store.',
    steps: [
      'Set up the website and its design in Wordpress.',
      'Added pages that present the services and products.',
      'Added the store features for buying online.',
    ],
  },
  'Dark Coffee': {
    about: 'A dark-themed visual design for a coffee brand.',
    steps: [
      'Planned what a visitor needs to see and do.',
      'Designed the screens, colors and text styles in Figma.',
      'Linked the screens into a clickable preview.',
    ],
  },
  'Android Ecommerce AR App': {
    about: 'A shopping app that lets customers preview products in their own space through the phone camera.',
    steps: [
      'Built the Android app screens for browsing products.',
      'Added augmented reality, which places a product over the live camera view.',
      'Tested the app on a phone.',
    ],
  },
  Phonebook: {
    about: 'A mobile app for saving and finding contacts.',
    steps: [
      'Designed simple screens for listing and editing contacts.',
      'Built the app once so it can run on different kinds of phones.',
      'Tested adding, changing and removing contacts.',
    ],
  },
  'Task Management Board': {
    about: 'A board where a team can see who is doing what.',
    steps: ['Make columns for To do, Doing and Done.', 'Let people drag tasks between columns.', 'Save every change so the whole team sees it.'],
  },
  'Inventory & Sales Dashboard': {
    about: 'One screen showing what is in stock and what is selling.',
    steps: ['Record products, stock levels and sales.', 'Turn those records into simple charts.', 'Warn the owner when an item is running low.'],
  },
  'Appointment Booking System': {
    about: 'A way for customers to book a time online instead of calling.',
    steps: ['Show a calendar with the free time slots.', 'Stop two people from booking the same slot.', 'Send a confirmation for each booking.'],
  },
  'Expense Tracker App': {
    about: 'A phone app that shows where your money goes.',
    steps: ['Let users add an expense in a few taps.', 'Group expenses by category.', 'Show monthly totals at a glance.'],
  },
  'Real-Time Chat App': {
    about: 'A messaging app where replies appear instantly.',
    steps: ['Let people sign in and pick who to talk to.', 'Deliver messages as soon as they are sent.', 'Keep the history so nothing is lost.'],
  },
  'Online Quiz Platform': {
    about: 'A site for creating quizzes and seeing the scores.',
    steps: ['Let teachers write questions and answers.', 'Show students one question at a time.', 'Score the quiz automatically.'],
  },
  'Food Delivery App Design': {
    about: 'A design for ordering meals from a phone.',
    steps: ['Map the steps from choosing a dish to paying.', 'Design each screen with large, clear food pictures.', 'Link the screens into a clickable preview and try it with users.'],
  },
  'Restaurant Website': {
    about: 'A restaurant site with its menu and online orders.',
    steps: ['Set up the website and its look in Wordpress.', 'Add the menu with photos and prices.', 'Add online ordering and payment.'],
  },
  'Mobile Banking App Design': {
    about: 'A design for checking balances and sending money.',
    steps: ['List the tasks people do most often.', 'Design screens that put those tasks first.', 'Test a clickable preview for clarity and trust.'],
  },
  'Containerized Microservices Setup': {
    about: 'A way to split a large application into small parts that can be updated separately.',
    steps: ['Divide the application into small services.', 'Package each service so it runs the same everywhere.', 'Publish each one automatically when it changes.'],
  },
  'Server Monitoring Dashboard': {
    about: 'A screen that shows whether servers are healthy.',
    steps: ['Collect readings such as speed and memory use.', 'Show them as simple graphs.', 'Send an alert when something goes wrong.'],
  },
  'E-commerce Checkout Test Suite': {
    about: 'Automatic checks that customers can always complete a purchase.',
    steps: ['List the ways a customer can check out.', 'Write scripts that go through each one.', 'Run them before every release.'],
  },
  'API Regression Test Suite': {
    about: 'Automatic checks that the server still answers correctly after changes.',
    steps: ['Collect the requests the application depends on.', 'Define the expected answer for each.', 'Run them automatically and report failures.'],
  },
}
````
