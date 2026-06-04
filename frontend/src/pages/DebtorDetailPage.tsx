import {
  Box,
  Button,
  Circle,
  Flex,
  HStack,
  Heading,
  Spacer,
  Spinner,
  Text,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { LuArrowLeft, LuUpload } from "react-icons/lu";
import CreateTransactionForm from "../components/CreateTransactionForm";
import CsvImportDialog from "../components/CsvImportDialog";
import TransactionList from "../components/TransactionList";
import {
  createTransaction,
  deleteTransaction,
  getDebtor,
  getTransactions,
  updateTransaction,
} from "../services/api";
import type {
  Debtor,
  Transaction,
  TransactionCreate,
  TransactionUpdate,
} from "../types";
import { formatCurrency } from "../utils/format";
import { brand, errorColors } from "@/utils/theme";

export default function DebtorDetailPage() {
  const { id } = useParams();
  const debtorId = Number(id);

  const [debtor, setDebtor] = useState<Debtor | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [csvImportOpen, setCsvImportOpen] = useState(false);

  useEffect(() => {
    Promise.all([getDebtor(debtorId), getTransactions(debtorId)])
      .then(([debtorData, transactionsData]) => {
        setDebtor(debtorData);
        setTransactions(transactionsData);
      })
      .catch((error) => setError(error.message))
      .finally(() => setIsLoading(false));
  }, [debtorId]);

  async function handleCreateTransaction(data: TransactionCreate) {
    try {
      const newTransaction = await createTransaction(debtorId, data);
      setTransactions((prev) => {
        if (prev.length === 0) return [newTransaction];
        if (newTransaction.occurred_on < prev[0].occurred_on)
          return [newTransaction, ...prev];
        if (newTransaction.occurred_on >= prev[prev.length - 1].occurred_on)
          return [...prev, newTransaction];
        const idx = prev.findIndex(
          (t) => t.occurred_on > newTransaction.occurred_on,
        );
        return [...prev.slice(0, idx), newTransaction, ...prev.slice(idx)];
      });
      const updatedDebtor = await getDebtor(debtorId);
      setDebtor(updatedDebtor);
      setFormError(null);
    } catch (error) {
      setFormError("Failed to add transaction. Please try again.");
      throw error;
    }
  }

  async function handleDeleteTransaction(transaction: Transaction) {
    try {
      await deleteTransaction(debtorId, transaction.id);
      setTransactions((prev) => prev.filter((t) => t.id !== transaction.id));
      const updatedDebtor = await getDebtor(debtorId);
      setDebtor(updatedDebtor);
    } catch {
      setFormError("Failed to delete transaction. Please try again.");
    }
  }

  async function handleCsvImport(rows: TransactionCreate[]) {
    let successCount = 0;
    let failureCount = 0;

    for (const row of rows) {
      try {
        await createTransaction(debtorId, row);
        successCount++;
      } catch {
        failureCount++;
      }
    }

    const [debtorData, transactionsData] = await Promise.all([
      getDebtor(debtorId),
      getTransactions(debtorId),
    ]);
    setDebtor(debtorData);
    setTransactions(transactionsData);

    if (failureCount > 0) {
      throw new Error(
        `Imported ${successCount} of ${rows.length}. ${failureCount} failed.`,
      );
    }

    setFormError(null);
  }

  async function handleUpdateTransaction(
    transaction: Transaction,
    data: TransactionUpdate,
  ) {
    try {
      const updatedTransaction = await updateTransaction(
        debtorId,
        transaction.id,
        data,
      );

      setTransactions((prev) => {
        const replaced = prev.map((t) =>
          t.id === transaction.id ? updatedTransaction : t,
        );
        return replaced.sort((a, b) =>
          a.occurred_on.localeCompare(b.occurred_on),
        );
      });

      const updatedDebtor = await getDebtor(debtorId);
      setDebtor(updatedDebtor);

      setFormError(null);
    } catch (error) {
      setFormError("Failed to update transaction. Please try again.");
      throw error;
    }
  }

  const initials = debtor?.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("") ?? "";

  return (
    <>
      <Link to="/">
        <HStack
          gap={1.5}
          mb={6}
          color="text.muted"
          _hover={{ color: "brand.primary" }}
          transition="color 0.15s"
          display="inline-flex"
        >
          <LuArrowLeft size={14} />
          <Text fontSize="sm" fontWeight="500">Back to debtors</Text>
        </HStack>
      </Link>

      {isLoading ? (
        <Flex justify="center" py={12}>
          <Spinner color={brand.muted} size="lg" />
        </Flex>
      ) : error || !debtor ? (
        <Text color={errorColors.text}>{error ?? "Debtor not found"}</Text>
      ) : (
        <>
          {/** Debtor header with balance card */}
          <Box
            p={6}
            borderRadius="2xl"
            mb={6}
            style={{ background: brand.headerGradient }}
            boxShadow={brand.headerShadow}
            position="relative"
            overflow="hidden"
          >
            <Box
              position="absolute"
              top="-30px"
              right="-30px"
              w="120px"
              h="120px"
              borderRadius="full"
              opacity={0.08}
              bg="white"
            />
            <Box
              position="absolute"
              bottom="-20px"
              right="60px"
              w="80px"
              h="80px"
              borderRadius="full"
              opacity={0.06}
              bg="white"
            />

            <Flex align="center" gap={4} position="relative">
              <Circle
                size={14}
                bg={brand.onGradientAvatarBg}
                flexShrink={0}
                borderWidth="2px"
                borderColor={brand.onGradientAvatarBorder}
              >
                <Text color="white" fontSize="lg" fontWeight="800">
                  {initials || "?"}
                </Text>
              </Circle>
              <Box>
                <Text color={brand.onGradientSubtleText} fontSize="xs" fontWeight="500" mb={0.5}>
                  Debtor
                </Text>
                <Heading
                  color="white"
                  fontWeight="800"
                  letterSpacing="-0.5px"
                  size="lg"
                >
                  {debtor.name}
                </Heading>
              </Box>
              <Spacer />
              <Box textAlign="right">
                {debtor.balance === 0 ? (
                  <Text
                    color={brand.onGradientBalanceNeutral}
                    fontSize="sm"
                    fontWeight="600"
                  >
                    No pending debt
                  </Text>
                ) : (
                  <>
                    <Text
                      color={debtor.balance < 0 ? brand.onGradientBalanceOwes : brand.onGradientBalanceYouOwe}
                      fontSize="xs"
                      fontWeight="500"
                      mb={0.5}
                    >
                      {debtor.balance < 0 ? "Owes you" : "You owe"}
                    </Text>
                    <Text
                      color={debtor.balance < 0 ? brand.onGradientBalanceOwes : brand.onGradientBalanceYouOwe}
                      fontSize="2xl"
                      fontWeight="800"
                      letterSpacing="-0.5px"
                    >
                      {formatCurrency(Math.abs(debtor.balance))}
                    </Text>
                  </>
                )}
              </Box>
            </Flex>
          </Box>

          {/** Transactions section */}
          <Flex align="center" mb={4}>
            <Box>
              <Text fontWeight="700" color="text.body">
                Transactions
              </Text>
              <Text fontSize="xs" color="text.subtle">
                {transactions.length} record{transactions.length !== 1 ? "s" : ""}
              </Text>
            </Box>
            <Spacer />
            <Button
              variant="outline"
              size="sm"
              borderRadius="lg"
              borderColor="surface.inputBorder"
              color="text.label"
              _hover={{ borderColor: "brand.primary", color: "brand.primary", bg: "brand.subtleBg" }}
              fontSize="xs"
              fontWeight="600"
              gap={1.5}
              onClick={() => setCsvImportOpen(true)}
            >
              <LuUpload size={12} />
              Import CSV
            </Button>
          </Flex>

          <CreateTransactionForm onSubmit={handleCreateTransaction} />

          <CsvImportDialog
            open={csvImportOpen}
            onOpenChange={setCsvImportOpen}
            existingTransactions={transactions}
            onImport={handleCsvImport}
          />

          {formError && (
            <Text color={errorColors.text} mb={4} fontSize="sm">
              {formError}
            </Text>
          )}

          {transactions.length > 0 ? (
            <TransactionList
              transactions={transactions}
              onEdit={handleUpdateTransaction}
              onDelete={handleDeleteTransaction}
            />
          ) : (
            <Box
              py={10}
              textAlign="center"
              color="text.faint"
            >
              <Text fontSize="xl" mb={2}>📋</Text>
              <Text fontSize="sm">No transactions yet. Add the first one above.</Text>
            </Box>
          )}
        </>
      )}
    </>
  );
}
