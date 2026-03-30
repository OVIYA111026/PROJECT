import { theme } from '../theme';

type Status = 'pending' | 'approved' | 'rejected' | 'expired' | 'closed';

interface StatusBadgeProps {
  status: Status;
}

const statusStyles: Record<Status, { bg: string; color: string }> = {
  pending: { bg: theme.colors.pendingBg, color: theme.colors.pendingText },
  approved: { bg: theme.colors.approvedBg, color: theme.colors.approvedText },
  rejected: { bg: theme.colors.rejectedBg, color: theme.colors.rejectedText },
  expired: { bg: theme.colors.closedBg, color: theme.colors.closedText },
  closed: { bg: theme.colors.closedBg, color: theme.colors.closedText },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const { bg, color } = statusStyles[status];
  return (
    <span
      style={{
        backgroundColor: bg,
        color,
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: theme.typography.label,
        fontWeight: 600,
        display: 'inline-block',
        textTransform: 'capitalize',
      }}
    >
      {status}
    </span>
  );
}
