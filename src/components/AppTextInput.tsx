import { useState } from 'react';
import { theme } from '../theme';
import InlineError from './InlineError';

interface AppTextInputProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  placeholder?: string;
}

export default function AppTextInput({
  label,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
}: AppTextInputProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <label style={{ fontSize: theme.typography.label, fontWeight: 500, color: theme.colors.textPrimary }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <input
          type={inputType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            width: '100%',
            minHeight: theme.minTapTarget,
            padding: '0 12px',
            paddingRight: isPassword ? '48px' : '12px',
            border: `1.5px solid ${error ? theme.colors.error : '#BDBDBD'}`,
            borderRadius: theme.borderRadius.button,
            fontSize: theme.typography.body,
            color: theme.colors.textPrimary,
            backgroundColor: theme.colors.surface,
            boxSizing: 'border-box',
            outline: 'none',
          }}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            style={{
              position: 'absolute',
              right: '8px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              color: theme.colors.textSecondary,
              minWidth: '32px',
              minHeight: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      {error && <InlineError message={error} />}
    </div>
  );
}
