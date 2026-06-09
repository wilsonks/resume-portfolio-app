import React from "react";
import {
  Box,
  Button,
  Collapse,
  Flex,
  Heading,
  HStack,
  IconButton,
  Link,
  Stack,
  useColorMode,
  useColorModeValue,
  useDisclosure
} from "@chakra-ui/react";
import { HamburgerIcon, CloseIcon, MoonIcon, SunIcon } from "@chakra-ui/icons";
import AnimatedButton from "../ui/AnimatedButton";

const Navbar = ({ resumeUrl }) => {
  const { isOpen, onToggle } = useDisclosure();
  const { colorMode, toggleColorMode } = useColorMode();

  const bg = useColorModeValue("rgba(255,255,255,0.72)", "rgba(8,17,32,0.72)");
  const border = useColorModeValue("rgba(15,23,42,0.08)", "rgba(255,255,255,0.08)");

  const NavLinks = () => (
    <>
      <Link href="#about">About</Link>
      <Link href="#skills">Skills</Link>
      <Link href="#projects">Projects</Link>
      <Link href="#experience">Experience</Link>
      <Link href="#contact">Contact</Link>
    </>
  );

  return (
    <Box
      position="sticky"
      top="0"
      zIndex="1000"
      bg={bg}
      backdropFilter="blur(16px)"
      borderBottom={`1px solid ${border}`}
    >
      <Flex maxW="1200px" mx="auto" px={6} py={4} align="center" justify="space-between">
        <Heading
          size="md"
          bgGradient="linear(to-r, cyan.300, blue.400, purple.400)"
          bgClip="text"
        >
          Wilson.dev
        </Heading>

        <HStack spacing={6} display={{ base: "none", md: "flex" }}>
          <NavLinks />
        </HStack>

        <HStack spacing={2}>
          <IconButton
            aria-label="Toggle color mode"
            icon={colorMode === "dark" ? <SunIcon /> : <MoonIcon />}
            onClick={toggleColorMode}
            variant="ghost"
          />

          <Button
            as="a"
            href={resumeUrl}
            display={{ base: "none", md: "inline-flex" }}
            variant="outline"
          >
            Resume
          </Button>

          <Box display={{ base: "inline-flex", md: "none" }}>
            <IconButton
              aria-label="Toggle navigation"
              icon={isOpen ? <CloseIcon /> : <HamburgerIcon />}
              onClick={onToggle}
              variant="ghost"
            />
          </Box>

          <AnimatedButton
            as="a"
            href="#contact"
            size="sm"
            display={{ base: "none", md: "inline-flex" }}
          >
            Let’s Talk
          </AnimatedButton>
        </HStack>
      </Flex>

      <Collapse in={isOpen} animateOpacity>
        <Box px={6} pb={4} display={{ md: "none" }}>
          <Stack spacing={4}>
            <NavLinks />
            <Button as="a" href={resumeUrl} variant="outline">
              Resume
            </Button>
            <AnimatedButton as="a" href="#contact">
              Let’s Talk
            </AnimatedButton>
          </Stack>
        </Box>
      </Collapse>
    </Box>
  );
};

export default Navbar;