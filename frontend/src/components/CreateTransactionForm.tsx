import { Box, Button, Flex, Input, Stack, Text } from "@chakra-ui/react";
import { useState } from "react";
import { GiPayMoney, GiReceiveMoney } from "react-icons/gi";
import type { TransactionCreate } from "../types";
import { brand, transactionColors } from "../utils/theme";

interface Props {
  onSubmit: (data: TransactionCreate) => void;
}

const inputStyles = {
  borderRadius: "lg",
  borderColor: "surface.inputBorder",
  bg: "surface.inputBg",
  _focus: { borderColor: brand.focusBorder, boxShadow: brand.focusRing },
  fontSize: "sm",
} as const;

export default function CreateTransactionForm({ onSubmit }: Props) {
  const [amount, setAmount] = useState("");
  const [occurredOn, setOccurredOn] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [type, setType] = useState<"loan" | "payment">("loan");
  const [notes, setNotes] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!amount || !occurredOn) return;
    onSubmit({
      amount: parseFloat(amount),
      occurred_on: occurredOn,
      type,
      notes: notes || undefined,
    });
    setAmount("");
    setOccurredOn("");
    setType("loan");
    setNotes("");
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
        Add transaction
      </Text>
      <Stack gap={2.5}>
        <Flex gap={2}>
          <Input
            type="number"
            placeholder="Amount"
            min={0.01}
            step={1}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            {...inputStyles}
          />
          <Input
            type="date"
            value={occurredOn}
            onChange={(e) => setOccurredOn(e.target.value)}
            {...inputStyles}
          />
        </Flex>
        <Input
          placeholder="Note (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          {...inputStyles}
        />
        <Flex gap={2}>
          <Button
            type="button"
            flex={1}
            background={
              type === "loan" ? transactionColors.loan.gradient : "transparent"
            }
            color={type === "loan" ? "white" : transactionColors.loan.text}
            borderWidth="1px"
            borderColor={
              type === "loan" ? "transparent" : transactionColors.loan.text
            }
            _hover={{ opacity: 0.85 }}
            onClick={() => setType("loan")}
            aria-label="Loan"
            borderRadius="lg"
            fontSize="sm"
            fontWeight="600"
          >
            <GiPayMoney /> Loan
          </Button>
          <Button
            type="button"
            flex={1}
            background={
              type === "payment"
                ? transactionColors.payment.gradient
                : "transparent"
            }
            color={
              type === "payment" ? "white" : transactionColors.payment.text
            }
            borderWidth="1px"
            borderColor={
              type === "payment"
                ? "transparent"
                : transactionColors.payment.text
            }
            _hover={{ opacity: 0.85 }}
            onClick={() => setType("payment")}
            aria-label="Payment"
            borderRadius="lg"
            fontSize="sm"
            fontWeight="600"
          >
            <GiReceiveMoney /> Payment
          </Button>
          <Button
            type="submit"
            colorPalette={brand.palette}
            width="40%"
            borderRadius="lg"
            fontSize="sm"
            fontWeight="600"
          >
            Add
          </Button>
        </Flex>
      </Stack>
    </Box>
  );
}
