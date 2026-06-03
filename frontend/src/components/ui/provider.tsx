"use client"

import { ChakraProvider, createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"
import { BRAND } from "@/utils/theme"
import {
  ColorModeProvider,
  type ColorModeProviderProps,
} from "./color-mode"

// Semantic tokens define both light and dark values in one place.
// Components reference them as plain strings (e.g. bg="surface.card") — no _dark props needed.
// To switch the brand color, change BRAND in theme.ts; gray tokens are always fixed.
const config = defineConfig({
  theme: {
    tokens: {
      fonts: {
        heading: { value: "'Plus Jakarta Sans', sans-serif" },
        body: { value: "'Plus Jakarta Sans', sans-serif" },
      },
    },
    semanticTokens: {
      colors: {
        surface: {
          page:        { value: { base: "{colors.gray.50}",  _dark: "{colors.gray.950}" } },
          card:        { value: { base: "white",             _dark: "{colors.gray.900}" } },
          tableHeader: { value: { base: "{colors.gray.50}",  _dark: "{colors.gray.900}" } },
          border:      { value: { base: "{colors.gray.100}", _dark: "{colors.gray.800}" } },
          inputBorder: { value: { base: "{colors.gray.200}", _dark: "{colors.gray.700}" } },
          inputBg:     { value: { base: "white",             _dark: "{colors.gray.800}" } },
          // Brand-tinted (light) vs. neutral dark — used for interactive element hover backgrounds
          hoverBg:     { value: { base: `{colors.${BRAND}.50}`, _dark: "{colors.gray.800}" } },
        },
        text: {
          heading:      { value: { base: "{colors.gray.900}", _dark: "{colors.gray.50}"  } },
          body:         { value: { base: "{colors.gray.800}", _dark: "{colors.gray.100}" } },
          paragraph:    { value: { base: "{colors.gray.700}", _dark: "{colors.gray.300}" } },
          label:        { value: { base: "{colors.gray.600}", _dark: "{colors.gray.400}" } },
          muted:        { value: { base: "{colors.gray.500}", _dark: "{colors.gray.400}" } },
          subtle:       { value: { base: "{colors.gray.400}", _dark: "{colors.gray.500}" } },
          faint:        { value: { base: "{colors.gray.400}", _dark: "{colors.gray.600}" } },
          icon:         { value: { base: "{colors.gray.300}", _dark: "{colors.gray.600}" } },
          columnHeader: { value: { base: "{colors.gray.500}", _dark: "{colors.gray.500}" } },
        },
        brand: {
          primary:    { value: { base: `{colors.${BRAND}.600}`, _dark: `{colors.${BRAND}.300}` } },
          strong:     { value: { base: `{colors.${BRAND}.700}`, _dark: `{colors.${BRAND}.300}` } },
          subtleBg:   { value: { base: `{colors.${BRAND}.50}`,  _dark: `{colors.${BRAND}.950}` } },
          tintBg:     { value: { base: `{colors.${BRAND}.100}`, _dark: `{colors.${BRAND}.900}` } },
          tintBorder: { value: { base: `{colors.${BRAND}.100}`, _dark: `{colors.${BRAND}.900}` } },
          hoverBorder:{ value: { base: `{colors.${BRAND}.200}`, _dark: `{colors.${BRAND}.800}` } },
        },
      },
    },
  },
  globalCss: {
    "*, *::before, *::after": {
      boxSizing: "border-box",
    },
    body: {
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    },
  },
})

const system = createSystem(defaultConfig, config)

export function Provider(props: ColorModeProviderProps) {
  return (
    <ChakraProvider value={system}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  )
}
