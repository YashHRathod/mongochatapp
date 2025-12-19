import { ChakraProvider, createSystem, defaultConfig } from "@chakra-ui/react";

const system = createSystem(defaultConfig, {
  theme: {
    config: {
      initialColorMode: "dark", // or "light"
    },
  },
});

export function Provider({ children }) {
  return <ChakraProvider value={system}>{children}</ChakraProvider>;
}
