import { useTranslation } from 'react-i18next';
import { theme } from '../theme';

interface BottomNavBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  notificationBadge?: number;
  role: 'volunteer' | 'orphanage_admin';
}

interface NavTab {
  key: string;
  icon: string;
  labelKey: string;
}

const volunteerTabs: NavTab[] = [
  { key: 'home', icon: '🏠', labelKey: 'nav.home' },
  { key: 'applications', icon: '📋', labelKey: 'nav.applications' },
  { key: 'donations', icon: '🍱', labelKey: 'nav.donations' },
  { key: 'notifications', icon: '🔔', labelKey: 'nav.notifications' },
  { key: 'profile', icon: '👤', labelKey: 'nav.profile' },
];

const adminTabs: NavTab[] = [
  { key: 'home', icon: '🏠', labelKey: 'nav.home' },
  { key: 'post', icon: '➕', labelKey: 'nav.post' },
  { key: 'donations', icon: '🍱', labelKey: 'nav.donations' },
  { key: 'notifications', icon: '🔔', labelKey: 'nav.notifications' },
  { key: 'profile', icon: '👤', labelKey: 'nav.profile' },
];

export default function BottomNavBar({ activeTab, onTabChange, notificationBadge, role }: BottomNavBarProps) {
  const { t } = useTranslation();
  const tabs = role === 'volunteer' ? volunteerTabs : adminTabs;

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: '428px',
        height: '56px',
        backgroundColor: theme.colors.surface,
        borderTop: '1px solid #E0E0E0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        zIndex: 100,
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        const isNotif = tab.key === 'notifications';
        return (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            style={{
              flex: 1,
              height: '56px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2px',
              color: isActive ? theme.colors.primary : theme.colors.textSecondary,
              position: 'relative',
            }}
          >
            <span style={{ fontSize: '20px', position: 'relative' }}>
              {tab.icon}
              {isNotif && notificationBadge && notificationBadge > 0 ? (
                <span
                  style={{
                    position: 'absolute',
                    top: '-4px',
                    right: '-6px',
                    backgroundColor: '#D32F2F',
                    color: '#FFFFFF',
                    borderRadius: '50%',
                    width: '16px',
                    height: '16px',
                    fontSize: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                  }}
                >
                  {notificationBadge > 9 ? '9+' : notificationBadge}
                </span>
              ) : null}
            </span>
            <span style={{ fontSize: '10px', fontWeight: isActive ? 600 : 400 }}>
              {t(tab.labelKey)}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
