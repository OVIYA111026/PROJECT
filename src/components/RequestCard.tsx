import { useTranslation } from 'react-i18next';
import { theme } from '../theme';
import SkillChip from './SkillChip';

interface RequestCardProps {
  orphanageName: string;
  title: string;
  requiredSkills: string[];
  scheduledAt: string;
  distance?: number;
  isApplied: boolean;
  onApply: () => void;
  isLoading?: boolean;
}

export default function RequestCard({
  orphanageName,
  title,
  requiredSkills,
  scheduledAt,
  distance,
  isApplied,
  onApply,
  isLoading = false,
}: RequestCardProps) {
  const { t } = useTranslation();

  const formattedDate = new Date(scheduledAt).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div
      style={{
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.card,
        padding: theme.spacing.md,
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        display: 'flex',
        flexDirection: 'column',
        gap: theme.spacing.sm,
      }}
    >
      <div>
        <p style={{ margin: 0, fontSize: theme.typography.label, color: theme.colors.textSecondary }}>
          {orphanageName}
          {distance !== undefined && (
            <span style={{ marginLeft: '8px' }}>📍 {distance.toFixed(1)} km</span>
          )}
        </p>
        <h3 style={{ margin: '4px 0 0', fontSize: theme.typography.heading, color: theme.colors.textPrimary }}>
          {title}
        </h3>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {requiredSkills.map((skill) => (
          <SkillChip key={skill} label={skill} selected={false} onToggle={() => {}} readonly />
        ))}
      </div>

      <p style={{ margin: 0, fontSize: theme.typography.label, color: theme.colors.textSecondary }}>
        📅 {formattedDate}
      </p>

      <button
        onClick={isApplied ? undefined : onApply}
        disabled={isApplied || isLoading}
        style={{
          width: '100%',
          height: '48px',
          backgroundColor: isApplied ? '#E0E0E0' : theme.colors.primary,
          color: isApplied ? theme.colors.textSecondary : '#FFFFFF',
          border: 'none',
          borderRadius: theme.borderRadius.button,
          fontSize: theme.typography.body,
          fontWeight: 600,
          cursor: isApplied ? 'default' : 'pointer',
          marginTop: theme.spacing.xs,
        }}
      >
        {isLoading ? t('common.loading') : isApplied ? t('volunteerDashboard.applied') : t('volunteerDashboard.apply')}
      </button>
    </div>
  );
}
