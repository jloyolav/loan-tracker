# Spec: Transaction Management

**Status:** implemented  
**Scope:** `DebtorDetailPage` — the section that lets a user create, edit, and delete transactions for a specific debtor.

---

## Purpose

A user tracking loans needs to record new transactions (loans given or payments received), correct mistakes in existing ones, and remove entries that don't belong. All of this happens in the context of a single debtor.

---

## User stories

- As a user, I can add a new loan or payment transaction for a debtor, specifying amount in CLP, date, type, and an optional note.
- As a user, I can edit any field of an existing transaction inline, without leaving the page.
- As a user, I can delete a transaction after confirming that I intend to do so.
- As a user, I can see the updated balance immediately after any create, edit, or delete action.

---

## Acceptance criteria

### Create

- [ ] The form has fields for: amount (number in CLP, no decimals), date, type (loan | payment), and notes (optional)
- [ ] Date defaults to today
- [ ] Type defaults to "loan"
- [ ] Submitting can be done with the "Add" button or by pressing Enter on the keyboard
- [ ] Submitting with an empty amount shows an inline validation error under the amount field
- [ ] Submitting with an empty date does nothing (no API call, no error shown)
- [ ] The "Add" button is disabled while the create API call is in progress
- [ ] On success, the form resets to its default state. The form is ready to add a new transaction.
- [ ] The new transaction appears in the list without a page reload
- [ ] The transactions appear ordered by increasing date (from oldest to newest)
- [ ] If the date of a new transaction changes the sort order, the list reorders accordingly
- [ ] The debtor balance updates to reflect the new transaction

### Edit

- [ ] Each transaction row has an edit button
- [ ] Clicking edit replaces the row's read-only text cells with editable inputs in place
- [ ] The editable inputs are pre-filled with the current values
- [ ] The user can modify amount, date, type, and notes
- [ ] A save button or pressing Enter commits the changes via the API
- [ ] The save button is disabled while the update API call is in progress
- [ ] A cancel button reverts the row to read-only without making any API call
- [ ] On save success, the row returns to read-only showing updated values
- [ ] If the date was changed, the list reorders to maintain chronological order
- [ ] The debtor balance updates to reflect the edited transaction

### Delete

- [ ] Each transaction row has a delete button
- [ ] Clicking delete opens a confirmation dialog before any API call is made
- [ ] The dialog explains the action is irreversible
- [ ] Confirming the dialog calls the API and removes the row from the list
- [ ] Cancelling the dialog only closes it, nothing else
- [ ] The debtor balance updates after deletion

---

## UI behavior

### CreateTransactionForm

- Rendered at the top of the transaction section, above the transaction list
- Layout: amount + date on one row, type toggle and notes on a second row, submit on a third row, small button sticking to the right
- Amount accepts numbers in CLP, without decimals. Must be greater than 0
- Type selection is one toggle switch (Loan / Payment) styled with distinct colors:
  - Loan: a warm red-to-magenta gradient (defined in `theme.ts` as `transactionColors.loan`)
  - Payment: a green gradient (defined in `theme.ts` as `transactionColors.payment`)
  - The selected type shows an icon with the type label: GiPayMoney with "Loan", or GiReceiveMoney with "Payment"
- Submit button reads "Add"
- Inline validation errors appear below the relevant field:
  - Amount empty or zero: "Amount must be greater than 0"
- The form is always visible (not collapsible)

### TransactionRow (read mode)

- Renders as a table row with columns: date | type | notes | amount | actions
- Date shows with spanish format: DD-MM-YYYY
- Type is displayed as a colored badge using a subtle version of the toggle colors:
  - Loan: soft red-pink background with dark red text
  - Payment: soft green background with dark green text
- Amount is displayed with CLP format and sign prefix: loans show `-$1.000`, payments show `+$1.000`
  - Thousands separator is a dot (`.`), no decimal places, `$` prefix
- Actions column shows a pencil icon (edit) and a trash icon (delete)
- Icons are faint by default and highlight on hover

### TransactionRow (edit mode)

- Activated by clicking the pencil icon
- The date, type, notes, and amount cells become inputs in place
- The actions column shows a checkmark icon (save) and an X icon (cancel)
- The row background does not change in edit mode

### Balance (page header)

- The debtor's name and balance appear at the top of `DebtorDetailPage`, always visible
- Balance is fetched from the server via `GET /debtors/{id}`. After any create, edit, or delete, the page re-fetches the debtor to reflect the updated balance. The server is the single source of truth for balance.
- The API computes balance as `sum(payments) - sum(loans)`, so a negative balance means the debtor owes you.
- Display format depends on the value:
  - Negative (debtor owes money): `Owes you $125.000`
  - Positive (debtor overpaid): `You owe $5.000` (use the absolute value)
  - Zero: `No pending debt`
- The balance amount uses the same CLP format as the transaction list (dot separator, no decimals, `$` prefix)
- "Owes you" label is displayed in a warning/red color tone; "You owe" in green; "No pending debt" in neutral

### Empty state

- When a debtor has no transactions, the transaction table is replaced by a short message
- Message: "No transactions yet. Add the first one above."
- No illustration required (keeping it simple for portfolio scope)

### Loading states

- "Add" button shows as disabled while the create API call is in progress
- The save (checkmark) button in edit mode shows as disabled while the update API call is in progress
- The delete button in the confirmation dialog shows as disabled while the delete API call is in progress
- No spinner or skeleton required — disabling the action button is sufficient

### Delete confirmation dialog

- Title: "Delete transaction"
- Body: "Are you sure you want to delete this transaction? This action cannot be undone."
- Two buttons: "Cancel" (outline) and "Delete" (red/solid)
- Rendered as an `alertdialog` for accessibility

---

## API contract

All endpoints are under `/debtors/{debtor_id}/transactions`.

| Action | Method | Endpoint                             | Request body        |
| ------ | ------ | ------------------------------------ | ------------------- |
| Create | POST   | `/debtors/{id}/transactions`         | `TransactionCreate` |
| Edit   | PUT    | `/debtors/{id}/transactions/{tx_id}` | `TransactionUpdate` |
| Delete | DELETE | `/debtors/{id}/transactions/{tx_id}` | —                   |

**TransactionCreate**

```ts
{
  amount: integer       // positive integer (CLP, no decimals), required
  occurred_on: string   // ISO date "YYYY-MM-DD", required
  type: "loan" | "payment"
  notes?: string        // max 500 chars, optional
}
```

**TransactionUpdate** (PUT — full replace)

```ts
{
  amount: integer       // positive integer (CLP, no decimals), required
  occurred_on: string   // required
  type: "loan" | "payment"  // required
  notes?: string        // optional
}
```

The balance shown on the page is computed from the full transaction list returned by `GET /debtors/{id}/transactions`. It is not a separate API field.

---

## Edge cases

- If the API returns an error on create/edit/delete, the UI should not update the list. A toast or visible error message is acceptable but not required by this spec.
- Clicking "Add" while a row is in edit mode should be allowed (they are independent interactions).
- The delete confirmation dialog must close before the row is removed from the list.

---

## Out of scope

- Bulk delete or bulk edit
- Filtering or sorting the transaction list
- Pagination
- Undo after delete
