import { useMemo, useState } from "react";
import type { FieldSchema, FormGeneratorProps, FormValues } from "./types";
import { fieldRenderers } from "./fieldRenderers";
import { validateField, validateForm } from "./validation";
import { isFieldVisible } from "./visibility";
import {
  Page,
  Card,
  Header,
  Title,
  Subtitle,
  Form,
  Field,
  LabelRow,
  Label,
  Required,
  ButtonRow,
  Button,
  EmptyState,
} from "./styles";

type FormErrors = Record<string, string | undefined>;

function initValues(schema: FieldSchema[]): FormValues {
  return schema.reduce<FormValues>((acc, field) => {
    acc[field.id] = "";
    return acc;
  }, {});
}

function getVisibleIds(schema: FieldSchema[], values: FormValues): Set<string> {
  return new Set(
    schema.filter((f) => isFieldVisible(f.visibility, values)).map((f) => f.id),
  );
}

function pickById<T>(
  obj: Record<string, T>,
  allowed: Set<string>,
): Record<string, T> {
  const next: Record<string, T> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (allowed.has(k)) next[k] = v;
  }
  return next;
}

export function FormGenerator({ schema, onSubmit }: FormGeneratorProps) {
  const [values, setValues] = useState<FormValues>(() => initValues(schema));
  const [errors, setErrors] = useState<FormErrors>({});

  const visibleSchema = useMemo(
    () => schema.filter((f) => isFieldVisible(f.visibility, values)),
    [schema, values],
  );

  const handleChange = (id: string, nextValue: string) => {
    setValues((prev) => {
      const updated: FormValues = { ...prev, [id]: nextValue };
      const visibleIds = getVisibleIds(schema, updated);
      return pickById(updated, visibleIds) as FormValues;
    });

    setErrors((prevErrs) => {
      const snapshot: FormValues = { ...values, [id]: nextValue };
      const visibleIds = getVisibleIds(schema, snapshot);
      return pickById(prevErrs, visibleIds) as FormErrors;
    });
  };

  const handleBlur = (field: FieldSchema, value: string) => {
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field.id]: err }));
  };

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validateForm(visibleSchema, values);
    setErrors(nextErrors);

    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors) return;

    onSubmit(values);
    setValues(initValues(schema));
    setErrors({});
  };

  return (
    <Page>
      <Card>
        <Header>
          <Title>Form Generator</Title>
          <Subtitle>
            Generated from schema • Validated on blur & submit
          </Subtitle>
        </Header>

        <Form noValidate onSubmit={handleSubmit}>
          {visibleSchema.length === 0 ? (
            <EmptyState>No fields to display.</EmptyState>
          ) : (
            visibleSchema.map((field) => {
              const Renderer = fieldRenderers[field.type];
              const value = values[field.id] ?? "";
              const error = errors[field.id];

              return (
                <Field key={field.id}>
                  <LabelRow>
                    <Label htmlFor={field.id}>{field.label}</Label>
                    {field.validation?.required ? <Required>*</Required> : null}
                  </LabelRow>

                  {Renderer ? (
                    <Renderer
                      field={field}
                      value={value}
                      error={error}
                      onChange={handleChange}
                      onBlur={(v) => handleBlur(field, v)}
                    />
                  ) : (
                    <EmptyState>
                      Unsupported field type: {String(field.type)}
                    </EmptyState>
                  )}
                </Field>
              );
            })
          )}

          <ButtonRow>
            <Button type="submit">Submit</Button>
          </ButtonRow>
        </Form>
      </Card>
    </Page>
  );
}
