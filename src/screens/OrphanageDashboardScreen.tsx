import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useNotificationStore } from '../stores/notificationStore';
import EmptyState from '../components/EmptyState';
import BottomNavBar from '../components/BottomNavBar';
import { theme } from '../theme';

export default function OrphanageDashboardScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const unreadCount = useNotificationStore((s) => s.unreadCount);

  const handleTabChange = (tab: string) => {
    const routes: Record<string, string> = {
      home: '/orphanage/dashboard',
      post: '/orphanage/post-request',
      donations: '/orphanage/donations',
      notifications: '/notifications',
      profile: '/profile',
    };
    if (routes[tab]) navigate(routes[tab]);
  };

  return (
    <div
      style={{
        maxWidth: '428px', margin: '0 auto', minHeight: '100vh',
        backgroundColor: theme.colors.background, paddingBottom: '72px',
      }}
      data-testid="orphanage-dashboard-screen"
    >
      <div style={{ padding: theme.spacing.lg }}>
        <h1 style={{ margin: 0, fontSize: '22px', color: theme.colors.textPrimary }}>Dashboard</h1>
      </div>

      {/* Summary counts */}
      <div style={{ display: 'flex', gap: theme.spacing.sm, padding: `0 ${theme.spacing.lg}`, marginBottom: theme.spacing.lg }}>
        {[
          { label: t('adminDashboard.active'), count: 0 },
          { label: t('adminDashboard.pending'), count: 0 },
          { label: t('adminDashboard.upcoming'), count: 0 },
        ].map(({ label, count }) => (
          <div
            key={label}
            style={{
              flex: 1, backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.card,
              padding: theme.spacing.md, textAlign: 'center',
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            }}
          >
            <p style={{ margin: 0, fontSize: '24px', fontWeight: 700, color: theme.colors.primary }}>{count}</p>
            <p style={{ margin: '4px 0 0', fontSize: '12px', color: theme.colors.textSecondary }}>{label}</p>
          </div>
        ))}
      </div>

      <div style={{ padding: `0 ${theme.spacing.lg}` }}>
        <EmptyState
          message={t('adminDashboard.noRequests')}
          ctaLabel={t('adminDashboard.postRequest')}
          onCta={() => navigate('/orphanage/post-request')}
        />
      </div>

      <BottomNavBar role="orphanage_admin" activeTab="home" onTabChange={handleTabChange} notificationBadge={unreadCount} />
    </div>
  );
}
