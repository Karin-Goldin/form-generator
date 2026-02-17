import React from "react";
import type { FieldSchema } from "./types";
import { ErrorText } from "./ErrorText";
import { Input, Select, Textarea } from "./styles";

type RendererProps = {
  field: FieldSchema;
  value: string;
  error?: string;
  onChange: (id: string, value: string) => void;
  onBlur: (value: string) => void;
};

export const fieldRenderers: Record<string, React.FC<RendererProps>> = {
  text: ({ field, value, error, onChange, onBlur }) => (
    <>
      <Input
        id={field.id}
        name={field.id}
        type="text"
        placeholder={field.placeholder}
        value={value}
        onChange={(e) => onChange(field.id, e.target.value)}
        onBlur={() => onBlur(value)}
        $invalid={!!error}
        aria-invalid={!!error}
        aria-describedby={error ? `${field.id}-error` : undefined}
      />
      <ErrorText id={field.id} error={error} />
    </>
  ),

  email: ({ field, value, error, onChange, onBlur }) => (
    <>
      <Input
        id={field.id}
        name={field.id}
        type="email"
        placeholder={field.placeholder}
        value={value}
        onChange={(e) => onChange(field.id, e.target.value)}
        onBlur={() => onBlur(value)}
        $invalid={!!error}
        aria-invalid={!!error}
        aria-describedby={error ? `${field.id}-error` : undefined}
      />
      <ErrorText id={field.id} error={error} />
    </>
  ),

  password: ({ field, value, error, onChange, onBlur }) => (
    <>
      <Input
        id={field.id}
        name={field.id}
        type="password"
        value={value}
        onChange={(e) => onChange(field.id, e.target.value)}
        onBlur={() => onBlur(value)}
        $invalid={!!error}
        aria-invalid={!!error}
        aria-describedby={error ? `${field.id}-error` : undefined}
      />
      <ErrorText id={field.id} error={error} />
    </>
  ),

  textarea: ({ field, value, error, onChange, onBlur }) => (
    <>
      <Textarea
        id={field.id}
        name={field.id}
        placeholder={field.placeholder}
        value={value}
        onChange={(e) => onChange(field.id, e.target.value)}
        onBlur={() => onBlur(value)}
        $invalid={!!error}
        aria-invalid={!!error}
        aria-describedby={error ? `${field.id}-error` : undefined}
      />
      <ErrorText id={field.id} error={error} />
    </>
  ),

  select: ({ field, value, error, onChange, onBlur }) => {
    if (!("options" in field)) return null;

    return (
      <>
        <Select
          id={field.id}
          name={field.id}
          value={value}
          onChange={(e) => onChange(field.id, e.target.value)}
          onBlur={() => onBlur(value)}
          $invalid={!!error}
          aria-invalid={!!error}
          aria-describedby={error ? `${field.id}-error` : undefined}
        >
          <option value="" disabled>
            Select…
          </option>
          {field.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </Select>
        <ErrorText id={field.id} error={error} />
      </>
    );
  },

  number: ({ field, value, error, onChange, onBlur }) => (
    <>
      <Input
        id={field.id}
        name={field.id}
        type="number"
        placeholder={field.placeholder}
        value={value}
        onChange={(e) => onChange(field.id, e.target.value)}
        onBlur={() => onBlur(value)}
        $invalid={!!error}
        aria-invalid={!!error}
        aria-describedby={error ? `${field.id}-error` : undefined}
      />
      <ErrorText id={field.id} error={error} />
    </>
  ),
};
