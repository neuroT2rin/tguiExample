import React, { useEffect, useState } from 'react';
import { AppRoot, Snackbar } from '@telegram-apps/telegram-ui';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Showcase from './components/Showcase';
import Scenarios from './components/Scenarios';
import Install from './components/Install';
import Footer from './components/Footer';
import { CheckCircle } from './components/Icons';
import { ACCENTS, createRootStyle, getInitialTheme, THEMES } from './theme';

function getInitialAccent() {
  try {
    const stored = window.localStorage.getItem('tgui-showcase-accent');
    if (stored && ACCENTS[stored]) return stored;
  } catch {
    /* localStorage may be unavailable */
  }
  return 'blue';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [accent, setAccent] = useState(getInitialAccent);
  const [snackbar, setSnackbar] = useState(null);

  const showSnackbar = (title, description = '') => {
    setSnackbar({ title, description, id: Date.now() });
  };

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem('tgui-showcase-theme', theme);
      window.localStorage.setItem('tgui-showcase-accent', accent);
    } catch {
      /* ignore storage errors */
    }

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEMES[theme].page);
  }, [theme, accent]);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!elements.length) return undefined;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-revealed'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <AppRoot
      appearance={theme}
      className="site-root"
      platform="base"
      style={createRootStyle(theme, accent)}
    >
      <a className="skip-link" href="#components">
        Перейти к компонентам
      </a>

      <Header onToggleTheme={toggleTheme} theme={theme} />

      <main>
        <Hero theme={theme} />
        <Marquee />
        <Showcase onSnackbar={showSnackbar} />
        <Scenarios
          accent={accent}
          onAccentChange={setAccent}
          onSnackbar={showSnackbar}
          onToggleTheme={toggleTheme}
          theme={theme}
        />
        <Install />
      </main>

      <Footer />

      {snackbar ? (
        <Snackbar
          key={snackbar.id}
          after={<Snackbar.Button onClick={() => setSnackbar(null)}>Ок</Snackbar.Button>}
          before={
            <span className="snackbar-icon">
              <CheckCircle size={18} />
            </span>
          }
          className="showcase-snackbar"
          description={snackbar.description}
          duration={3600}
          onClose={() => setSnackbar(null)}
        >
          {snackbar.title}
        </Snackbar>
      ) : null}
    </AppRoot>
  );
}
