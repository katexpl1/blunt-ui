# blunt-ui

A set of accessible, fully-typed React components I built for myself and use across projects. Everything is driven by design tokens, so it looks neutral out of the box and you can match it to any brand by changing one theme object.

Built with React, TypeScript, and styled-components.

**Live demo:** https://blunt-ui.vercel.app/

**Storybook:** https://blunt-ui-storybook.vercel.app

**npm:** https://www.npmjs.com/package/blunt-ui

## Install

```bash
npm install blunt-ui
```

Wrap your app with `ThemeProvider` and `GlobalStyles` once:

```tsx
import { ThemeProvider, GlobalStyles } from "blunt-ui";

<ThemeProvider>
  <GlobalStyles />
  <App />
</ThemeProvider>;
```

If you use `useToast` or `useConfirm`, add their providers here too — more on those below.

Every component takes `className` and `style`, so you can position or tweak it from the outside. The components use styled-components (which runs in the browser), so the package is marked `"use client"` — it works in Next.js App Router without extra setup.

## Running locally

```bash
npm install
npm run storybook  # component explorer, port 6006
npm run dev        # landing page
npm test
npm run build
```

---

## Components

### Badge

Small inline label for statuses, tags, or counts.

Variants: `primary`, `success`, `error`, `warning`, `info`. Sizes: `sm` (default), `md`.

```tsx
<Badge variant="success">Active</Badge>
<Badge variant="error" size="sm">Failed</Badge>
```

### Button

Four variants: `primary` (filled), `secondary` (gray fill), `outline` (border only), `danger` (for destructive actions). Sizes: `sm`, `md`, `lg`.

```tsx
<Button variant="primary" onClick={handleSave}>Save</Button>
<Button variant="danger" isLoading={submitting}>Delete</Button>
```

`isLoading` disables the button and shows a small spinner next to the label (the label stays, so the width doesn't jump). The `as` prop swaps the underlying element — handy when you want a router `<Link>` that looks like a button.

### Input

Text input with a label, optional helper text, error state, left/right icon slots, and a clearable option.

```tsx
<Input label="Email" type="email" error="Enter a valid email" />
<Input label="Search" clearable leftElement={<SearchIcon />} onClear={() => setValue("")} />
```

`error` takes a string (shows a message below and turns the border red) or `true` (just the red border). Every form input in the library works this way.

### Textarea

Multi-line input. Same props as Input — `label`, `helperText`, `error`, `fullWidth`. Variants: `default`, `outlined`. Sizes: `sm`, `md`, `lg`.

```tsx
<Textarea label="Notes" helperText="Max 500 chars" />
<Textarea label="Bio" variant="outlined" error="Required" rows={4} />
```

### Checkbox

```tsx
<Checkbox
  label="Accept terms and conditions"
  checked={checked}
  onChange={(e) => setChecked(e.target.checked)}
/>
<Checkbox label="Required field" error="You must accept the terms" />
```

Sizes: `sm`, `md`. Set `indeterminate` for the "partly selected" dash — the usual case for a "select all" box when only some rows are checked.

```tsx
<Checkbox label="Select all" indeterminate onChange={toggleAll} />
```

### Radio

A single radio. For a set of options, wrap them in `RadioGroup` (below) — that's the easy path. On its own, give several radios the same `name` and manage `checked` yourself.

```tsx
<Radio
  name="plan"
  value="free"
  label="Free"
  checked={value === "free"}
  onChange={onChange}
/>
```

### RadioGroup

Manages a set of radios for you: one selected value, a shared `name`, and arrow-key navigation (the browser handles that once the radios share a name). Works controlled (`value` + `onChange`) or uncontrolled (`defaultValue`).

```tsx
<RadioGroup label="Choose a plan" value={plan} onChange={setPlan}>
  <Radio value="free" label="Free" />
  <Radio value="pro" label="Pro" />
  <Radio value="team" label="Team" />
</RadioGroup>
```

`onChange` gives you the selected value as a string. Set `orientation="horizontal"` to lay the options out in a row, or `disabled` to disable the whole group.

### Switch

A toggle. Same API as Checkbox — `checked` + `onChange`. Sizes: `sm`, `md`.

```tsx
<Switch
  label="Enable notifications"
  checked={enabled}
  onChange={(e) => setEnabled(e.target.checked)}
/>
```

### Select

Custom dropdown with full keyboard support (arrow keys, Enter, Escape, Home/End) and an optional search box. `onChange` fires an event with `name` and `value` on `target`, so it drops into `useForm.handleChange` without changes. Also takes `label` and `helperText` like the other inputs.

```tsx
<Select
  label="Role"
  options={[{ value: "frontend", label: "Frontend dev" }]}
  placeholder="Pick one"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  clearable
  onClear={() => setValue("")}
/>
```

### Editable

Click-to-edit inline text. Shows as plain text, turns into an input when clicked. Enter confirms, Escape cancels, clicking away also confirms.

```tsx
<Editable defaultValue="Untitled" onSubmit={(v) => save(v)} />
```

For controlled mode, pass `value` + `onChange`:

```tsx
<Editable
  value={title}
  onChange={setTitle}
  onSubmit={(v) => api.rename(v)}
  placeholder="Click to add a title"
/>
```

### Field

A read-only label + value pair, for detail views where you're showing data rather than collecting it. Pass `href` and the value becomes a link.

```tsx
<Field label="Status" value="Active" />
<Field label="Profile" value="View profile" href="/profile" />
```

### Modal

Opens in a portal on `document.body`. Traps focus, locks body scroll, closes on Escape or backdrop click. Sizes: `sm`, `md`, `lg`, `fullscreen`.

```tsx
<Modal
  open={isOpen}
  onClose={() => setIsOpen(false)}
  title="Delete item"
  footer={
    <>
      <Button variant="secondary" onClick={() => setIsOpen(false)}>
        Cancel
      </Button>
      <Button variant="danger" onClick={handleDelete}>
        Delete
      </Button>
    </>
  }
>
  This can't be undone.
</Modal>
```

The `footer` slot renders at the bottom, separated from the content — put your action buttons there.

### Toast

Auto-dismisses after 4 seconds. Set `duration={0}` to keep it open until the user closes it.

Variants: `neutral` (default), `success`, `error`, `warning`, `info`. Positions: `bottom-right`, `bottom-left`, `top-right`, `top-left`.

```tsx
<Toast
  open={open}
  onClose={() => setOpen(false)}
  message="Changes saved."
  variant="success"
/>
```

In practice you'll usually want `useToast` instead — see hooks below.

### Form

`Form` is a flex column wrapper that calls `e.preventDefault()` for you. `FormField` handles the label, error message, helper text, and `htmlFor` wiring, so you don't manage IDs by hand.

```tsx
<Form onSubmit={handleSubmit}>
  <FormField label="Email" error={errors.email} required>
    <Input
      type="email"
      value={email}
      onChange={handleChange}
      onBlur={handleBlur}
      name="email"
    />
  </FormField>
  <Button type="submit">Submit</Button>
</Form>
```

Pair it with `useForm` for validation — they're built to work together.

### Link

Styled anchor. Variants: `default` and `subtle` (quieter, for secondary links). Pass `external` and it adds `target="_blank"` and `rel="noopener noreferrer"` for you.

```tsx
<Link href="/docs">Documentation</Link>
<Link href="https://example.com" external variant="subtle">External link</Link>
```

### CollapsibleCard

A card with a header you click to show or hide the content. Works uncontrolled with `defaultOpen`; for controlled mode pass `open` + `onToggle`.

```tsx
<CollapsibleCard title="Details" subtitle="Optional subtitle" defaultOpen>
  Content goes here.
</CollapsibleCard>
```

`accentColor` tints the left border and the chevron. `headerActions` is a slot for extra items in the header, like a badge or a button.

```tsx
<CollapsibleCard
  title="Project"
  open={isOpen}
  onToggle={setIsOpen}
  accentColor="#f97316"
  headerActions={<Badge variant="primary">New</Badge>}
>
  {children}
</CollapsibleCard>
```

### Spinner

Loading indicator. Sizes: `sm`, `md`, `lg`. Weights: `thin`, `normal`, `bold`. You can override the color.

```tsx
<Spinner />
<Spinner size="lg" weight="thin" color="#f97316" label="Loading data..." />
```

`label` sets an `aria-label` for screen readers; it isn't shown on screen.

### Table

Read-only table with sorting and pagination built in. Define columns, pass data — that's the basic case.

```tsx
const columns = [
  { key: "name", header: "Name", sortable: true },
  { key: "role", header: "Role" },
  { key: "status", header: "Status", render: (v) => <Badge>{v}</Badge> },
];

<Table
  columns={columns}
  data={rows}
  rowKey="id"
  striped
  bordered
  pageSize={10}
  emptyMessage="No results"
/>;
```

**Sorting** — add `sortable: true` to a column. Client-side by default. For server-side sorting, pass `sort` + `onSortChange`; the table shows the indicator and tells you what changed, you fetch the data.

**Pagination** — set `pageSize` and the table slices the data. For server-side pagination, also pass `totalRows` and control `page` + `onPageChange` yourself. Use `onChange` if you want sort and page changes in one callback.

**Scrolling** — `stickyHeader` keeps the header in place while the body scrolls; pair it with `maxHeight` so there's something to scroll. `loading` shows skeleton rows. `caption` adds an accessible `<caption>`.

Color props for matching a specific theme: `borderColor`, `headerColor`, `rowColor`, `stripeColor`.

### ConfirmDialog

A modal for confirming an action. Variants: `default` and `danger` (the confirm button uses the danger style). Wrap it in `useConfirm` if you trigger it from code.

```tsx
<ConfirmDialog
  open={isOpen}
  title="Delete item"
  message="This can't be undone."
  variant="danger"
  confirmLabel="Delete"
  onConfirm={handleDelete}
  onCancel={() => setIsOpen(false)}
/>
```

### DatePicker

Calendar date picker. Stores the value as an ISO string (`"YYYY-MM-DD"` or `""`) so it works with `useForm` without converting anything. `onChange` fires `(name, value)` — the same shape as `setFieldValue`.

Sizes: `sm`, `md`, `lg`. Supports `minDate`, `maxDate`, `clearable`, `label`, `error`, `helperText`.

```tsx
const [date, setDate] = useState("");

<DatePicker name="date" value={date} onChange={(_, v) => setDate(v)} />;
```

With `useForm`, pass `setFieldValue` straight in:

```tsx
const { values, setFieldValue } = useForm({
  initialValues: { dateApplied: "" },
});

<DatePicker
  name="dateApplied"
  label="Date applied"
  value={values.dateApplied}
  onChange={setFieldValue}
/>;
```

`formatDate` changes how the picked date reads in the trigger:

```tsx
<DatePicker
  name="date"
  value={date}
  onChange={(_, v) => setDate(v)}
  formatDate={(d) => d.toLocaleDateString("pl-PL")}
/>
```

---

## Hooks

### useToast

Wrap your app with `ToastProvider` once, then call `useToast()` anywhere you need a notification.

```tsx
// main.tsx or App.tsx
<ToastProvider>
  <App />
</ToastProvider>
```

```tsx
const { toast } = useToast();

toast.neutral("Copied to clipboard.");
toast.success("Saved!");
toast.error("Something went wrong.");
toast.warning("Are you sure?");
toast.info("New version available.");
```

### useConfirm

Same setup as `useToast` — provider at the top, hook wherever you need it. It returns a promise, so you can `await` the user's answer instead of tracking open/close state yourself.

```tsx
<ConfirmProvider>
  <App />
</ConfirmProvider>
```

```tsx
const confirm = useConfirm();

const handleDelete = async () => {
  const ok = await confirm({
    title: "Delete item",
    message: "This can't be undone.",
    variant: "danger",
    confirmLabel: "Delete",
  });
  if (ok) deleteItem();
};
```

### useForm

Handles values, touched state, validation, and errors. Errors only show after a field has been touched or a submit was attempted — no red borders on page load.

```tsx
const { values, errors, handleChange, handleBlur, handleSubmit, reset } =
  useForm({
    initialValues: { email: "", password: "" },
    validate: (v) => ({
      email: !v.email.trim() ? "Required" : undefined,
      password: v.password.length < 8 ? "Min 8 characters" : undefined,
    }),
    onSubmit: (values) => {
      // only called when all validations pass
    },
    onError: () => {
      toast.error("Fix the errors first.");
    },
  });
```

Each input's `name` has to match a key in `initialValues`. `reset()` puts everything back to the initial state.

The library ships with validators for the `validate` function:

```tsx
import {
  required,
  minLength,
  isEmail,
  isUrl,
  composeValidators,
} from "blunt-ui";

validate: (v) => ({
  email: composeValidators(required(), isEmail())(v.email),
  password: minLength(8)(v.password),
  website: isUrl()(v.website),
});
```

`composeValidators` runs validators left to right and returns the first error. Available: `required`, `minLength`, `maxLength`, `isEmail`, `isUrl`, `pattern`.

### useTable

A small helper for server-side table state. It tracks the current sort and page so you can pass them to a fetch call, then hands them back to `<Table>` as controlled props.

```tsx
const { sort, page, onSortChange, onPageChange } = useTable({ defaultPage: 1 });

useEffect(() => {
  fetchProducts({ sort, page });
}, [sort, page]);

<Table
  columns={columns}
  data={serverData}
  sort={sort}
  onSortChange={onSortChange}
  page={page}
  onPageChange={onPageChange}
  pageSize={20}
  totalRows={totalCount}
/>;
```

Changing the sort resets the page to 1, so you don't end up on page 5 of a different order. Pass `defaultSort` for a column that's pre-sorted on first load.

---

## Theming

The theme is a two-tier token system. Raw values (palette, spacing, radius, type scales) live in `src/themes/tokens.ts`. Components never read those directly — they read the **semantic** layer in `src/themes/types.ts`: `surface`, `text`, `border`, `accent`, status colours, and so on. Change a token once and it updates everywhere.

The default theme is neutral (near-black accent). To brand it, pass a single accent colour to `createTheme`:

```tsx
import { ThemeProvider, createTheme } from "blunt-ui";

const theme = createTheme("#4f46e5"); // your brand colour

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

It keeps the neutral surfaces and derives the hover, pressed, and subtle shades from your colour. For a fully custom look, pass any object that satisfies the `Theme` type.

There's also a bolder built-in theme if you want it:

```tsx
import { ThemeProvider, neoBrutalTheme } from "blunt-ui";

<ThemeProvider theme={neoBrutalTheme}>
  <App />
</ThemeProvider>;
```

`createNeoBrutalTheme(accent)` builds that one with a custom accent. Every theme is expressed through token values alone — no per-component branching.
