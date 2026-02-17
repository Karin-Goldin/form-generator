// all the conditions for showing/hiding fields, based on other field values
export type VisibilityRule =
  | { field: string; operator: "equals"; value: string }
  | { field: string; operator: "notEquals"; value: string }
  | { field: string; operator: "in"; value: string[] }
  | { field: string; operator: "greaterThan"; value: number };

export type ValidationRules = {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: string;
};

export type SupportedFieldType =
  | "text"
  | "email"
  | "password"
  | "textarea"
  | "select"
  | "number";

export type BaseField = {
  id: string;
  type: SupportedFieldType | (string & {});
  label: string;
  placeholder?: string;
  validation?: ValidationRules;
  visibility?: VisibilityRule;
};

export type SelectField = BaseField & {
  type: "select";
  options: { value: string; label: string }[];
};

export type FieldSchema = BaseField | SelectField;

export type FormSchema = FieldSchema[];

export type FormValues = Record<string, string>;

export type FormGeneratorProps = {
  schema: FormSchema;
  onSubmit: (data: FormValues) => void;
};
