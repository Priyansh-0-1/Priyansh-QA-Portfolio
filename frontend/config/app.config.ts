// ── App Configuration ──────────────────────────────────────────────────
// All environment variables and app-wide settings are managed here.
// Never hard-code keys or URLs outside this file.

const getApiBaseUrl = () => {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  if (typeof window !== 'undefined') {
    // If accessed over LAN (e.g. 192.168.1.100), point to that same host on port 5000
    return `${window.location.protocol}//${window.location.hostname}:5000`;
  }
  return 'http://localhost:5000';
};

export const AppConfig = {
  // Backend API base URL (set in .env.local)
  apiBaseUrl: getApiBaseUrl(),

  // App metadata
  app: {
    name: 'Priyansh Liya | QA Engineer',
    description:
      'Computer Engineering graduate turned QA Engineer. I understand how software is built, so I know exactly where it breaks.',
    author: 'Priyansh Liya',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'puliya001@gmail.com',
  },

  // Google reCAPTCHA v3
  recaptcha: {
    siteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '',
    // Set to false to skip reCAPTCHA during local development
    enabled: process.env.NEXT_PUBLIC_RECAPTCHA_ENABLED !== 'false',
  },

  // Admin portal
  admin: {
    loginPath: '/qaportfolioadmin/login',
    dashboardPath: '/qaportfolioadmin/dashboard',
    // JWT stored in localStorage under this key
    tokenKey: 'qa_portfolio_admin_token',
  },

  // Scroll animation observer threshold
  animation: {
    observerThreshold: 0.15,
  },
} as const;
