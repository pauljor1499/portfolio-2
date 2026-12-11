import { useEffect, useState } from 'react'
import { Box, Container, Title, Text, Group, Button, VisuallyHidden } from "@mantine/core";
import { IconDownload, IconArrowDown } from "@tabler/icons-react";
import { profile } from "../data/portfolioData";
import HeroBackground from "./HeroBackground";

const GREETING = "Hi, I'm "

function useTyping(total, { typeSpeed = 90, eraseSpeed = 45, startDelay = 400, holdFull = 2000, holdEmpty = 500 } = {}) {
  const [count, setCount] = useState(0)
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    let delay
    let next
    if (!erasing) {
      if (count >= total) {
        delay = holdFull
        next = () => setErasing(true)
      } else {
        delay = count === 0 ? startDelay : typeSpeed
        next = () => setCount((c) => c + 1)
      }
    } else if (count <= 0) {
      delay = holdEmpty
      next = () => setErasing(false)
    } else {
      delay = eraseSpeed
      next = () => setCount((c) => c - 1)
    }
    const id = setTimeout(next, delay)
    return () => clearTimeout(id)
  }, [count, erasing, total, typeSpeed, eraseSpeed, startDelay, holdFull, holdEmpty])

  return count
}

export default function Hero() {
  const nameLen = profile.name.length
  const typed = useTyping(GREETING.length + nameLen)
  const greetingShown = Math.min(typed, GREETING.length)
  const nameShown = Math.max(typed - GREETING.length, 0)

    return (
        <Box
            id="home"
            pos="relative"
            className="grid-bg"
            style={{
                minHeight: "92vh",
                display: "flex",
                alignItems: "center",
                background:
                    "radial-gradient(circle at 15% 20%, rgba(10, 247, 235, 0.16), transparent 42%), radial-gradient(circle at 85% 5%, rgba(10, 247, 235, 0.08), transparent 45%), #000",
                overflow: "hidden",
            }}
        >
            <HeroBackground />
            <Container size="lg" py={80} style={{ position: "relative", zIndex: 1 }}>
                <Group justify="center" align="center">
                    <Box style={{ maxWidth: 680, textAlign: "center" }}>
                        <Title order={1} fz={{ base: 34, sm: 50 }} lh={1.15} c="gray.0">
                            {/* Full text for screen readers and search engines; the typed copy is decoration. */}
                            <VisuallyHidden>{`${GREETING}${profile.name}`}</VisuallyHidden>
                            <span>
                <span aria-hidden="true">
                  {GREETING.slice(0, greetingShown)}
                  <span className="gradient-text">{profile.name.slice(0, nameShown)}</span>
                  <span className="terminal-cursor">&nbsp;</span>
                </span>
              </span>
            </Title>
                        <Text fz={{ base: "lg", sm: "xl" }} c="gray.3" mt="md" fw={500}>
                            {profile.title}
                        </Text>
                        <Text c="cyan.4" mt="md" fz="sm" className="mono">
                            $ {profile.tagline.replace(/ \| /g, " ")}
                        </Text>

                        <Group mt={40} gap="md" justify="center">
                            <Button
                                component="a"
                                href={profile.resumeFile}
                                download
                                size="md"
                                radius="sm"
                                rightSection={<IconDownload size={18} />}
                                color="cyan"
                                variant="filled"
                                styles={{
                                    root: {
                                        color: "#000",
                                        fontWeight: 700,
                                        boxShadow: "0 0 24px rgba(10, 247, 235, 0.45)",
                                    },
                                }}
                            >
                                Download Resume
                            </Button>
                            <Button
                                component="a"
                                href="#about"
                                size="md"
                                radius="sm"
                                variant="outline"
                                color="cyan.4"
                                rightSection={<IconArrowDown size={18} />}
                            >
                                Learn More
                            </Button>
                        </Group>
                    </Box>
                </Group>
            </Container>
        </Box>
    );
}
