import {
  Badge,
  Box,
  Button,
  Dialog,
  HStack,
  IconButton,
  Input,
  NativeSelect,
  Portal,
  Table,
  Text,
} from "@chakra-ui/react";
import { useState } from "react";
import { LuCheck, LuPencil, LuTrash2, LuX } from "react-icons/lu";
import type { Transaction, TransactionUpdate } from "../types";
import { formatCurrency, formatDate } from "../utils/format";
import { brand, errorColors, transactionColors } from "../utils/theme";

interface Props {
  transaction: Transaction;
  onEdit?: (data: TransactionUpdate) => Promise<void>;
  onDelete?: () => Promise<void>;
}

const inputStyles = {
  borderRadius: "md",
  borderColor: "surface.inputBorder",
  bg: "surface.inputBg",
  _focus: { borderColor: brand.focusBorder, boxShadow: brand.focusRingTight },
  fontSize: "sm",
} as const

export default function TransactionRow({
  transaction,
  onEdit,
  onDelete,
}: Props) {
  const isLoan = transaction.type === "loan";
  const [confirmationDialogOpen, setConfirmationDialogOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editedTransaction, setEditedTransaction] = useState<TransactionUpdate>(
    {
      amount: transaction.amount,
      occurred_on: transaction.occurred_on,
      type: transaction.type,
      notes: transaction.notes,
    },
  );

  function handleEditStart() {
    setEditedTransaction({
      amount: transaction.amount,
      occurred_on: transaction.occurred_on,
      type: transaction.type,
      notes: transaction.notes,
    });
    setEditing(true);
  }

  function handleEditCancel() {
    setEditing(false);
  }

  async function handleEditSave() {
    setIsSaving(true);
    try {
      await onEdit?.(editedTransaction);
      setEditing(false);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteConfirmed() {
    setIsDeleting(true);
    try {
      await onDelete?.();
    } finally {
      setIsDeleting(false);
      setConfirmationDialogOpen(false);
    }
  }

  return (
    <Table.Row
      bg="surface.card"
      _hover={{ bg: "surface.hoverBg" }}
      transition="background 0.12s"
    >
      <Table.Cell py={3}>
        {editing ? (
          <Input
            type="date"
            size="sm"
            value={editedTransaction.occurred_on}
            onChange={(e) =>
              setEditedTransaction((prev) => ({
                ...prev,
                occurred_on: e.target.value,
              }))
            }
            {...inputStyles}
          />
        ) : (
          <Text fontSize="sm" color="text.paragraph">
            {formatDate(transaction.occurred_on)}
          </Text>
        )}
      </Table.Cell>
      <Table.Cell py={3}>
        {editing ? (
          <NativeSelect.Root size="sm">
            <NativeSelect.Field
              value={editedTransaction.type}
              onChange={(e) =>
                setEditedTransaction((prev) => ({
                  ...prev,
                  type: e.target.value as "loan" | "payment",
                }))
              }
              style={{ borderRadius: "6px", fontSize: "14px" }}
            >
              <option value="loan">Loan</option>
              <option value="payment">Payment</option>
            </NativeSelect.Field>
            <NativeSelect.Indicator />
          </NativeSelect.Root>
        ) : (
          <Badge
            colorPalette={
              isLoan
                ? transactionColors.loan.palette
                : transactionColors.payment.palette
            }
            borderRadius="full"
            px={2.5}
            py={0.5}
            fontSize="xs"
            fontWeight="600"
          >
            {isLoan ? "Loan" : "Payment"}
          </Badge>
        )}
      </Table.Cell>
      <Table.Cell py={3}>
        {editing ? (
          <Input
            size="sm"
            placeholder="Notes (optional)"
            value={editedTransaction.notes ?? ""}
            onChange={(e) =>
              setEditedTransaction((prev) => ({
                ...prev,
                notes: e.target.value || undefined,
              }))
            }
            {...inputStyles}
          />
        ) : (
          <Text color="text.subtle" fontSize="sm">
            {transaction.notes ?? "—"}
          </Text>
        )}
      </Table.Cell>
      <Table.Cell textAlign="right" py={3}>
        {editing ? (
          <Input
            type="number"
            size="sm"
            min={0}
            textAlign="right"
            value={editedTransaction.amount}
            onChange={(e) =>
              setEditedTransaction((prev) => ({
                ...prev,
                amount: parseFloat(e.target.value) || 0,
              }))
            }
            {...inputStyles}
          />
        ) : (
          <Text
            color={isLoan ? transactionColors.loan.text : transactionColors.payment.text}
            fontWeight="700"
            fontSize="sm"
          >
            {isLoan ? "-" : "+"}
            {formatCurrency(transaction.amount)}
          </Text>
        )}
      </Table.Cell>
      <Table.Cell py={3}>
        <HStack justify="flex-end" gap={0.5}>
          {editing ? (
            <>
              <IconButton
                aria-label="Save changes"
                variant="ghost"
                size="sm"
                colorPalette="green"
                onClick={handleEditSave}
                disabled={!onEdit || isSaving}
                borderRadius="md"
              >
                <LuCheck />
              </IconButton>
              <IconButton
                aria-label="Cancel editing"
                variant="ghost"
                size="sm"
                onClick={handleEditCancel}
                borderRadius="md"
              >
                <LuX />
              </IconButton>
            </>
          ) : (
            <>
              <IconButton
                aria-label="Edit transaction"
                variant="ghost"
                size="sm"
                color="text.faint"
                _hover={{ color: "brand.primary", bg: "brand.subtleBg" }}
                onClick={handleEditStart}
                disabled={!onEdit}
                borderRadius="md"
              >
                <LuPencil />
              </IconButton>
              <IconButton
                aria-label="Delete transaction"
                variant="ghost"
                size="sm"
                color="text.faint"
                _hover={{ color: errorColors.text, bg: errorColors.subtleBg }}
                onClick={() => setConfirmationDialogOpen(true)}
                disabled={!onDelete}
                borderRadius="md"
              >
                <LuTrash2 />
              </IconButton>
            </>
          )}
        </HStack>

        <Dialog.Root
          role="alertdialog"
          open={confirmationDialogOpen}
          onOpenChange={(e) => setConfirmationDialogOpen(e.open)}
        >
          <Portal>
            <Dialog.Backdrop />
            <Dialog.Positioner>
              <Dialog.Content borderRadius="2xl">
                <Dialog.Header>
                  <Dialog.Title fontWeight="700">Delete transaction</Dialog.Title>
                </Dialog.Header>
                <Dialog.Body>
                  <Text fontSize="sm" color="text.label">
                    Are you sure you want to delete this transaction? This
                    action cannot be undone.
                  </Text>
                </Dialog.Body>
                <Dialog.Footer>
                  <Box display="flex" gap={2} justifyContent="flex-end">
                    <Button
                      variant="outline"
                      size="sm"
                      borderRadius="lg"
                      onClick={() => setConfirmationDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      colorPalette="red"
                      size="sm"
                      borderRadius="lg"
                      onClick={handleDeleteConfirmed}
                      disabled={isDeleting}
                    >
                      Delete
                    </Button>
                  </Box>
                </Dialog.Footer>
              </Dialog.Content>
            </Dialog.Positioner>
          </Portal>
        </Dialog.Root>
      </Table.Cell>
    </Table.Row>
  );
}
