import React from "react";
import { Box, Container } from "@chakra-ui/react";

const SectionDivider = () => {
  return (
    <Container maxW="1200px">
      <Box
        height="1px"
        bgGradient="linear(to-r, transparent, cyan.400, purple.400, transparent)"
        opacity={0.35}
      />
    </Container>
  );
};

export default SectionDivider;