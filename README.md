# 🧩 Dynamic Form Generator (React + TypeScript)

A schema-driven dynamic form generator built with **React, TypeScript and Styled-Components**.
The form is fully configurable via JSON schema and supports validation, conditional fields and clean UX.

---

## ✨ Features

### 📄 Schema-Driven Forms

Build forms by providing a JSON schema — no need to write form markup manually.

Supported field types:

- Text
- Email
- Password
- Textarea
- Select
- Number

---

### ✅ Validation Engine

Validation rules are defined directly in the schema:

```ts
validation: {
  required: true,
  minLength: 8,
  maxLength: 300,
  pattern: "regex"
}
```

Validation happens:

- On blur (per field)
- On submit (entire form) - can see on console.log after submistion.

Only **visible fields** are validated.

---

### 👀 Conditional Fields (Dynamic Visibility)

Fields can appear/disappear based on other field values.

Example:

```ts
{
  id: "team_size",
  type: "number",
  label: "How many people in your team?",
  visibility: { field: "role", operator: "equals", value: "manager" }
}
```

Supported operators:

- equals
- notEquals
- in
- greaterThan

When a field becomes hidden:

- Its value is removed
- Its validation errors are cleared

This prevents submitting hidden data and improves UX.

---

### 🎨 Styled Components UI

The UI is built using **styled-components** with a product-like layout:

- Centered card layout
- Soft gradients background
- Accessible inputs and labels
- Error states & focus states
- Responsive design

---

### ♿ Accessibility

The form includes accessibility best practices:

- `label` + `htmlFor`
- `aria-invalid`
- `aria-describedby`
- Proper semantic form behavior

---

## 🧠 Architecture

```
components/FormGenerator/
│
├── FormGenerator.tsx   → Main orchestration logic
├── fieldRenderers.tsx  → Field rendering layer
├── validation.ts       → Validation engine
├── visibility.ts       → Conditional logic engine
├── types.ts            → TypeScript schema contracts
├── styles.ts           → Styled components UI
└── ErrorText.tsx       → Error display component
```

### Design goals:

- Separation of concerns
- Strong typing
- Extensibility (easy to add new field types)
- Clean UX behavior

---

## 🔧 Tech Stack

- React (Vite)
- TypeScript
- Styled-Components
- ESLint

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

App will run at:

```
http://localhost:5174
```

---

## 🧪 Example Schema

```ts
const schema: FormSchema = [
  {
    id: "full_name",
    type: "text",
    label: "Full Name",
    validation: { required: true },
  },
  {
    id: "role",
    type: "select",
    label: "Role",
    options: [
      { value: "dev", label: "Developer" },
      { value: "manager", label: "Manager" },
    ],
  },
];
```

---

## Assumptions & Design Decisions

- **FormValues are stored as strings** (`Record<string, string>`). This matches how HTML inputs work (even `<input type="number" />` returns a string). Numeric comparisons (e.g. `greaterThan`) convert values using `Number(...)` only when needed.
- **Validation is schema-driven** and runs only for fields that are currently visible (`visibleSchema`) to avoid blocking submission based on hidden fields.
- **Renderer registry pattern** (`fieldRenderers`) is used instead of a large switch statement, so adding a new field type is isolated to a single file.
- **Regex patterns are stored as strings** because schemas are designed to be JSON-compatible. They are compiled to `RegExp` during validation.

## Challenges & How I Solved Them

- **Conditional visibility and hidden-field state:** When a field becomes hidden, its value and errors should not remain in the form state or be submitted. I addressed this by filtering `values` and `errors` based on the set of currently visible field IDs after each change.
- **Avoiding duplicated logic between blur and submit validation:** I extracted a reusable `validateField` function and built `validateForm` on top of it so both onBlur and onSubmit share the same source of truth.
- **TypeScript modeling for extensibility:** I modeled visibility rules as a discriminated union and modeled `select` as a specialized type that guarantees `options`. This keeps the system type-safe while remaining easy to extend.

---

## 💡 Future Improvements

Possible next steps:

- Async validation
- Field groups / sections
- Multi-step forms
- Form persistence (localStorage)
- Custom field plugins
- Unit tests (React Testing Library)

---
