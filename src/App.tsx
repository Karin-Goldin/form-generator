import { FormGenerator } from "./components/FormGenerator";
import type { FormSchema } from "./components/FormGenerator/types";

const schema: FormSchema = [
  {
    id: "full_name",
    type: "text",
    label: "Full Name",
    placeholder: "Enter your full name",
    validation: { required: true },
  },
  {
    id: "email",
    type: "email",
    label: "Email Address",
    placeholder: "you@company.com",
    validation: {
      required: true,
      pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
    },
  },
  {
    id: "role",
    type: "select",
    label: "Current Role",
    options: [
      { value: "dev", label: "Developer" },
      { value: "manager", label: "Manager" },
      { value: "student", label: "Student" },
    ],
    validation: { required: true },
  },
  {
    id: "password",
    type: "password",
    label: "Create Password",
    validation: { required: true, minLength: 8 },
  },
  {
    id: "bio",
    type: "textarea",
    label: "Short Bio",
    placeholder: "Tell us about yourself...",
    validation: { maxLength: 300 },
  },
  {
    id: "team_size",
    type: "number",
    label: "How many people in your team?",
    placeholder: "e.g. 5",
    visibility: { field: "role", operator: "equals", value: "manager" },
    validation: { required: true },
  },
];

export default function App() {
  return (
    <FormGenerator
      schema={schema}
      onSubmit={(data) => {
        console.log("SUBMIT:", data);
      }}
    />
  );
}
