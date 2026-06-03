import { Box, Button, Flex, Input, Text } from "@chakra-ui/react";
import { useState } from "react";
import type { DebtorCreate } from "../types";
import { brand } from "../utils/theme";

interface Props {
  onSubmit: (data: DebtorCreate) => void;
}

export default function CreateDebtorForm({ onSubmit }: Props) {
  const [name, setName] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onSubmit({ name: trimmed });
    setName("");
  }

  return (
    <Box
      as="form"
      onSubmit={handleSubmit}
      mb={6}
      p={4}
      bg="surface.card"
      borderWidth="1px"
      borderColor="surface.border"
      borderRadius="xl"
      boxShadow={brand.cardShadow}
    >
      <Text fontWeight="600" fontSize="sm" color="text.label" mb={3}>
        Add new debtor
      </Text>
      <Flex gap={2}>
        <Input
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          borderRadius="lg"
          borderColor="surface.inputBorder"
          bg="surface.inputBg"
          _focus={{ borderColor: brand.focusBorder, boxShadow: brand.focusRing }}
          fontSize="sm"
        />
        <Button
          type="submit"
          colorPalette={brand.palette}
          borderRadius="lg"
          px={5}
          fontSize="sm"
          fontWeight="600"
          flexShrink={0}
        >
          Add
        </Button>
      </Flex>
    </Box>
  );
}
