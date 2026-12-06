import React, { useState } from 'react';
import { Badge } from '@telegram-apps/telegram-ui';
import CodeBlock from './CodeBlock';
import { ArrowUpRight, Check, Code, Copy, ExternalLink, Github, Package } from './Icons';
import { copyToClipboard } from '../utils';

const managers = {
  npm: 'npm i @telegram-apps/telegram-ui',
  pnpm: 'pnpm add @telegram-apps/telegram-ui',
  yarn: 'yarn add @telegram-apps/telegram-ui',
};

const starterCode = `import { AppRoot, Button, Cell, List } from '@telegram-apps/telegram-ui';
import '@telegram-apps/telegram-ui/dist/styles.css';

export function MiniApp() {
  return (
    <AppRoot appearance="dark" platform="ios">
      <List>
        <Cell subtitle="Компоненты уже внутри">
          Привет, Telegram
        </Cell>
      </List>
      <Button size="l" stretched>
        Продолжить
      </Button>
    </AppRoot>
  );
}`;

export default function Install() {
  const [manager, setManager] = useState('npm');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(managers[manager]);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="install-section" id="install">
      <div className="container">
        <div className="install-panel" data-reveal>
          <div aria-hidden="true" className="install-orbit install-orbit--one" />
          <div aria-hidden="true" className="install-orbit install-orbit--two" />
          <div aria-hidden="true" className="install-grid" />

          <div className="install-copy">
            <div className="eyebrow eyebrow--dark">
              <span className="eyebrow-index">04</span>
              Установка
            </div>
            <h2>
              Одна строка
              <br />
              до Telegram-<span>интерфейса.</span>
            </h2>
            <p>
              React 18, TypeScript-типы и CSS-переменные — внутри одного пакета.
              Без темы, без дизайн-системы с нуля и без борьбы с нативными
              контролами.
            </p>

            <div className="package-manager">
              <div className="package-tabs" role="tablist" aria-label="Пакетный менеджер">
                {Object.keys(managers).map((key) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={manager === key}
                    className={manager === key ? 'is-active' : ''}
                    onClick={() => setManager(key)}
                  >
                    {key}
                  </button>
                ))}
              </div>
              <div className="install-command">
                <span className="install-command-prompt">$</span>
                <code>{managers[manager]}</code>
                <button
                  className={`install-command-copy${copied ? ' is-copied' : ''}`}
                  type="button"
                  onClick={handleCopy}
                  aria-label="Скопировать команду"
                >
                  {copied ? <Check size={17} /> : <Copy size={17} />}
                  <span>{copied ? 'Скопировано' : 'Копировать'}</span>
                </button>
              </div>
            </div>

            <div className="install-meta">
              <span className="install-meta-item">
                <Package size={15} />
                MIT license
              </span>
              <span className="install-meta-item">
                <Code size={15} />
                React 18.2+
              </span>
              <span className="install-meta-item">
                <Check size={15} />
                TypeScript
              </span>
            </div>

            <div className="install-links">
              <a href="https://github.com/telegram-mini-apps-dev/TelegramUI" target="_blank" rel="noreferrer">
                <Github size={17} />
                GitHub
                <ArrowUpRight size={14} />
              </a>
              <a href="https://github.com/telegram-mini-apps-dev/TelegramUI#readme" target="_blank" rel="noreferrer">
                Документация
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="install-visual">
            <div className="install-code-window">
              <div className="install-code-head">
                <span className="install-code-dots"><i /><i /><i /></span>
                <span>MiniApp.jsx</span>
                <Badge mode="secondary">React</Badge>
              </div>
              <CodeBlock code={starterCode} filename="MiniApp.jsx" label="JSX" />
            </div>
            <div className="install-float-card">
              <span className="install-float-icon"><Package size={19} /></span>
              <div>
                <strong>@telegram-apps/telegram-ui</strong>
                <span>2.1.13 · latest</span>
              </div>
              <span className="install-float-badge">npm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
