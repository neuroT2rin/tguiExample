import React from 'react';
import { ArrowUpRight, Github, UiMark } from './Icons';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand" href="#top" aria-label="Наверх">
              <span className="brand-mark">
                <UiMark size={18} />
              </span>
              <span className="brand-word">tgui</span>
              <span className="brand-sub">showcase</span>
            </a>
            <p>
              Неофициальный демо-проект. Не связан с Telegram Messenger Inc.
              и не одобрен им. Telegram UI Kit — сторонняя open-source
              библиотека.
            </p>
          </div>

          <div className="footer-nav">
            <div>
              <span>Разделы</span>
              <a href="#components">Компоненты</a>
              <a href="#scenarios">Сценарии</a>
              <a href="#theming">Темизация</a>
            </div>
            <div>
              <span>Ресурсы</span>
              <a href="https://github.com/telegram-mini-apps-dev/TelegramUI" target="_blank" rel="noreferrer">
                GitHub
                <ArrowUpRight size={13} />
              </a>
              <a href="https://github.com/telegram-mini-apps-dev/TelegramUI#readme" target="_blank" rel="noreferrer">
                Документация
                <ArrowUpRight size={13} />
              </a>
              <a href="https://www.npmjs.com/package/@telegram-apps/telegram-ui" target="_blank" rel="noreferrer">
                npm
                <ArrowUpRight size={13} />
              </a>
              <a href="./THIRD_PARTY_NOTICES.txt">Лицензии</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 tgui showcase. Собрано на React 18.</span>
          <span className="footer-made">
            <Github size={14} />
            Open-source demo
            <span className="footer-dot" />
            Telegram UI Kit 2.1.13
          </span>
        </div>
      </div>
    </footer>
  );
}
