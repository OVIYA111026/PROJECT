import { theme } from '../theme';

interface SkillChipProps {
  label: string;
  selected: boolean;
  onToggle: () => void;
  readonly?: boolean;
}

export default function SkillChip({ label, selected, onToggle, readonly = false }: SkillChipProps) {
  return (
    <button
      onClick={readonly ? undefined : onToggle}
      disabled={readonly}
      style={{
        minHeight: theme.minTapTarget,
        paddingLeft: '16px',
        paddingRight: '16px',
        borderRadius: theme.borderRadius.chip,
        border: selected ? 'none' : '1.5px solid #9E9E9E',
        backgroundColor: selected ? theme.colors.primary : 'transparent',
        color: selected ? '#FFFFFF' : theme.colors.textSecondary,
        fontSize: theme.typography.label,
        fontWeight: 500,
        cursor: readonly ? 'default' : 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        transition: 'all 0.15s ease',
      }}
    >
      {label}
    </button>
  );
}
