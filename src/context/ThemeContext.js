/**
 * src/context/ThemeContext.js
 *
 * Provides a global theme context.
 * - Reads system preference via matchMedia on first load
 * - Persists user choice to localStorage
 * - Listens for OS-level theme changes (only when user hasn't overridden)
 * - Memoizes context value to prevent unnecessary re-renders
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';

// ── Storage key ──────────────────────────────────────────────────────────────
const STORAGE_KEY = 'theme-preference';

// ── Helpers (safe for SSR / non-browser envs) ────────────────────────────────
const isBrowser = typeof window !== 'undefined';

function getSystemTheme() {
  if (!isBrowser) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredTheme() {
  if (!isBrowser) return null;
  try {
    return localStorage.getItem(STORAGE_KEY); // 'light' | 'dark' | null
  } catch {
    return null;
  }
}

function saveTheme(theme) {
  if (!isBrowser) return;
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // localStorage blocked (private mode, storage full, etc.) — silently ignore
  }
}

function removeStoredTheme() {
  if (!isBrowser) return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

function applyThemeToDOM(theme) {
  if (!isBrowser) return;
  document.documentElement.setAttribute('data-theme', theme);
}

// ── Context ───────────────────────────────────────────────────────────────────
const ThemeContext = createContext(null);

// ── Provider ─────────────────────────────────────────────────────────────────
export function ThemeProvider({ children }) {
  // null means "following system" (no user override)
  const [userPreference, setUserPreference] = useState(() => getStoredTheme());
  const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

  // Resolved theme = user choice OR system preference
  const resolvedTheme = userPreference ?? systemTheme;

  // Apply theme class to <html> on every change
  useEffect(() => {
    applyThemeToDOM(resolvedTheme);
  }, [resolvedTheme]);

  // Listen for OS-level theme changes
  useEffect(() => {
    if (!isBrowser) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handler = (e) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
      // Only auto-switch if the user hasn't pinned a preference
      // (userPreference being null means "follow system")
    };

    // Modern browsers
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    }
    // Legacy fallback
    mediaQuery.addListener(handler);
    return () => mediaQuery.removeListener(handler);
  }, []);

  // ── Actions ────────────────────────────────────────────────────────────────

  /** Toggle between light / dark and persist the choice. */
  const toggleTheme = useCallback(() => {
    const next = resolvedTheme === 'light' ? 'dark' : 'light';
    setUserPreference(next);
    saveTheme(next);
  }, [resolvedTheme]);

  /** Explicitly set a theme and persist it. */
  const setTheme = useCallback((theme) => {
    if (theme !== 'light' && theme !== 'dark') return;
    setUserPreference(theme);
    saveTheme(theme);
  }, []);

  /** Clear user override — revert to OS preference. */
  const resetToSystem = useCallback(() => {
    setUserPreference(null);
    removeStoredTheme();
  }, []);

  // ── Memoized context value (prevents consumers re-rendering on unrelated state) ──
  const value = useMemo(
    () => ({
      theme: resolvedTheme,          // 'light' | 'dark'
      systemTheme,                   // current OS preference
      userPreference,                // null = following system
      isDark: resolvedTheme === 'dark',
      isFollowingSystem: userPreference === null,
      toggleTheme,
      setTheme,
      resetToSystem,
    }),
    [resolvedTheme, systemTheme, userPreference, toggleTheme, setTheme, resetToSystem]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// ── Custom hook ───────────────────────────────────────────────────────────────
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return ctx;
}

export default ThemeContext;
