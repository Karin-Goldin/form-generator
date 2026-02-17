import styled from "styled-components";

export const Page = styled.div`
  min-height: 100vh;
  padding: 64px 48px; /* היה 56px 20px */
  display: grid;
  place-items: center;

  background:
    radial-gradient(
      1200px 500px at 20% 0%,
      rgba(37, 99, 235, 0.1),
      transparent 55%
    ),
    radial-gradient(
      900px 450px at 90% 20%,
      rgba(16, 185, 129, 0.08),
      transparent 55%
    ),
    #f8fafc;

  font-family:
    system-ui,
    -apple-system,
    Segoe UI,
    Roboto,
    Arial,
    sans-serif;
  color: #0f172a;

  @media (max-width: 640px) {
    padding: 32px 16px; /* במובייל שלא יהיה ענק */
  }
`;

export const Card = styled.div`
  width: 100%;
  max-width: 720px;

  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: 18px;
  box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08);
  backdrop-filter: blur(8px);

  @media (max-width: 640px) {
    width: calc(100vw - 32px);
  }
`;

export const Header = styled.div`
  padding: 22px 24px 12px;
  border-bottom: 1px solid rgba(15, 23, 42, 0.06);
`;

export const Title = styled.h1`
  margin: 0;
  font-size: 32px;
  letter-spacing: -0.02em;
  line-height: 1.2;
`;

export const Subtitle = styled.p`
  margin: 8px 0 0;
  color: #475569;
  font-size: 14px;
`;

export const Form = styled.form`
  padding: 18px 50px 30px 22px;
  display: grid;
  gap: 14px;
`;

export const Field = styled.div`
  display: grid;
  gap: 7px;
`;

export const LabelRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
`;

export const Label = styled.label`
  font-size: 13px;
  font-weight: 650;
  color: #0f172a;
`;

export const Required = styled.span`
  color: #dc2626;
  font-weight: 700;
`;

const control = `
  width: 100%;
  box-sizing: border-box;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid rgba(15, 23, 42, 0.14);
  background: #ffffff;
  font-size: 14px;
  outline: none;
  transition: box-shadow .15s ease, border-color .15s ease, transform .02s ease;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: rgba(37, 99, 235, 0.65);
    box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.18);
  }

  &:active {
    transform: translateY(0.5px);
  }
`;

export const Input = styled.input<{ $invalid?: boolean }>`
  ${control}
  border-color: ${(p) =>
    p.$invalid ? "rgba(220, 38, 38, 0.6)" : "rgba(15, 23, 42, 0.14)"};
  box-shadow: ${(p) =>
    p.$invalid ? "0 0 0 4px rgba(220, 38, 38, 0.12)" : "none"};
`;

export const Select = styled.select<{ $invalid?: boolean }>`
  ${control}
  border-color: ${(p) =>
    p.$invalid ? "rgba(220, 38, 38, 0.6)" : "rgba(15, 23, 42, 0.14)"};
  box-shadow: ${(p) =>
    p.$invalid ? "0 0 0 4px rgba(220, 38, 38, 0.12)" : "none"};
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath fill='%2364748b' d='M4 6l4 4 4-4'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: left 12px center;
  padding-left: 12px;
  padding-right: 36px;
`;

export const Textarea = styled.textarea<{ $invalid?: boolean }>`
  ${control}
  border-color: ${(p) =>
    p.$invalid ? "rgba(220, 38, 38, 0.6)" : "rgba(15, 23, 42, 0.14)"};
  box-shadow: ${(p) =>
    p.$invalid ? "0 0 0 4px rgba(220, 38, 38, 0.12)" : "none"};
  min-height: 110px;
  resize: vertical;
`;

export const Error = styled.p`
  margin: 0;
  font-size: 12px;
  color: #dc2626;
`;

export const ButtonRow = styled.div`
  display: flex;
  justify-content: flex-end;
  padding-top: 6px;
`;

export const Button = styled.button`
  border: 1px solid rgba(37, 99, 235, 0.22);
  background: linear-gradient(
    180deg,
    rgba(37, 99, 235, 0.12),
    rgba(37, 99, 235, 0.06)
  );
  color: #0f172a;
  padding: 10px 14px;
  border-radius: 12px;
  font-weight: 700;
  cursor: pointer;
  transition:
    transform 0.08s ease,
    box-shadow 0.15s ease,
    background 0.15s ease;

  &:hover {
    background: linear-gradient(
      180deg,
      rgba(37, 99, 235, 0.16),
      rgba(37, 99, 235, 0.08)
    );
    box-shadow: 0 10px 22px rgba(15, 23, 42, 0.1);
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const EmptyState = styled.p`
  margin: 0;
  color: #64748b;
  font-size: 14px;
`;
