import type { VisibilityRule, FormValues } from "./types";

export function isFieldVisible(
  rule: VisibilityRule | undefined,
  values: FormValues,
): boolean {
  if (!rule) return true;

  const left = values[rule.field] ?? "";

  switch (rule.operator) {
    case "equals":
      return left === rule.value;
    case "notEquals":
      return left !== rule.value;
    case "in":
      return rule.value.includes(left);
    case "greaterThan": {
      const l = Number(left);
      return Number.isFinite(l) ? l > rule.value : false;
    }
    default:
      return true;
  }
}
