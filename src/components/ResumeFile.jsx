import { Box, Container, Button, Center } from '@mantine/core'
import { IconDownload } from '@tabler/icons-react'
import SectionTitle from './SectionTitle'
import { profile } from '../data/portfolioData'

export default function ResumeFile() {
  return (
    <Box id="resume_file" py={100} style={{ background: '#000', borderTop: '1px solid rgba(10,247,235,0.08)' }}>
      <Container size="lg">
        <SectionTitle eyebrow="File" title="My Resume" mb="lg" />

        <Center>
          <Button
            component="a"
            href={profile.resumeFile}
            download="Paul_Jor_Resume.pdf"
            radius="sm"
            size="md"
            rightSection={<IconDownload size={18} />}
            color="cyan"
            variant="filled"
            styles={{
              root: {
                color: '#000',
                fontWeight: 700,
                boxShadow: '0 0 24px rgba(10, 247, 235, 0.45)',
              },
            }}
          >
            Download Resume
          </Button>
        </Center>
      </Container>
    </Box>
  )
}
