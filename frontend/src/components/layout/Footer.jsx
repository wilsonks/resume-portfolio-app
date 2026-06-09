import React from "react";
import { Box, Container, Text } from "@chakra-ui/react";

const Footer = () => {
  return (
    <Box py={8} borderTop="1px solid rgba(255,255,255,0.08)">
      <Container maxW="1200px">
        <Text textAlign="center" color="gray.500">
          © 2026 Wilson K — Premium full-stack portfolio crafted with React, Chakra UI, and Framer Motion.
        </Text>
      </Container>
    </Box>
  );
};

export default Footer;