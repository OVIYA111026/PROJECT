import { useTranslation } from 'react-i18next';
import { theme } from '../theme';

interface RoleSelectionScreenProps {
  selectedRole?: 'volunteer' | 'orphanage_admin';
  onSelect?: (role: 'volunteer' | 'orphanage_admin') => void;
  standalone?: boolean;
}

export default function RoleSelectionScreen({
  selectedRole,
  onSelect,
}: RoleSelectionScreenProps) {
  const { t } = useTranslation();

  const roles: Array<{ key: 'volunteer' | 'orphanage_admin'; icon: string; title: string; desc: string }> = [
    { key: 'volunteer', icon: '🙋', title: t('roleSelection.volunteer'), desc: t('roleSelection.volunteerDesc') },
    { key: 'orphanage_admin', icon: '🏠', title: t('roleSelection.orphanageAdmin'), desc: t('roleSelection.orphanageAdminDesc') },
  ];

  return (
    <div data-testid="role-selection-screen" style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
      <h2 style={{ textAlign: 'center', color: theme.colors.textPrimary, margin: 0 }}>
        {t('roleSelection.heading')}
      </h2>
      {roles.map((role) => {
        const isSelected = selectedRole === role.key;
        return (
          <button
            key={role.key}
            onClick={() => onSelect?.(role.key)}
            style={{
              padding: theme.spacing.lg,
              borderRadius: theme.borderRadius.card,
              border: `2px solid ${isSelected ? theme.colors.primary : '#E0E0E0'}`,
              backgroundColor: isSelected ? theme.colors.approvedBg : theme.colors.surface,
              cursor: 'pointer',
              textAlign: 'left',
              display: 'flex',
              alignItems: 'center',
              gap: theme.spacing.md,
            }}
          >
            <span style={{ fontSize: '36px' }}>{role.icon}</span>
            <div>
              <p style={{ margin: 0, fontWeight: 700, fontSize: theme.typography.body, color: theme.colors.textPrimary }}>
                {role.title}
              </p>
              <p style={{ margin: '4px 0 0', fontSize: theme.typography.label, color: theme.colors.textSecondary }}>
                {role.desc}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
