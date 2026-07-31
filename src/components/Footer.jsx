import { Box, Container, Text } from "@mantine/core";
import { profile } from "../data/portfolioData";

export default function Footer() {
    return (
        <Box component="footer" py="lg" style={{ background: "#000", borderTop: "1px solid rgba(10,247,235,0.15)" }}>
            <Container size="lg">
                <Text ta="center" fz="xs" c="gray.6" className="mono">
                    © {new Date().getFullYear()} {profile.name}
                </Text>
            </Container>
        </Box>
    );
}
