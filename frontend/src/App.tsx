import { Box, Container, Flex, HStack, Heading, Spacer, Text } from "@chakra-ui/react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { ColorModeButton } from "./components/ui/color-mode";
import DebtorDetailPage from "./pages/DebtorDetailPage";
import DebtorListPage from "./pages/DebtorListPage";
import { brand } from "./utils/theme";

function AppBar() {
  return (
    <Flex
      as="header"
      px={6}
      py={3}
      align="center"
      bg="surface.card"
      borderBottom="1px solid"
      borderColor="surface.border"
      boxShadow={brand.appBarShadow}
      position="sticky"
      top={0}
      zIndex={10}
    >
      <Link to="/">
        <HStack gap={2.5}>
          <Box
            w={8}
            h={8}
            borderRadius="lg"
            display="flex"
            alignItems="center"
            justifyContent="center"
            style={{ background: brand.logoGradient }}
            boxShadow={brand.logoShadow}
          >
            <Text color={brand.onGradientText} fontSize="xs" fontWeight="800" letterSpacing="-0.5px">
              LT
            </Text>
          </Box>
          <Heading
            size="sm"
            fontWeight="700"
            letterSpacing="-0.3px"
            color="text.body"
          >
            LoanTracker
          </Heading>
        </HStack>
      </Link>
      <Spacer />
      <HStack gap={2}>
        <Text
          fontSize="xs"
          color="text.faint"
          fontWeight="500"
        >
          Personal Finance
        </Text>
        <ColorModeButton
          color="text.muted"
          _hover={{ color: "brand.primary", bg: "surface.hoverBg" }}
        />
      </HStack>
    </Flex>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Box minH="100vh" bg="surface.page">
        <AppBar />
        <Container maxW={{ base: "2xl", lg: "5xl", xl: "6xl" }} py={8}>
          <Routes>
            <Route path="/" element={<DebtorListPage />} />
            <Route path="/debtors/:id" element={<DebtorDetailPage />} />
          </Routes>
        </Container>
      </Box>
    </BrowserRouter>
  );
}
