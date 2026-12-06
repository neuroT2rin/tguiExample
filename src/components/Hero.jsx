import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Sparkles, Star } from './Icons';
import PhonePreview from './PhonePreview';
import { copyToClipboard } from '../utils';

const INSTALL_COMMAND = 'npm i @telegram-apps/telegram-ui';

export default function Hero({ theme }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(INSTALL_COMMAND);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="hero" id="top">
      <div aria-hidden="true" className="hero-grid-lines" />
      <div aria-hidden="true" className="hero-aurora hero-aurora--left" />
      <div aria-hidden="true" className="hero-aurora hero-aurora--right" />
      <div aria-hidden="true" className="hero-star hero-star--one">
        <Star size={14} />
      </div>
      <div aria-hidden="true" className="hero-star hero-star--two">
        <Sparkles size={18} />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow">
            <span className="eyebrow-dot" />
            React UI Kit
            <span className="eyebrow-sep" />
            <span className="eyebrow-muted">неофициальная витрина</span>
          </div>

          <h1 className="hero-title">
            Интерфейс Telegram
            <br />
            <span className="hero-title-mark">из коробки.</span>
          </h1>

          <p className="hero-lead">
            Готовые React-компоненты с характером Telegram: ячейки, формы, шторки,
            сегменты и тёмная тема. Меньше пиксель-пушкинга — больше продукта.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#components">
              <span>Покрутить компоненты</span>
              <span className="button-primary-icon">
                <ArrowRight size={18} />
              </span>
            </a>
            <button
              className={`install-pill${copied ? ' is-copied' : ''}`}
              type="button"
              onClick={handleCopy}
              aria-label="Скопировать команду установки"
            >
              <span className="install-pill-prompt">$</span>
              <code>{INSTALL_COMMAND}</code>
              <span className="install-pill-icon">
                {copied ? <Check size={15} /> : <Copy size={15} />}
              </span>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Команда скопирована' : ''}
              </span>
            </button>
          </div>

          <dl className="hero-stats">
            <div>
              <dt>40+</dt>
              <dd>компонентов</dd>
            </div>
            <div>
              <dt>2</dt>
              <dd>темы</dd>
            </div>
            <div>
              <dt>3</dt>
              <dd>платформы</dd>
            </div>
            <div className="hero-stats-note">
              <span className="status-dot" />
              iOS · Android · Web
            </div>
          </dl>
        </div>

        <div className="hero-visual">
          <div className="hero-visual-label">
            <span>live preview</span>
            <span>01 / 04</span>
          </div>
          <PhonePreview theme={theme} />
        </div>
      </div>

      <div className="hero-bottom container">
        <a className="scroll-cue" href="#components">
          <span className="scroll-cue-line" />
          Листайте — внутри живые компоненты
        </a>
        <span className="hero-bottom-version">React 18 · TypeScript · CSS variables</span>
      </div>
    </section>
  );
}
