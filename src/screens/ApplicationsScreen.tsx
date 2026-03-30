import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import { useApplicationStore } from '../stores/applicationStore';
import { useNotificationStore } from '../stores/notificationStore';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import BottomNavBar from '../components/BottomNavBar';
import { theme } from '../theme';

export default function ApplicationsScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { applications, setApplications } = useApplicationStore();
  const unreadCount = useNotificationStore((s) => s.unreadCount);
  const [isLoading, setIsLoading] = useState(false);
  const [completingId, setCompletingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchApplications = async () => {
      setIsLoading(true);
      try {
        const res = await apiClient.get('/applications/mine');
        setApplications(res.data.applications ?? res.data);
      } catch {
        // silently fail
      } finally {
        setIsLoading(false);
      }
    };
    fetchApplications();
  }, [setApplications]);

  const handleMarkCompleted = async (id: string) => {
    setCompletingId(id);
    try {
      await apiClient.post(`/applications/${id}/complete`);
      // Refresh list
      const res = await apiClient.get('/applications/mine');
      setApplications(res.data.applications ?? res.data);
    } catch {
      // ignore
    } finally {
      setCompletingId(null);
    }
  };

  const handleTabChange = (tab: string) => {
    const routes: Record<string, string> = {
      home: '/volunteer/dashboard',
      applications: '/volunteer/applications',
      donations: '/volunteer/donations',
      notifications: '/notifications',
      profile: '/profile',
    };
    if (routes[tab]) navigate(routes[tab]);
  };

  const now = new Date();

  return (
    <div style={{
      maxWidth: '428px', margin: '0 auto', minHeight: '100vh',
      backgroundColor: theme.colors.background, paddingBottom: '72px',
    }} data-testid="applications-screen">
      <div style={{ padding: theme.spacing.lg, paddingBottom: theme.spacing.md }}>
        <h1 style={{ margin: 0, fontSize: '22px', color: theme.colors.textPrimary }}>{t('applications.myApplications')}</h1>
      </div>

      <div style={{ padding: `0 ${theme.spacing.lg}`, display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
        {isLoading ? (
          <p style={{ color: theme.colors.textSecondary }}>{t('common.loading')}</p>
        ) : applications.length === 0 ? (
          <EmptyState
            message={t('applications.noApplications')}
            ctaLabel={t('nav.home')}
            onCta={() => navigate('/volunteer/dashboard')}
          />
        ) : (
          applications.map((app) => {
            const isApproved = app.status === 'approved';
            const isPast = new Date(app.scheduledAt) <= now;
            const canComplete = isApproved && isPast && !app.completed;

            return (
              <div
                key={app.id}
                style={{
                  backgroundColor: theme.colors.surface, borderRadius: theme.borderRadius.card,
                  padding: theme.spacing.md, boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  display: 'flex', flexDirection: 'column', gap: theme.spacing.sm,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <p style={{ margin: 0, fontSize: theme.typography.label, color: theme.colors.textSecondary }}>{app.orphanageName}</p>
                    <h3 style={{ margin: '4px 0 0', fontSize: theme.typography.body, color: theme.colors.textPrimary }}>{app.requestTitle}</h3>
                  </div>
                  <StatusBadge status={app.status} />
                </div>
                <p style={{ margin: 0, fontSize: theme.typography.label, color: theme.colors.textSecondary }}>
                  📅 {new Date(app.scheduledAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
                </p>
                {canComplete && (
                  <button
                    onClick={() => handleMarkCompleted(app.id)}
                    disabled={completingId === app.id}
                    style={{
                      width: '100%', height: '48px', backgroundColor: theme.colors.secondary,
                      color: '#FFFFFF', border: 'none', borderRadius: theme.borderRadius.button,
                      fontSize: theme.typography.body, fontWeight: 600, cursor: 'pointer',
                    }}
                  >
                    {completingId === app.id ? t('common.loading') : t('applications.markCompleted')}
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      <BottomNavBar role="volunteer" activeTab="applications" onTabChange={handleTabChange} notificationBadge={unreadCount} />
    </div>
  );
}
