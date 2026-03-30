import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import AppTextInput from '../components/AppTextInput';
import { theme } from '../theme';

export default function ForgotPasswordScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t('auth.invalidEmail'));
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await apiClient.post('/auth/forgot-password', { email });
      setSuccess(true);
    } catch {
      setError(t('common.error'));
    } finally {
      setSubmitting(false);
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
        padding: theme.spacing.lg,
      }}
      data-testid="forgot-password-screen"
    >
      <button
        onClick={() => navigate('/login')}
        style={{
          alignSelf: 'flex-start',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontSize: '20px',
          color: theme.colors.textPrimary,
          padding: '4px',
          minWidth: theme.minTapTarget,
          minHeight: theme.minTapTarget,
          display: 'flex',
          alignItems: 'center',
          marginBottom: theme.spacing.md,
        }}
        aria-label={t('common.back')}
      >
        ←
      </button>

      <h1 style={{ margin: '0 0 8px', fontSize: '26px', color: theme.colors.textPrimary }}>
        {t('auth.forgotPassword')}
      </h1>

      {success ? (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: theme.spacing.lg,
            marginTop: theme.spacing.xl,
            textAlign: 'center',
          }}
        >
          <span style={{ fontSize: '64px' }}>✅</span>
          <h2 style={{ margin: 0, fontSize: '22px', color: theme.colors.textPrimary }}>
            {t('auth.checkInbox')}
          </h2>
          <p style={{ margin: 0, color: theme.colors.textSecondary, fontSize: theme.typography.body }}>
            We sent a reset link to <strong>{email}</strong>
          </p>
          <button
            onClick={() => navigate('/login')}
            style={{
              marginTop: theme.spacing.md,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: theme.colors.primary,
              fontSize: theme.typography.body,
              fontWeight: 600,
              textDecoration: 'underline',
            }}
          >
            {t('auth.haveAccount')}
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md, marginTop: theme.spacing.md }}>
          <AppTextInput
            label={t('auth.email')}
            value={email}
            onChange={setEmail}
            error={error}
            type="email"
            placeholder="you@example.com"
          />

          <button
            onClick={handleSubmit}
            disabled={submitting}
            style={{
              width: '100%',
              height: theme.minTapTarget,
              backgroundColor: theme.colors.primary,
              color: '#FFFFFF',
              border: 'none',
              borderRadius: theme.borderRadius.button,
              fontSize: theme.typography.body,
              fontWeight: 600,
              cursor: submitting ? 'not-allowed' : 'pointer',
              opacity: submitting ? 0.7 : 1,
              marginTop: theme.spacing.sm,
            }}
          >
            {submitting ? t('common.loading') : t('auth.sendResetLink')}
          </button>

          <button
            onClick={() => navigate('/login')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: theme.colors.primary,
              fontSize: theme.typography.body,
              fontWeight: 600,
              textDecoration: 'underline',
              padding: 0,
              textAlign: 'center',
            }}
          >
            {t('auth.haveAccount')}
          </button>
        </div>
      )}
    </div>
  );
}
