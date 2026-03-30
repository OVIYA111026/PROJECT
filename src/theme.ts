/**
 * Design tokens for Volunteer Connect
 * Based on the design document specifications
 */
export const theme = {
  colors: {
    primary: '#2E7D32',       // green
    secondary: '#F57C00',     // orange
    background: '#FAFAFA',
    surface: '#FFFFFF',
    error: '#D32F2F',
    textPrimary: '#212121',
    textSecondary: '#757575',
    // Status badge colors
    pendingBg: '#FFF9C4',
    pendingText: '#F57F17',
    approvedBg: '#E8F5E9',
    approvedText: '#2E7D32',
    rejectedBg: '#FFEBEE',
    rejectedText: '#C62828',
    closedBg: '#F5F5F5',
    closedText: '#616161',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  borderRadius: {
    card: '12px',
    button: '8px',
    chip: '20px',
  },
  typography: {
    body: '16px',
    label: '14px',
    heading: '20px',
  },
  minTapTarget: '48px',
} as const;

export type Theme = typeof theme;
