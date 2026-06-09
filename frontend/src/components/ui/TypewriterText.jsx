import React, { useEffect, useState } from "react";
import { Text } from "@chakra-ui/react";

const TypewriterText = ({ words = [], speed = 110, pause = 1500 }) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length] || "";

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1));
        if (text === current) {
          setTimeout(() => setIsDeleting(true), pause);
        }
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => prev + 1);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, speed, pause]);

  return (
    <Text color="cyan.300" fontWeight="bold" minH="32px">
      {text}
      <Text as="span" opacity={0.7}>
        |
      </Text>
    </Text>
  );
};

export default TypewriterText;