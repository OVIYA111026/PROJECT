import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import { useAuthStore } from '../stores/authStore';
import AppTextInput from '../components/AppTextInput';
import RoleSelectionScreen from './RoleSelectionScreen';
import { theme } from '../theme';

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function SignupScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'volunteer' | 'orphanage_admin' | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!email.trim()) errs.email = 'Email is required';
    else if (!validateEmail(email)) errs.email = t('auth.invalidEmail');
    if (!password.trim()) errs.password = t('auth.passwordRequired');
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleContinue = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async () => {
    if (!role) {
      setErrors({ role: 'Please select a role' });
      return;
    }
    setSubmitError('');
    setIsLoading(true);
    try {
      const res = await apiClient.post('/auth/register', { name, email, password, role });
      const { token, user } = res.data;
      setAuth(user, token);
      if (user.role === 'orphanage_admin') {
        navigate('/orphanage/dashboard');
      } else {
        navigate('/volunteer/dashboard');
      }
    } catch {
      setSubmitError(t('common.error'));
    } finally {
      setIsLoading(false);
    }
  };

  const containerStyle: React.CSSProperties = {
    maxWidth: '428px',
    margin: '0 auto',
    minHeight: '100vh',
    backgroundColor: theme.colors.background,
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing.lg,
    boxSizing: 'border-box',
  };

  return (
    <div style={containerStyle} data-testid="signup-screen">
      <h1 style={{ fontSize: '24px', color: theme.colors.primary, marginBottom: theme.spacing.lg }}>
        {t('auth.signup')}
      </h1>

      <p style={{ color: theme.colors.textSecondary, fontSize: theme.typography.label, marginBottom: theme.spacing.lg }}>
        Step {step} of 2
      </p>

      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          <AppTextInput label="Full Name" value={name} onChange={setName} error={errors.name} placeholder="Your name" />
          <AppTextInput label={t('auth.email')} value={email} onChange={setEmail} type="email" error={errors.email} placeholder="you@example.com" />
          <AppTextInput label={t('auth.password')} value={password} onChange={setPassword} type="password" error={errors.password} />
          <button
            onClick={handleContinue}
            style={{
              width: '100%', height: '48px', backgroundColor: theme.colors.primary,
              color: '#FFFFFF', border: 'none', borderRadius: theme.borderRadius.button,
              fontSize: theme.typography.body, fontWeight: 600, cursor: 'pointer', marginTop: theme.spacing.sm,
            }}
          >
            {t('common.continue')}
          </button>
        </div>
      )}

      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          <RoleSelectionScreen selectedRole={role ?? undefined} onSelect={setRole} />
          {errors.role && <p style={{ color: theme.colors.error, fontSize: theme.typography.label }}>{errors.role}</p>}

          {submitError && (
            <div style={{ backgroundColor: theme.colors.rejectedBg, color: theme.colors.error, padding: '12px', borderRadius: theme.borderRadius.button, fontSize: theme.typography.label }}>
              {submitError}
            </div>
          )}

          <div style={{ display: 'flex', gap: theme.spacing.sm, marginTop: theme.spacing.sm }}>
            <button
              onClick={() => setStep(1)}
              style={{
                flex: 1, height: '48px', backgroundColor: 'transparent',
                color: theme.colors.primary, border: `1.5px solid ${theme.colors.primary}`,
                borderRadius: theme.borderRadius.button, fontSize: theme.typography.body, fontWeight: 600, cursor: 'pointer',
              }}
            >
              {t('common.back')}
            </button>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              style={{
                flex: 2, height: '48px', backgroundColor: isLoading ? '#A5D6A7' : theme.colors.primary,
                color: '#FFFFFF', border: 'none', borderRadius: theme.borderRadius.button,
                fontSize: theme.typography.body, fontWeight: 600, cursor: isLoading ? 'default' : 'pointer',
              }}
            >
              {isLoading ? t('common.loading') : t('auth.signup')}
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => navigate('/login')}
        style={{ background: 'none', border: 'none', color: theme.colors.textSecondary, cursor: 'pointer', fontSize: theme.typography.label, marginTop: theme.spacing.lg, textAlign: 'center' }}
      >
        {t('auth.haveAccount')}
      </button>
    </div>
  );
}
