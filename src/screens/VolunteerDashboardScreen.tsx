import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import { useAuthStore } from '../stores/authStore';
import { useRequestStore } from '../stores/requestStore';
import { useApplicationStore } from '../stores/applicationStore';
import { useNotificationStore } from '../stores/notificationStore';
import RequestCard from '../components/RequestCard';
import EmptyState from '../components/EmptyState';
import BottomNavBar from '../components/BottomNavBar';
import { theme } from '../theme';

function SkeletonCard() {
  return (
    <div style={{
      backgroundColor: '#E0E0E0', borderRadius: theme.borderRadius.card,
      height: '160px', animation: 'pulse 1.5s ease-in-out infinite',
    }} />
  );
}

export default function VolunteerDashboardScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const { requests, isLoading, setRequests, setLoading } = useRequestStore();
  const { appliedRequestIds, addApplied } = useApplicationStore();
  const unreadCount = useNotificationStore((s) => s.unreadCount);
  const [applyingId, setApplyingId] = useState<string | null>(null);

  useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true);
      try {
        const res = await apiClient.get('/requests');
        setRequests(res.data.requests ?? res.data);
      } catch {
        // silently fail — show empty state
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, [setRequests, setLoading]);

  const handleApply = async (requestId: string) => {
    setApplyingId(requestId);
    try {
      await apiClient.post(`/requests/${requestId}/apply`);
      addApplied(requestId);
    } catch {
      // ignore
    } finally {
      setApplyingId(null);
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

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div style={{
      maxWidth: '428px', margin: '0 auto', minHeight: '100vh',
      backgroundColor: theme.colors.background, paddingBottom: '72px',
    }}>
      <div style={{ padding: theme.spacing.lg, paddingBottom: theme.spacing.md }}>
        <h1 style={{ margin: 0, fontSize: '22px', color: theme.colors.textPrimary }}>
          {greeting}, {user?.name ?? 'there'} 👋
        </h1>
        <p style={{ margin: '4px 0 0', fontSize: theme.typography.label, color: theme.colors.textSecondary }}>
          {t('volunteerDashboard.nearbyRequests')}
        </p>
      </div>

      <div style={{ padding: `0 ${theme.spacing.lg}`, display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
        {isLoading ? (
          [1, 2, 3].map((i) => <SkeletonCard key={i} />)
        ) : requests.length === 0 ? (
          <EmptyState
            message={t('volunteerDashboard.noMatches')}
            ctaLabel={t('volunteerDashboard.updateProfile')}
            onCta={() => navigate('/volunteer/profile-setup')}
          />
        ) : (
          requests.map((req) => (
            <RequestCard
              key={req.id}
              orphanageName={req.orphanageName}
              title={req.title}
              requiredSkills={req.requiredSkills}
              scheduledAt={req.scheduledAt}
              distance={req.distance}
              isApplied={appliedRequestIds.has(req.id)}
              onApply={() => handleApply(req.id)}
              isLoading={applyingId === req.id}
            />
          ))
        )}
      </div>

      <BottomNavBar role="volunteer" activeTab="home" onTabChange={handleTabChange} notificationBadge={unreadCount} />
    </div>
  );
}
