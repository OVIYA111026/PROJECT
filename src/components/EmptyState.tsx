import { theme } from '../theme';

interface EmptyStateProps {
  message: string;
  ctaLabel?: string;
  onCta?: () => void;
}

export default function EmptyState({ message, ctaLabel, onCta }: EmptyStateProps) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing.xl,
        gap: theme.spacing.md,
        textAlign: 'center',
      }}
    >
      <span style={{ fontSize: '48px' }}>🌱</span>
      <p style={{ color: theme.colors.textSecondary, fontSize: theme.typography.body, margin: 0 }}>
        {message}
      </p>
      {ctaLabel && onCta && (
        <button
          onClick={onCta}
          style={{
            minHeight: theme.minTapTarget,
            padding: '0 24px',
            backgroundColor: theme.colors.primary,
            color: '#FFFFFF',
            border: 'none',
            borderRadius: theme.borderRadius.button,
            fontSize: theme.typography.body,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          {ctaLabel}
        </button>
      )}
    </div>
  );
}
