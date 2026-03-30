import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import { useNotificationStore } from '../stores/notificationStore';
import { theme } from '../theme';

export default function NotificationsScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { notifications, setNotifications, markAllRead } = useNotificationStore();
  const [loading, setLoading] = useState(false);
  const [markingRead, setMarkingRead] = useState(false);

  useEffect(() => {
    const fetchNotifications = async () => {
      setLoading(true);
      try {
        const res = await apiClient.get('/notifications');
        setNotifications(res.data.notifications ?? res.data);
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, [setNotifications]);

  const handleMarkAllRead = async () => {
    setMarkingRead(true);
    try {
      await apiClient.post('/notifications/read-all');
      markAllRead();
    } catch {
      // silently fail
    } finally {
      setMarkingRead(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: '428px',
        margin: '0 auto',
        minHeight: '100vh',
        backgroundColor: theme.colors.background,
      }}
      data-testid="notifications-screen"
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: theme.spacing.lg,
          paddingBottom: theme.spacing.md,
          backgroundColor: theme.colors.surface,
          borderBottom: '1px solid #E0E0E0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: theme.spacing.sm }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '20px',
              padding: '4px',
              color: theme.colors.textPrimary,
              minWidth: theme.minTapTarget,
              minHeight: theme.minTapTarget,
              display: 'flex',
              alignItems: 'center',
            }}
            aria-label={t('common.back')}
          >
            ←
          </button>
          <h1 style={{ margin: 0, fontSize: '22px', color: theme.colors.textPrimary }}>
            {t('notifications.title')}
          </h1>
        </div>

        {notifications.length > 0 && (
          <button
            onClick={handleMarkAllRead}
            disabled={markingRead}
            style={{
              background: 'none',
              border: `1px solid ${theme.colors.primary}`,
              borderRadius: theme.borderRadius.button,
              color: theme.colors.primary,
              fontSize: theme.typography.label,
              fontWeight: 600,
              padding: '6px 12px',
              cursor: markingRead ? 'not-allowed' : 'pointer',
              opacity: markingRead ? 0.6 : 1,
              minHeight: '36px',
            }}
          >
            {t('notifications.markAllRead')}
          </button>
        )}
      </div>

      <div style={{ padding: `${theme.spacing.md} 0` }}>
        {loading ? (
          <p style={{ color: theme.colors.textSecondary, textAlign: 'center', padding: theme.spacing.lg }}>
            {t('common.loading')}
          </p>
        ) : notifications.length === 0 ? (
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
            <span style={{ fontSize: '48px' }}>🎉</span>
            <p style={{ color: theme.colors.textSecondary, fontSize: theme.typography.body, margin: 0 }}>
              {t('notifications.empty')}
            </p>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif.id}
              style={{
                padding: `${theme.spacing.md} ${theme.spacing.lg}`,
                backgroundColor: notif.read ? theme.colors.surface : '#E8F5E9',
                borderBottom: '1px solid #F0F0F0',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px',
              }}
            >
              <p style={{ margin: 0, fontSize: theme.typography.body, color: theme.colors.textPrimary }}>
                {notif.message}
              </p>
              <p style={{ margin: 0, fontSize: '12px', color: theme.colors.textSecondary }}>
                {new Date(notif.createdAt).toLocaleString(undefined, {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
