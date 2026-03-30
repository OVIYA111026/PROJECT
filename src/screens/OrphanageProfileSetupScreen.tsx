import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import AppTextInput from '../components/AppTextInput';
import { theme } from '../theme';

export default function OrphanageProfileSetupScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [orgName, setOrgName] = useState('');
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');
  const [description, setDescription] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!orgName.trim()) errs.orgName = 'Orphanage name is required';
    if (!address.trim()) errs.address = 'Address is required';
    if (!contact.trim()) errs.contact = 'Contact is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async () => {
    setSubmitError('');
    setIsLoading(true);
    try {
      await apiClient.put('/profile/orphanage', {
        name: orgName,
        address,
        contact,
        description,
        logoUrl,
      });
      navigate('/orphanage/dashboard');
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
    padding: theme.spacing.lg,
    boxSizing: 'border-box',
  };

  return (
    <div style={containerStyle}>
      {/* Progress */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: theme.spacing.lg }}>
        {[1, 2].map((s) => (
          <div key={s} style={{ flex: 1, height: '4px', borderRadius: '2px', backgroundColor: s <= step ? theme.colors.primary : '#E0E0E0' }} />
        ))}
      </div>
      <p style={{ color: theme.colors.textSecondary, fontSize: theme.typography.label, marginBottom: theme.spacing.md }}>
        Step {step} of 2
      </p>

      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          <h2 style={{ margin: 0, color: theme.colors.textPrimary }}>Orphanage Details</h2>
          <AppTextInput label={t('profile.orphanageName')} value={orgName} onChange={setOrgName} error={errors.orgName} placeholder="Name of your orphanage" />
          <AppTextInput label={t('profile.address')} value={address} onChange={setAddress} error={errors.address} placeholder="Full address" />
          <AppTextInput label={t('profile.contact')} value={contact} onChange={setContact} error={errors.contact} placeholder="Phone or email" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <label style={{ fontSize: theme.typography.label, fontWeight: 500, color: theme.colors.textPrimary }}>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value.slice(0, 200))}
              placeholder="Tell volunteers about your orphanage..."
              rows={4}
              style={{
                padding: '12px', border: '1.5px solid #BDBDBD', borderRadius: theme.borderRadius.button,
                fontSize: theme.typography.body, color: theme.colors.textPrimary, resize: 'none',
                fontFamily: 'inherit',
              }}
            />
            <p style={{ textAlign: 'right', fontSize: '12px', color: theme.colors.textSecondary, margin: 0 }}>
              {description.length}/200
            </p>
          </div>
          <button
            onClick={handleNext}
            style={{
              width: '100%', height: '48px', backgroundColor: theme.colors.primary,
              color: '#FFFFFF', border: 'none', borderRadius: theme.borderRadius.button,
              fontSize: theme.typography.body, fontWeight: 600, cursor: 'pointer',
            }}
          >
            {t('common.next')}
          </button>
        </div>
      )}

      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          <h2 style={{ margin: 0, color: theme.colors.textPrimary }}>Logo</h2>
          <AppTextInput label="Logo URL" value={logoUrl} onChange={setLogoUrl} placeholder="https://example.com/logo.png" />
          {logoUrl && (
            <img src={logoUrl} alt="Logo preview" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
          )}
          {submitError && (
            <div style={{ backgroundColor: theme.colors.rejectedBg, color: theme.colors.error, padding: '12px', borderRadius: theme.borderRadius.button, fontSize: theme.typography.label }}>
              {submitError}
            </div>
          )}
          <div style={{ display: 'flex', gap: theme.spacing.sm }}>
            <button
              onClick={() => setStep(1)}
              style={{
                flex: 1, height: '48px', backgroundColor: 'transparent', color: theme.colors.primary,
                border: `1.5px solid ${theme.colors.primary}`, borderRadius: theme.borderRadius.button,
                fontSize: theme.typography.body, fontWeight: 600, cursor: 'pointer',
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
              {isLoading ? t('common.loading') : 'Complete Setup'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
