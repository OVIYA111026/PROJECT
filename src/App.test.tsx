import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';
import './i18n';

describe('App routing', () => {
  it('renders login screen at /login', () => {
    window.history.pushState({}, '', '/login');
    render(<App />);
    expect(screen.getByTestId('login-screen')).toBeInTheDocument();
  });

  it('redirects unauthenticated user to /login from protected route', () => {
    window.history.pushState({}, '', '/volunteer/dashboard');
    render(<App />);
    // Should redirect to login since not authenticated
    expect(screen.getByTestId('login-screen')).toBeInTheDocument();
  });
});
