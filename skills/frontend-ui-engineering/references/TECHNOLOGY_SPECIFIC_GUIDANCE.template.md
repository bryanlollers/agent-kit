# Frontend UI Engineering: TECHNOLOGY SPECIFIC GUIDANCE

## Technology-Specific Guidance

### Components and Types (React-style example)

```tsx
// Avoid redundant state when the value is purely derived.
const visibleItems = items.filter(item => item.name.includes(query));
```

Use typed API contracts, narrowing and explicit state variants where useful. Avoid `any`, unsafe assertions and suppressed dependency warnings. Use stable list keys and memoization only when justified.

### Component Patterns (React-style example)

```tsx
// Avoid: configuration props that pass content and toggle sections.
<Card title="Acme" subtitle="Customer" showFooter footerAction="edit" icon="building" />

// Prefer: parts that callers combine.
<Card>
  <Card.Header>
    <BuildingIcon />
    <Card.Title>Acme</Card.Title>
  </Card.Header>
  <Card.Body>{summary}</Card.Body>
  <Card.Footer>
    <Button onClick={onEdit}>Edit</Button>
  </Card.Footer>
</Card>
```

Keep shared state between parts inside the parent component. Callers choose which parts appear and in what order, so new uses need no new props.

### File Structure (illustrative)

```text
src/components/
  ContactList/
    ContactList.tsx   # component implementation
    ContactList.test.tsx
    contactsApi.ts
    contactTypes.ts
    ContactForm/
      ContactForm.tsx
      ContactForm.test.tsx
      useContactForm.ts
      contactFormSchema.ts
  contactsApi.ts
  contactTypes.ts
```

A single-file component stays flat beside its test and styles. `ContactForm` has private parts, so it gets a directory. Deleting a component removes everything that belongs to it.

### Layout

Start from the screen's main task. A contact list is a sortable table with search and a link to each record, not a grid of cards; a record view puts its fields and recent activity first. Add summary metrics only when the request names them and the API supplies them.

### Styling

```tsx
// Illustrative: allow a flex child to shrink and truncate.
<div className="flex min-w-0 items-center gap-2">
  <span className="min-w-0 flex-1 truncate">{name}</span>
  <span className="shrink-0">{label}</span>
</div>
```

Use existing component styles; truncation is appropriate only where the full value remains accessible when needed. Keep utility classes statically discoverable. Preserve fieldsets and other meaningful markup.
