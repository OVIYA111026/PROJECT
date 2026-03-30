import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import { useAuthStore } from '../stores/authStore';
import AppTextInput from '../components/AppTextInput';
import { theme } from '../theme';

export default function LoginScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const res = await apiClient.post('/auth/login', { email, password });
      const { token, user } = res.data;
      setAuth(user, token);
      if (user.role === 'orphanage_admin') {
        navigate('/orphanage/dashboard');
      } else {
        navigate('/volunteer/dashboard');
      }
    } catch {
      setError(t('auth.loginError'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: '428px',
        margin: '0 auto',
        minHeight: '100vh',
        backgroundColor: theme.colors.background,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: theme.spacing.lg,
        boxSizing: 'border-box',
      }}
      data-testid="login-screen"
    >
      <h1 style={{ fontSize: '28px', color: theme.colors.primary, marginBottom: theme.spacing.xl, textAlign: 'center' }}>
        {t('common.appName')}
      </h1>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
        <AppTextInput
          label={t('auth.email')}
          value={email}
          onChange={setEmail}
          type="email"
          placeholder="you@example.com"
        />
        <AppTextInput
          label={t('auth.password')}
          value={password}
          onChange={setPassword}
          type="password"
        />

        {error && (
          <div
            style={{
              backgroundColor: theme.colors.rejectedBg,
              color: theme.colors.error,
              padding: '12px',
              borderRadius: theme.borderRadius.button,
              fontSize: theme.typography.label,
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          style={{
            width: '100%',
            height: '48px',
            backgroundColor: isLoading ? '#A5D6A7' : theme.colors.primary,
            color: '#FFFFFF',
            border: 'none',
            borderRadius: theme.borderRadius.button,
            fontSize: theme.typography.body,
            fontWeight: 600,
            cursor: isLoading ? 'default' : 'pointer',
            marginTop: theme.spacing.sm,
          }}
        >
          {isLoading ? t('common.loading') : t('auth.login')}
        </button>
      </form>

      <div style={{ textAlign: 'center', marginTop: theme.spacing.md, display: 'flex', flexDirection: 'column', gap: theme.spacing.sm }}>
        <button
          onClick={() => navigate('/forgot-password')}
          style={{ background: 'none', border: 'none', color: theme.colors.primary, cursor: 'pointer', fontSize: theme.typography.label }}
        >
          {t('auth.forgotPassword')}
        </button>
        <button
          onClick={() => navigate('/signup')}
          style={{ background: 'none', border: 'none', color: theme.colors.textSecondary, cursor: 'pointer', fontSize: theme.typography.label }}
        >
          {t('auth.noAccount')}
        </button>
      </div>
    </div>
  );
}
