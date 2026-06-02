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
        <Flex gap={2}>
          <Box
            position="relative"
            flexShrink={0}
            w="140px"
            h="10"
            borderRadius="full"
            background={
              type === "loan"
                ? transactionColors.loan.gradient
                : transactionColors.payment.gradient
            }
            cursor="pointer"
            onClick={() => setType(type === "loan" ? "payment" : "loan")}
            style={{ transition: "background 0.3s ease" }}
          >
            <Box
              position="absolute"
              top="4px"
              w="32px"
              h="32px"
              borderRadius="full"
              bg="white"
              boxShadow="0 1px 4px rgba(0,0,0,0.25)"
              left={type === "loan" ? "4px" : "calc(100% - 36px)"}
              zIndex={1}
              style={{ transition: "left 0.3s ease" }}
            />
            <Flex
              position="absolute"
              top="0"
              left={type === "payment" ? "12px" : undefined}
              right={type === "loan" ? "12px" : undefined}
              h="100%"
              align="center"
              gap={1.5}
              color="white"
              fontSize="sm"
              fontWeight="600"
              zIndex={2}
            >
              {type === "loan" ? (
                <>
                  <GiPayMoney /> Loan
                </>
              ) : (
                <>
                  <GiReceiveMoney /> Payment
                </>
              )}
            </Flex>
          </Box>
          <Input
            placeholder="Note (optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            {...inputStyles}
          />
        </Flex>
        <Flex justify="flex-end">
          <Button
            type="submit"
            colorPalette={brand.palette}
            w={{ base: "30%", md: "20%" }}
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
