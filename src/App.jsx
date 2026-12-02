import { Box } from '@mantine/core'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Resume from './components/Resume'
import ResumeFile from './components/ResumeFile'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import useScrollReveal from './useScrollReveal'

export default function App() {
  useScrollReveal()
  return (
    <Box style={{ background: '#000', minHeight: '100vh' }}>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <About />
      <Resume />
      <Portfolio />
      <Contact />
      <ResumeFile />
      <Footer />
    </Box>
  )
}
