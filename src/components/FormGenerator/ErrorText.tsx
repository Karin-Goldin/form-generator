import { Error } from "./styles";

export function ErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <Error id={`${id}-error`} role="alert">
      {error}
    </Error>
  );
}
