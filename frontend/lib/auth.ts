// ── Auth helpers (client-side only) ───────────────────────────────────
// The admin JWT itself lives in an HttpOnly cookie set by the backend, so
// JavaScript on this origin can neither read nor steal it. The readable
// `qa_auth` marker cookie (set alongside) is only a UX hint for the admin
// layout guard — the backend still verifies the real token on every request.

const AUTH_MARKER_COOKIE = 'qa_auth';

export const AuthService = {
  /**
   * No-op kept for call-site compatibility: the backend sets the session
   * cookie on login, so there is no token for the client to store.
   */
  setToken(_token: string): void {
    // Intentionally empty — see note above.
  },

  /**
   * The token is never exposed to client JS anymore.
   */
  getToken(): string | null {
    return null;
  },

  /**
   * Clear the readable marker cookie and any legacy localStorage token.
   * Callers should also POST /api/auth/logout to clear the HttpOnly cookie.
   */
  clearToken(): void {
    if (typeof window !== 'undefined') {
      document.cookie = `${AUTH_MARKER_COOKIE}=; Max-Age=0; path=/`;
      localStorage.removeItem('qa_portfolio_admin_token');
    }
  },

  /**
   * UX-only check used by the admin layout guard: is the logged-in marker
   * cookie present? Real enforcement happens server-side on every API call.
   */
  isAuthenticated(): boolean {
    if (typeof document === 'undefined') return false;
    return document.cookie
      .split(';')
      .some((c) => c.trim().startsWith(`${AUTH_MARKER_COOKIE}=`));
  },
};
