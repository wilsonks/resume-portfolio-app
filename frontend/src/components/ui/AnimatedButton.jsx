import React from "react";
import { Button } from "@chakra-ui/react";

const AnimatedButton = ({ children, ...props }) => {
  return (
    <Button
      bgGradient="linear(to-r, cyan.400, blue.500, purple.500)"
      backgroundSize="200% auto"
      color="white"
      transition="all 0.4s ease"
      _hover={{
        backgroundPosition: "right center",
        transform: "translateY(-2px)",
        boxShadow: "0 12px 30px rgba(59,130,246,0.35)"
      }}
      _active={{ transform: "translateY(0)" }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default AnimatedButton;