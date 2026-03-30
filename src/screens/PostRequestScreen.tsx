import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import AppTextInput from '../components/AppTextInput';
import SkillChip from '../components/SkillChip';
import BottomNavBar from '../components/BottomNavBar';
import { theme } from '../theme';

const ALL_SKILLS = ['Teaching', 'Cooking', 'Medical', 'Sports', 'Music', 'Art', 'Counseling', 'IT', 'Driving', 'Other'];

export default function PostRequestScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [scheduledAt, setScheduledAt] = useState('');
  const [maxVolunteers, setMaxVolunteers] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const toggleSkill = (skill: string) => {
    setSkills((prev) => prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]);
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!title.trim()) errs.title = 'Title is required';
    if (skills.length === 0) errs.skills = 'Select at least one skill';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) setStep(2);
  };

  const handleSubmit = async () => {
    const errs: Record<string, string> = {};
    if (!scheduledAt) errs.scheduledAt = 'Date & time is required';
    if (!maxVolunteers || Number(maxVolunteers) < 1) errs.maxVolunteers = 'Enter a valid number';
    if (!expiresAt) errs.expiresAt = 'Expiry date is required';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setIsLoading(true);
    try {
      await apiClient.post('/requests', {
        title,
        description,
        requiredSkills: skills,
        scheduledAt,
        maxVolunteers: Number(maxVolunteers),
        expiresAt,
      });
      setSuccess(true);
      setTimeout(() => navigate('/orphanage/dashboard'), 1500);
    } catch {
      setErrors({ submit: t('common.error') });
    } finally {
      setIsLoading(false);
    }
  };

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
    <div style={{
      maxWidth: '428px', margin: '0 auto', minHeight: '100vh',
      backgroundColor: theme.colors.background, paddingBottom: '72px',
    }} data-testid="post-request-screen">
      <div style={{ padding: theme.spacing.lg }}>
        <h1 style={{ margin: 0, fontSize: '22px', color: theme.colors.textPrimary }}>{t('requests.postRequest')}</h1>
        <p style={{ color: theme.colors.textSecondary, fontSize: theme.typography.label, margin: '4px 0 0' }}>Step {step} of 2</p>
      </div>

      {success && (
        <div style={{
          margin: `0 ${theme.spacing.lg}`, padding: '12px', backgroundColor: theme.colors.approvedBg,
          color: theme.colors.primary, borderRadius: theme.borderRadius.button, fontWeight: 600,
        }}>
          ✅ {t('requests.postSuccess')}
        </div>
      )}

      <div style={{ padding: `0 ${theme.spacing.lg}`, display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
        {step === 1 && (
          <>
            <AppTextInput label={t('requests.title')} value={title} onChange={setTitle} error={errors.title} placeholder="e.g. Weekend Teaching Session" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: theme.typography.label, fontWeight: 500, color: theme.colors.textPrimary }}>{t('requests.description')}</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value.slice(0, 300))}
                placeholder="Describe what volunteers will do..."
                rows={4}
                style={{
                  padding: '12px', border: '1.5px solid #BDBDBD', borderRadius: theme.borderRadius.button,
                  fontSize: theme.typography.body, color: theme.colors.textPrimary, resize: 'none', fontFamily: 'inherit',
                }}
              />
              <p style={{ textAlign: 'right', fontSize: '12px', color: theme.colors.textSecondary, margin: 0 }}>{description.length}/300</p>
            </div>
            <div>
              <label style={{ fontSize: theme.typography.label, fontWeight: 500, color: theme.colors.textPrimary, display: 'block', marginBottom: '8px' }}>
                {t('requests.requiredSkills')}
              </label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {ALL_SKILLS.map((skill) => (
                  <SkillChip key={skill} label={t(`skills.${skill}`)} selected={skills.includes(skill)} onToggle={() => toggleSkill(skill)} />
                ))}
              </div>
              {errors.skills && <p style={{ color: theme.colors.error, fontSize: theme.typography.label, margin: '4px 0 0' }}>{errors.skills}</p>}
            </div>
            <button onClick={handleNext} style={btnStyle}>{t('common.next')}</button>
          </>
        )}

        {step === 2 && (
          <>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: theme.typography.label, fontWeight: 500, color: theme.colors.textPrimary }}>{t('requests.dateTime')}</label>
              <input
                type="datetime-local"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                style={inputStyle}
              />
              {errors.scheduledAt && <p style={{ color: theme.colors.error, fontSize: theme.typography.label, margin: '4px 0 0' }}>{errors.scheduledAt}</p>}
            </div>
            <AppTextInput label={t('requests.maxVolunteers')} value={maxVolunteers} onChange={setMaxVolunteers} type="number" error={errors.maxVolunteers} placeholder="e.g. 5" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: theme.typography.label, fontWeight: 500, color: theme.colors.textPrimary }}>{t('requests.expiryDate')}</label>
              <input
                type="date"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                style={inputStyle}
              />
              {errors.expiresAt && <p style={{ color: theme.colors.error, fontSize: theme.typography.label, margin: '4px 0 0' }}>{errors.expiresAt}</p>}
            </div>
            {errors.submit && <p style={{ color: theme.colors.error, fontSize: theme.typography.label }}>{errors.submit}</p>}
            <div style={{ display: 'flex', gap: theme.spacing.sm }}>
              <button onClick={() => setStep(1)} style={outlineBtnStyle}>{t('common.back')}</button>
              <button onClick={handleSubmit} disabled={isLoading} style={{ ...btnStyle, flex: 2 }}>
                {isLoading ? t('common.loading') : t('requests.postRequest')}
              </button>
            </div>
          </>
        )}
      </div>

      <BottomNavBar role="orphanage_admin" activeTab="post" onTabChange={handleTabChange} />
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  flex: 1, height: '48px', backgroundColor: theme.colors.primary,
  color: '#FFFFFF', border: 'none', borderRadius: theme.borderRadius.button,
  fontSize: theme.typography.body, fontWeight: 600, cursor: 'pointer',
};

const outlineBtnStyle: React.CSSProperties = {
  flex: 1, height: '48px', backgroundColor: 'transparent', color: theme.colors.primary,
  border: `1.5px solid ${theme.colors.primary}`, borderRadius: theme.borderRadius.button,
  fontSize: theme.typography.body, fontWeight: 600, cursor: 'pointer',
};

const inputStyle: React.CSSProperties = {
  width: '100%', minHeight: '48px', padding: '0 12px', border: '1.5px solid #BDBDBD',
  borderRadius: theme.borderRadius.button, fontSize: theme.typography.body,
  color: theme.colors.textPrimary, backgroundColor: theme.colors.surface, boxSizing: 'border-box',
};
