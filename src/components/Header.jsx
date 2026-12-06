import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Close, Menu, Moon, Sun, UiMark } from './Icons';

const links = [
  { href: '#components', label: 'Компоненты' },
  { href: '#scenarios', label: 'Сценарии' },
  { href: '#theming', label: 'Темизация' },
  { href: '#install', label: 'Установка' },
];

export default function Header({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="tgui showcase — на главную">
            <span className="brand-mark">
              <UiMark size={19} />
            </span>
            <span className="brand-word">tgui</span>
            <span className="brand-divider" aria-hidden="true" />
            <span className="brand-sub">showcase</span>
          </a>

          <nav className="desktop-nav" aria-label="Основная навигация">
            {links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <span className="version-pill" title="Версия Telegram UI Kit">
              <span className="version-dot" />
              v2.1.13
            </span>
            <button
              className="icon-button theme-toggle"
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
              title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
            >
              <span className="theme-toggle-icon" key={theme}>
                {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
              </span>
            </button>
            <a className="header-cta" href="#playground">
              Открыть демо
              <ArrowUpRight size={16} />
            </a>
            <button
              className="icon-button mobile-menu-button"
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Открыть меню"
              aria-expanded={menuOpen}
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
        <div className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)} />
        <div className="mobile-menu-panel" role="dialog" aria-modal="true" aria-label="Меню сайта">
          <div className="mobile-menu-top">
            <span className="brand">
              <span className="brand-mark">
                <UiMark size={18} />
              </span>
              <span className="brand-word">tgui</span>
              <span className="brand-sub">showcase</span>
            </span>
            <button className="icon-button" type="button" onClick={() => setMenuOpen(false)} aria-label="Закрыть меню">
              <Close size={22} />
            </button>
          </div>
          <nav className="mobile-nav" aria-label="Мобильная навигация">
            {links.map((link, index) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu-footer">
            <button className="mobile-theme-row" type="button" onClick={onToggleTheme}>
              <span>{theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}</span>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a className="mobile-menu-cta" href="#playground" onClick={() => setMenuOpen(false)}>
              Открыть демо
              <ArrowUpRight size={18} />
            </a>
            <p>React 18 · Telegram UI Kit 2.1.13</p>
          </div>
        </div>
      </div>
    </>
  );
}
