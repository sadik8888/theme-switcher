import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import ThemeControls from './components/ThemeControls';
import DemoCard from './components/DemoCard';
import './styles/theme.css';
import './App.css';

const DEMO_CARDS = [
  {
    id: 'perf',
    title: 'Optimized Performance',
    description:
      'React.memo() and useMemo() prevent unnecessary re-renders. Only theme-dependent components update on toggle.',
    badge: 'React.memo',
  },
  {
    id: 'detect',
    title: 'System Preference Detection',
    description:
      'Detects OS-level dark/light preference on load and listens for real-time changes via matchMedia.',
    badge: 'matchMedia',
  },
  {
    id: 'persist',
    title: 'Persistent Storage',
    description:
      'User preference is saved to localStorage and restored on reload, overriding system defaults.',
    badge: 'localStorage',
  },
  {
    id: 'transition',
    title: 'Smooth Transitions',
    description:
      'CSS variable–based theming provides silky transitions between modes without any layout shift.',
    badge: 'CSS vars',
  },
  {
    id: 'context',
    title: 'Context API Pattern',
    description:
      'Clean separation: ThemeProvider owns state, useTheme() hook exposes it, components stay pure.',
    badge: 'Context API',
  },
  {
    id: 'a11y',
    title: 'Accessibility',
    description:
      'Toggle uses role="switch", aria-checked, and keyboard navigation. Reduced-motion respected via CSS.',
    badge: 'ARIA',
  },
];

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <header className="app__header">
          <h1 className="app__title">Theme Switcher</h1>
          <p className="app__subtitle">
            Global theming with Context API, system preference detection, and optimized re-renders
          </p>
        </header>

        <main className="app__main">
          <ThemeControls />

          <section aria-label="Demo components" className="demo-section">
            <h2 className="demo-section__title">Demo Components</h2>
            <div className="demo-grid">
              {DEMO_CARDS.map((card) => (
                <DemoCard
                  key={card.id}
                  title={card.title}
                  description={card.description}
                  badge={card.badge}
                />
              ))}
            </div>
          </section>
        </main>

        <footer className="app__footer">
          <p>Built with React Context API · Theme persists across sessions</p>
        </footer>
      </div>
    </ThemeProvider>
  );
}

export default App;
