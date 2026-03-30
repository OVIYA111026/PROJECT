import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import AppTextInput from '../components/AppTextInput';
import SkillChip from '../components/SkillChip';
import { theme } from '../theme';

const ALL_SKILLS = ['Teaching', 'Cooking', 'Medical', 'Sports', 'Music', 'Art', 'Counseling', 'IT', 'Driving', 'Other'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SLOTS = ['morning', 'afternoon', 'evening'];

type Availability = Record<string, Record<string, boolean>>;

export default function VolunteerProfileSetupScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [skillsError, setSkillsError] = useState('');
  const [availability, setAvailability] = useState<Availability>(() => {
    const init: Availability = {};
    DAYS.forEach((d) => { init[d] = {}; SLOTS.forEach((s) => { init[d][s] = false; }); });
    return init;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const toggleSkill = (skill: string) => {
    setSkills((prev) => prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]);
  };

  const toggleSlot = (day: string, slot: string) => {
    setAvailability((prev) => ({
      ...prev,
      [day]: { ...prev[day], [slot]: !prev[day][slot] },
    }));
  };

  const handleNext = () => {
    if (step === 1) {
      if (!name.trim()) { setNameError('Full name is required'); return; }
      setNameError('');
    }
    if (step === 2) {
      if (skills.length === 0) { setSkillsError('Select at least one skill'); return; }
      setSkillsError('');
    }
    setStep((s) => s + 1);
  };

  const handleAllowLocation = () => {
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setLocationError('Could not get location. Please try again.'),
    );
  };

  const handleComplete = async (skipLocation = false) => {
    setIsLoading(true);
    try {
      await apiClient.put('/profile/volunteer', {
        name,
        skills,
        availability,
        ...(coords && !skipLocation ? { location: coords } : {}),
      });
      navigate('/volunteer/dashboard');
    } catch {
      setLocationError(t('common.error'));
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
    paddingBottom: '80px',
  };

  return (
    <div style={containerStyle}>
      {/* Progress */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: theme.spacing.lg }}>
        {[1, 2, 3, 4].map((s) => (
          <div key={s} style={{ flex: 1, height: '4px', borderRadius: '2px', backgroundColor: s <= step ? theme.colors.primary : '#E0E0E0' }} />
        ))}
      </div>
      <p style={{ color: theme.colors.textSecondary, fontSize: theme.typography.label, marginBottom: theme.spacing.md }}>
        Step {step} of 4
      </p>

      {step === 1 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          <h2 style={{ margin: 0, color: theme.colors.textPrimary }}>What's your name?</h2>
          <AppTextInput label="Full Name" value={name} onChange={setName} error={nameError} placeholder="Your name" />
          <button onClick={handleNext} style={btnStyle}>{t('common.next')}</button>
        </div>
      )}

      {step === 2 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          <h2 style={{ margin: 0, color: theme.colors.textPrimary }}>Your Skills</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {ALL_SKILLS.map((skill) => (
              <SkillChip key={skill} label={t(`skills.${skill}`)} selected={skills.includes(skill)} onToggle={() => toggleSkill(skill)} />
            ))}
          </div>
          {skillsError && <p style={{ color: theme.colors.error, fontSize: theme.typography.label, margin: 0 }}>{skillsError}</p>}
          <div style={{ display: 'flex', gap: theme.spacing.sm }}>
            <button onClick={() => setStep(1)} style={outlineBtnStyle}>{t('common.back')}</button>
            <button onClick={handleNext} style={{ ...btnStyle, flex: 2 }}>{t('common.next')}</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          <h2 style={{ margin: 0, color: theme.colors.textPrimary }}>Availability</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ padding: '8px', textAlign: 'left', fontSize: theme.typography.label, color: theme.colors.textSecondary }}></th>
                  {SLOTS.map((slot) => (
                    <th key={slot} style={{ padding: '8px', fontSize: theme.typography.label, color: theme.colors.textSecondary, textAlign: 'center' }}>
                      {t(`timeSlots.${slot}`)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DAYS.map((day) => (
                  <tr key={day}>
                    <td style={{ padding: '8px', fontSize: theme.typography.label, fontWeight: 600, color: theme.colors.textPrimary }}>{t(`days.${day}`)}</td>
                    {SLOTS.map((slot) => {
                      const active = availability[day][slot];
                      return (
                        <td key={slot} style={{ padding: '4px', textAlign: 'center' }}>
                          <button
                            onClick={() => toggleSlot(day, slot)}
                            style={{
                              width: '40px', height: '40px', borderRadius: '8px',
                              border: `1.5px solid ${active ? theme.colors.primary : '#E0E0E0'}`,
                              backgroundColor: active ? theme.colors.primary : 'transparent',
                              cursor: 'pointer',
                            }}
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={{ display: 'flex', gap: theme.spacing.sm }}>
            <button onClick={() => setStep(2)} style={outlineBtnStyle}>{t('common.back')}</button>
            <button onClick={handleNext} style={{ ...btnStyle, flex: 2 }}>{t('common.next')}</button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
          <h2 style={{ margin: 0, color: theme.colors.textPrimary }}>Your Location</h2>
          <p style={{ color: theme.colors.textSecondary, fontSize: theme.typography.label, margin: 0 }}>
            Allow location to see nearby opportunities.
          </p>
          {coords && (
            <p style={{ color: theme.colors.primary, fontSize: theme.typography.label, margin: 0 }}>
              ✅ Location captured
            </p>
          )}
          {locationError && <p style={{ color: theme.colors.error, fontSize: theme.typography.label, margin: 0 }}>{locationError}</p>}
          <button onClick={handleAllowLocation} style={outlineBtnStyle}>📍 Allow Location</button>
          <button onClick={() => handleComplete(false)} disabled={isLoading} style={btnStyle}>
            {isLoading ? t('common.loading') : 'Complete Setup'}
          </button>
          <button onClick={() => handleComplete(true)} style={{ background: 'none', border: 'none', color: theme.colors.textSecondary, cursor: 'pointer', fontSize: theme.typography.label, textAlign: 'center' }}>
            Skip for Now
          </button>
        </div>
      )}
    </div>
  );
}

const btnStyle: React.CSSProperties = {
  flex: 1,
  height: '48px',
  backgroundColor: theme.colors.primary,
  color: '#FFFFFF',
  border: 'none',
  borderRadius: theme.borderRadius.button,
  fontSize: theme.typography.body,
  fontWeight: 600,
  cursor: 'pointer',
};

const outlineBtnStyle: React.CSSProperties = {
  flex: 1,
  height: '48px',
  backgroundColor: 'transparent',
  color: theme.colors.primary,
  border: `1.5px solid ${theme.colors.primary}`,
  borderRadius: theme.borderRadius.button,
  fontSize: theme.typography.body,
  fontWeight: 600,
  cursor: 'pointer',
};
