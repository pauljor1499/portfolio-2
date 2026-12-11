import { Box } from '@mantine/core'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Resume from './components/Resume'
import ResumeFile from './components/ResumeFile'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SideBackground from './components/SideBackground'
import ScrollProgress from './components/ScrollProgress'
import ScrollTop from './components/ScrollTop'
import useScrollReveal from './useScrollReveal'

export default function App() {
  useScrollReveal()
  return (
    <Box style={{ background: '#000', minHeight: '100vh' }}>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <SideBackground>
        <About />
        <Resume />
        <Portfolio />
        <Contact />
        <ResumeFile />
      </SideBackground>
      <Footer />
      <ScrollTop />
    </Box>
  )
}
