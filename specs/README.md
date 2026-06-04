# Spec-Driven Development

This folder contains feature specifications used to guide implementation with Claude Code.

## What is a spec?

A spec is a markdown file that describes **what a feature should do**, not how to implement it. It is the source of truth for a feature: Claude reads it to implement, and we verify the result against it.

A spec is **not** a design doc or a how-to guide. It's a contract: "when this is done, these things will be true."

## Folder structure

```
specs/
├── README.md                        # this file
├── transaction-management.md        # create / edit / delete transactions
└── <feature-name>.md                # one file per feature workflow
```

### Naming convention

- One file per **feature workflow** (not per operation or component)
- Kebab-case: `csv-import.md`, `debtor-management.md`
- A workflow = a coherent unit a user can verify in the browser and ship in one PR

## How to use a spec with Claude Code

### Starting a new feature

1. Write the spec first (or ask Claude to draft it)
2. Review it before any code is written
3. Run: `implement the feature described in specs/<feature>.md`

### Updating an existing feature

1. Edit the spec to describe the new desired behavior
2. Run: `update the implementation to match specs/<feature>.md`

### Verifying an implementation

1. Run: `verify that the current implementation matches specs/<feature>.md`

Claude will tell you which criteria pass and which don't.

## Spec format

Each spec has these sections:

- **Purpose** — the user problem being solved
- **User stories** — what the user can do (present tense)
- **Acceptance criteria** — specific, testable conditions (checklist)
- **UI behavior** — layout, states, interactions
- **API contract** — which endpoints are used and how
- **Edge cases** — what happens when things go wrong
- **Out of scope** — what this spec explicitly does NOT cover

## Current specs

| Spec | Status | Description |
|------|--------|-------------|
| [transaction-management.md](./transaction-management.md) | implemented | Create, edit, and delete transactions for a debtor |
