import { type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  onClick?: () => void;
};

const Button = ({ children, onClick }: Props) => (
  <button
    onClick={onClick}
    style={{
      padding: '0.6rem 1rem',
      borderRadius: 12,
      border: '1px solid #e2e8f0',
      background: '#0ea5e9',
      color: '#fff',
      cursor: 'pointer',
    }}
  >
    {children}
  </button>
);

export default Button;
