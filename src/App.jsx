import { lazy, Suspense } from 'react'
import { Box, Center, Loader } from '@mantine/core'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Resume from './components/Resume'
import ResumeFile from './components/ResumeFile'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SideBackground from './components/SideBackground'
import ScrollProgress from './components/ScrollProgress'
import ScrollTop from './components/ScrollTop'
import ViewBoundary from './components/ViewBoundary'
import useScrollReveal from './useScrollReveal'
import useHashView from './useHashView'

// Downloaded only when the visitor opens it.
const SimulatorView = lazy(() => import('./components/simulator/SimulatorView'))

export default function App() {
  useScrollReveal()
  const view = useHashView()
  return (
    <Box style={{ background: '#000', minHeight: '100vh' }}>
      <ScrollProgress />
      <Navbar />
      {view === 'simulator' ? (
        <ViewBoundary>
          <Suspense
            fallback={
              <Center h="80vh">
                <Loader color="cyan" />
              </Center>
            }
          >
            <SimulatorView />
          </Suspense>
        </ViewBoundary>
      ) : (
        <>
          <Hero />
          <SideBackground>
            <About />
            <Services />
            <Resume />
            <Portfolio />
            <Contact />
            <ResumeFile />
          </SideBackground>
        </>
      )}
      <Footer />
      <ScrollTop />
    </Box>
  )
}
