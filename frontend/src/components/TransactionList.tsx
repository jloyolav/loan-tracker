import { Box, Table } from "@chakra-ui/react";
import type { Transaction, TransactionUpdate } from "../types";
import { brand } from "../utils/theme";
import TransactionRow from "./TransactionRow";

interface Props {
  transactions: Transaction[];
  onEdit?: (transaction: Transaction, data: TransactionUpdate) => Promise<void>;
  onDelete?: (transaction: Transaction) => Promise<void>;
}

export default function TransactionList({ transactions, onEdit, onDelete }: Props) {
  return (
    <Box
      borderWidth="1px"
      borderRadius="xl"
      borderColor="surface.border"
      overflow="hidden"
      boxShadow={brand.cardShadow}
    >
      <Table.Root variant="outline" size="sm">
        <Table.Header>
          <Table.Row bg="surface.tableHeader">
            <Table.ColumnHeader
              fontSize="xs"
              fontWeight="700"
              color="text.columnHeader"
              letterSpacing="0.05em"
              textTransform="uppercase"
              py={3}
            >
              Date
            </Table.ColumnHeader>
            <Table.ColumnHeader
              fontSize="xs"
              fontWeight="700"
              color="text.columnHeader"
              letterSpacing="0.05em"
              textTransform="uppercase"
              py={3}
            >
              Type
            </Table.ColumnHeader>
            <Table.ColumnHeader
              fontSize="xs"
              fontWeight="700"
              color="text.columnHeader"
              letterSpacing="0.05em"
              textTransform="uppercase"
              py={3}
            >
              Notes
            </Table.ColumnHeader>
            <Table.ColumnHeader
              textAlign="right"
              fontSize="xs"
              fontWeight="700"
              color="text.columnHeader"
              letterSpacing="0.05em"
              textTransform="uppercase"
              py={3}
            >
              Amount
            </Table.ColumnHeader>
            <Table.ColumnHeader py={3} />
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {transactions.map((transaction) => (
            <TransactionRow
              key={transaction.id}
              transaction={transaction}
              onEdit={onEdit ? (data) => onEdit(transaction, data) : undefined}
              onDelete={onDelete ? () => onDelete(transaction) : undefined}
            />
          ))}
        </Table.Body>
      </Table.Root>
    </Box>
  );
}
