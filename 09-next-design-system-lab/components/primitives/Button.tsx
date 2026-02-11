import type { ButtonHTMLAttributes, CSSProperties } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost';
};

export default function Button({ variant = 'primary', style, ...props }: ButtonProps) {
  // Primitive: concentra regra visual base e permite override controlado via prop style.
  const baseStyle: CSSProperties = {
    borderRadius: '10px',
    border: variant === 'primary' ? 'none' : '1px solid #cbd5e1',
    background: variant === 'primary' ? 'var(--color-primary)' : 'transparent',
    color: variant === 'primary' ? '#fff' : 'var(--color-text)',
    padding: '0.55rem 0.8rem',
    cursor: 'pointer'
  };

  return <button {...props} style={{ ...baseStyle, ...style }} />;
}
