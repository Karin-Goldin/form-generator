import type { FieldSchema, FormValues } from "./types";

export function validateField(
  field: FieldSchema,
  value: string,
): string | undefined {
  const rules = field.validation;
  if (!rules) return undefined;

  const trimmed = value.trim();

  if (rules.required && trimmed === "") {
    return "This field is required";
  }

  if (trimmed !== "") {
    if (
      typeof rules.minLength === "number" &&
      trimmed.length < rules.minLength
    ) {
      return `Must be at least ${rules.minLength} characters`;
    }

    if (
      typeof rules.maxLength === "number" &&
      trimmed.length > rules.maxLength
    ) {
      return `Must be at most ${rules.maxLength} characters`;
    }

    if (typeof rules.pattern === "string") {
      try {
        const re = new RegExp(rules.pattern);
        if (!re.test(trimmed)) {
          return field.type === "email"
            ? "Invalid email format"
            : "Invalid format";
        }
      } catch {
        return undefined;
      }
    }
  }

  return undefined;
}

export function validateForm(schema: FieldSchema[], values: FormValues) {
  const errors: Record<string, string | undefined> = {};

  for (const field of schema) {
    const value = values[field.id] ?? "";
    const err = validateField(field, value);
    if (err) errors[field.id] = err;
  }

  return errors;
}
