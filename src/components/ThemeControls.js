import React, { memo } from 'react';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import './ThemeControls.css';

function ThemeControls() {
  const { theme, systemTheme, userPreference, isFollowingSystem, resetToSystem } = useTheme();

  return (
    <section className="controls-panel" aria-label="Theme controls">
      <div className="controls-panel__header">
        <h2 className="controls-panel__title">Theme Controls</h2>
        <ThemeToggle />
      </div>

      <div className="controls-panel__stats">
        <Stat label="Current Theme" value={theme} highlight />
        <Stat
          label="Stored Preference"
          value={userPreference ?? '—'}
          note={isFollowingSystem ? 'following system' : null}
        />
        <Stat label="System Preference" value={systemTheme} />
      </div>

      <div className="controls-panel__actions">
        <button
          className="btn btn--secondary"
          onClick={resetToSystem}
          disabled={isFollowingSystem}
          aria-label="Reset to system theme preference"
        >
          <ResetIcon /> Reset to System
        </button>

        <span className={`badge ${theme === 'dark' ? 'badge--dark' : 'badge--light'}`}>
          {theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </span>
      </div>
    </section>
  );
}


const Stat = memo(({ label, value, highlight, note }) => (
  <div className="stat">
    <span className="stat__label">{label}</span>
    <span className={`stat__value ${highlight ? 'stat__value--highlight' : ''}`}>
      {value}
    </span>
    {note && <span className="stat__note">{note}</span>}
  </div>
));

const ResetIcon = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="1 4 1 10 7 10" />
    <path d="M3.51 15a9 9 0 1 0 .49-4.95" />
  </svg>
);

export default memo(ThemeControls);
