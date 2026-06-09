import React from "react";
import { motion } from "framer-motion";
import { Box } from "@chakra-ui/react";

const MotionBox = motion(Box);

const MotionFadeIn = ({ children, delay = 0, y = 30, ...props }) => {
  return (
    <MotionBox
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay }}
      {...props}
    >
      {children}
    </MotionBox>
  );
};

export default MotionFadeIn;