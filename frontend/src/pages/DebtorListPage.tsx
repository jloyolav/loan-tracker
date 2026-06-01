import { Box, Flex, HStack, Heading, Spinner, Text } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import CreateDebtorForm from "../components/CreateDebtorForm";
import DebtorList from "../components/DebtorList";
import { createDebtor, getDebtors } from "../services/api";
import type { Debtor, DebtorCreate } from "../types";
import { brand, errorColors } from "@/utils/theme";

export default function DebtorListPage() {
  const [debtors, setDebtors] = useState<Debtor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    getDebtors()
      .then(setDebtors)
      .catch(() => setError("Failed to fetch debtors"))
      .finally(() => setIsLoading(false));
  }, []);

  async function handleCreateDebtor(data: DebtorCreate) {
    try {
      const newDebtor = await createDebtor(data);
      setDebtors((prev) => [...prev, newDebtor]);
      setFormError(null);
    } catch {
      setFormError("Failed to add debtor. Please try again.");
    }
  }

  const totalDebtors = debtors.length;

  return (
    <>
      <Flex align="baseline" justify="space-between" mb={6}>
        <Box>
          <Heading
            size="lg"
            fontWeight="800"
            letterSpacing="-0.5px"
            color="text.heading"
          >
            Debtors
          </Heading>
          <Text
            fontSize="sm"
            color="text.muted"
            mt={0.5}
          >
            Track money you've lent to people
          </Text>
        </Box>
        {!isLoading && (
          <HStack
            gap={1.5}
            px={3}
            py={1.5}
            bg="brand.subtleBg"
            borderRadius="full"
            borderWidth="1px"
            borderColor="brand.tintBorder"
          >
            <Box w={1.5} h={1.5} borderRadius="full" bg={brand.muted} />
            <Text
              fontSize="xs"
              fontWeight="600"
              color="brand.strong"
            >
              {totalDebtors} {totalDebtors === 1 ? "person" : "people"}
            </Text>
          </HStack>
        )}
      </Flex>

      {error && (
        <Text color={errorColors.text} mb={4} fontSize="sm">
          {error}
        </Text>
      )}

      <CreateDebtorForm onSubmit={handleCreateDebtor} />

      {formError && (
        <Text color={errorColors.text} mb={4} fontSize="sm">
          {formError}
        </Text>
      )}

      {isLoading ? (
        <Flex justify="center" py={12}>
          <Spinner color={brand.muted} size="lg" />
        </Flex>
      ) : debtors.length === 0 ? (
        <Box
          py={12}
          textAlign="center"
          color="text.faint"
        >
          <Text fontSize="2xl" mb={2}>
            💸
          </Text>
          <Text fontSize="sm">
            No debtors yet. Add someone above to get started.
          </Text>
        </Box>
      ) : (
        <DebtorList debtors={debtors} />
      )}
    </>
  );
}
