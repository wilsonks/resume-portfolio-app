import { extendTheme } from "@chakra-ui/react";

const config = {
  initialColorMode: "dark",
  useSystemColorMode: false
};

const theme = extendTheme({
  config,
  fonts: {
    heading: "'Poppins', sans-serif",
    body: "'Inter', sans-serif"
  },
  styles: {
    global: (props) => ({
      body: {
        bg: props.colorMode === "dark" ? "#081120" : "#f8fafc",
        color: props.colorMode === "dark" ? "white" : "#0f172a",
        scrollBehavior: "smooth"
      }
    })
  }
});

export default theme;