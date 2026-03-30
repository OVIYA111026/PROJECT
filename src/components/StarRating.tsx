import { theme } from '../theme';

interface StarRatingProps {
  value: number;
  onChange?: (v: number) => void;
  readonly?: boolean;
}

export default function StarRating({ value, onChange, readonly = false }: StarRatingProps) {
  return (
    <div style={{ display: 'flex', gap: '4px' }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={readonly ? undefined : () => onChange?.(star)}
          disabled={readonly}
          aria-label={`${star} star`}
          style={{
            minWidth: theme.minTapTarget,
            minHeight: theme.minTapTarget,
            background: 'none',
            border: 'none',
            cursor: readonly ? 'default' : 'pointer',
            fontSize: '24px',
            color: star <= value ? '#F57C00' : '#E0E0E0',
            padding: '4px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          ★
        </button>
      ))}
    </div>
  );
}
