import React from 'react';

interface ButtonProps {
  label: string;
  backgroundColor?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  label,
  backgroundColor = '#4CAF50',
  onClick,
  disabled = false,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        backgroundColor,
        color: 'white',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '16px',
        ...(disabled && {
          opacity: 0.6,
          cursor: 'not-allowed',
        }),
      }}
      className={className}
    >
      {label}
    </button>
  );
};

export default Button;
