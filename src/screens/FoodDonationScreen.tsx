import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { apiClient } from '../api/client';
import { useDonationStore, DonationUnit, DonationMethod } from '../stores/donationStore';
import { useNotificationStore } from '../stores/notificationStore';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import BottomNavBar from '../components/BottomNavBar';
import AppTextInput from '../components/AppTextInput';
import { theme } from '../theme';

type Tab = 'form' | 'mine';

export default function FoodDonationScreen() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { donations, setDonations } = useDonationStore();
  const unreadCount = useNotificationStore((s) => s.unreadCount);

  const [activeTab, setActiveTab] = useState<Tab>('form');

  // Form state
  const [foodType, setFoodType] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState<DonationUnit>('kg');
  const [preferredDate, setPreferredDate] = useState('');
  const [method, setMethod] = useState<DonationMethod>('delivery');
  const [orphanageId, setOrphanageId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // My Donations state
  const [loadingDonations, setLoadingDonations] = useState(false);

  useEffect(() => {
    if (activeTab === 'mine') {
      fetchDonations();
    }
  }, [activeTab]);

  const fetchDonations = async () => {
    setLoadingDonations(true);
    try {
      const res = await apiClient.get('/donations/mine');
      setDonations(res.data.donations ?? res.data);
    } catch {
      // silently fail
    } finally {
      setLoadingDonations(false);
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!foodType.trim()) errs.foodType = 'Food type is required';
    if (!quantity || Number(quantity) <= 0) errs.quantity = 'Quantity must be greater than 0';
    if (!preferredDate) errs.preferredDate = 'Preferred date is required';
    if (!orphanageId.trim()) errs.orphanageId = 'Orphanage ID is required';
    return errs;
  };

  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      await apiClient.post('/donations', {
        foodType,
        quantity: Number(quantity),
        unit,
        preferredDate,
        method,
        orphanageId,
      });
      setSuccess(true);
      setFoodType('');
      setQuantity('');
      setUnit('kg');
      setPreferredDate('');
      setMethod('delivery');
      setOrphanageId('');
    } catch {
      setErrors({ submit: t('common.error') });
    } finally {
      setSubmitting(false);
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

  const unitOptions: DonationUnit[] = ['kg', 'items', 'litres'];

  return (
    <div
      style={{
        maxWidth: '428px',
        margin: '0 auto',
        minHeight: '100vh',
        backgroundColor: theme.colors.background,
        paddingBottom: '72px',
      }}
      data-testid="food-donation-screen"
    >
      {/* Header */}
      <div style={{ padding: theme.spacing.lg, paddingBottom: 0 }}>
        <h1 style={{ margin: 0, fontSize: '22px', color: theme.colors.textPrimary }}>
          {t('donations.submitDonation')}
        </h1>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          borderBottom: `2px solid #E0E0E0`,
          margin: `${theme.spacing.md} ${theme.spacing.lg} 0`,
        }}
      >
        {(['form', 'mine'] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => { setSuccess(false); setActiveTab(tab); }}
            style={{
              flex: 1,
              height: '44px',
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab ? `2px solid ${theme.colors.primary}` : '2px solid transparent',
              marginBottom: '-2px',
              cursor: 'pointer',
              fontSize: theme.typography.body,
              fontWeight: activeTab === tab ? 600 : 400,
              color: activeTab === tab ? theme.colors.primary : theme.colors.textSecondary,
            }}
          >
            {tab === 'form' ? t('donations.submitDonation') : t('donations.myDonations')}
          </button>
        ))}
      </div>

      <div style={{ padding: theme.spacing.lg }}>
        {activeTab === 'form' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
            {success && (
              <div
                style={{
                  backgroundColor: theme.colors.approvedBg,
                  color: theme.colors.approvedText,
                  padding: theme.spacing.md,
                  borderRadius: theme.borderRadius.card,
                  fontWeight: 600,
                  textAlign: 'center',
                }}
              >
                ✅ Donation submitted successfully!
              </div>
            )}

            <AppTextInput
              label={t('donations.foodType')}
              value={foodType}
              onChange={setFoodType}
              error={errors.foodType}
              placeholder="e.g. Rice, Bread"
            />

            <div style={{ display: 'flex', gap: theme.spacing.sm }}>
              <div style={{ flex: 1 }}>
                <AppTextInput
                  label={t('donations.quantity')}
                  value={quantity}
                  onChange={setQuantity}
                  error={errors.quantity}
                  type="number"
                  placeholder="0"
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label
                  style={{
                    fontSize: theme.typography.label,
                    fontWeight: 500,
                    color: theme.colors.textPrimary,
                  }}
                >
                  {t('donations.unit')}
                </label>
                <select
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as DonationUnit)}
                  style={{
                    minHeight: theme.minTapTarget,
                    padding: '0 12px',
                    border: '1.5px solid #BDBDBD',
                    borderRadius: theme.borderRadius.button,
                    fontSize: theme.typography.body,
                    color: theme.colors.textPrimary,
                    backgroundColor: theme.colors.surface,
                    cursor: 'pointer',
                  }}
                >
                  {unitOptions.map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label
                style={{
                  fontSize: theme.typography.label,
                  fontWeight: 500,
                  color: theme.colors.textPrimary,
                }}
              >
                {t('donations.preferredDate')}
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                style={{
                  minHeight: theme.minTapTarget,
                  padding: '0 12px',
                  border: `1.5px solid ${errors.preferredDate ? theme.colors.error : '#BDBDBD'}`,
                  borderRadius: theme.borderRadius.button,
                  fontSize: theme.typography.body,
                  color: theme.colors.textPrimary,
                  backgroundColor: theme.colors.surface,
                  boxSizing: 'border-box',
                  width: '100%',
                }}
              />
              {errors.preferredDate && (
                <span style={{ fontSize: '12px', color: theme.colors.error }}>{errors.preferredDate}</span>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label
                style={{
                  fontSize: theme.typography.label,
                  fontWeight: 500,
                  color: theme.colors.textPrimary,
                }}
              >
                {t('donations.deliveryMethod')}
              </label>
              <div style={{ display: 'flex', gap: theme.spacing.sm }}>
                {(['delivery', 'pickup'] as DonationMethod[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethod(m)}
                    style={{
                      flex: 1,
                      height: theme.minTapTarget,
                      border: `2px solid ${method === m ? theme.colors.primary : '#BDBDBD'}`,
                      borderRadius: theme.borderRadius.button,
                      backgroundColor: method === m ? theme.colors.approvedBg : theme.colors.surface,
                      color: method === m ? theme.colors.primary : theme.colors.textSecondary,
                      fontWeight: method === m ? 600 : 400,
                      fontSize: theme.typography.label,
                      cursor: 'pointer',
                    }}
                  >
                    {m === 'delivery' ? t('donations.iWillDeliver') : t('donations.pleasePickUp')}
                  </button>
                ))}
              </div>
            </div>

            <AppTextInput
              label="Orphanage ID"
              value={orphanageId}
              onChange={setOrphanageId}
              error={errors.orphanageId}
              placeholder="Enter orphanage ID"
            />

            {errors.submit && (
              <p style={{ color: theme.colors.error, margin: 0, fontSize: theme.typography.label }}>
                {errors.submit}
              </p>
            )}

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
              }}
            >
              {submitting ? t('common.loading') : t('donations.submitDonation')}
            </button>
          </div>
        )}

        {activeTab === 'mine' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: theme.spacing.md }}>
            {loadingDonations ? (
              <p style={{ color: theme.colors.textSecondary }}>{t('common.loading')}</p>
            ) : donations.length === 0 ? (
              <EmptyState message={t('donations.noDonations')} />
            ) : (
              donations.map((donation) => (
                <div
                  key={donation.id}
                  style={{
                    backgroundColor: theme.colors.surface,
                    borderRadius: theme.borderRadius.card,
                    padding: theme.spacing.md,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: theme.spacing.sm,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: theme.typography.body, color: theme.colors.textPrimary }}>
                        {donation.foodType}
                      </h3>
                      <p style={{ margin: '4px 0 0', fontSize: theme.typography.label, color: theme.colors.textSecondary }}>
                        {donation.quantity} {donation.unit}
                      </p>
                    </div>
                    <StatusBadge status={donation.status} />
                  </div>
                  <p style={{ margin: 0, fontSize: theme.typography.label, color: theme.colors.textSecondary }}>
                    📅 {new Date(donation.preferredDate).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      <BottomNavBar
        role="volunteer"
        activeTab="donations"
        onTabChange={handleTabChange}
        notificationBadge={unreadCount}
      />
    </div>
  );
}
