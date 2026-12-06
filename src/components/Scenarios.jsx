import React, { useState } from 'react';
import {
  Avatar,
  Badge,
  Banner,
  Button,
  Cell,
  Input,
  List,
  Modal,
  Progress,
  SegmentedControl,
  Select,
  Slider,
  Switch,
} from '@telegram-apps/telegram-ui';
import { ACCENTS } from '../theme';
import {
  ArrowRight,
  Bell,
  Check,
  CheckCircle,
  Close,
  Copy,
  MapPin,
  Moon,
  Palette,
  Send,
  Settings,
  Sparkles,
  Sun,
  Users,
} from './Icons';
import { copyToClipboard } from '../utils';

export default function Scenarios({ accent, onAccentChange, onSnackbar, onToggleTheme, theme }) {
  const [privateProfile, setPrivateProfile] = useState(true);
  const [online, setOnline] = useState(true);
  const [hiddenPhone, setHiddenPhone] = useState(false);
  const [radius, setRadius] = useState(12);
  const [name, setName] = useState('Александра Ким');
  const [city, setCity] = useState('moscow');
  const [saved, setSaved] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);

  const saveProfile = () => {
    setSaved(true);
    onSnackbar('Профиль обновлён', 'Изменения уже видны друзьям');
    window.setTimeout(() => setSaved(false), 2200);
  };

  const copyLink = async () => {
    const ok = await copyToClipboard('https://t.me/tgui_showcase/42');
    if (!ok) return;
    setLinkCopied(true);
    onSnackbar('Ссылка скопирована', 'Отправьте её в любой чат Telegram');
    window.setTimeout(() => setLinkCopied(false), 2000);
  };

  return (
    <section className="section scenarios-section" id="scenarios">
      <div className="container">
        <div className="section-heading section-heading--split" data-reveal>
          <div>
            <div className="eyebrow">
              <span className="eyebrow-index">03</span>
              Сценарии
            </div>
            <h2>
              Компоненты собираются
              <br />
              <span className="muted-strong">в целый продукт.</span>
            </h2>
          </div>
          <div className="section-heading-side">
            <p>
              Не просто набор кнопок. Ниже — типовые экраны мини-приложения:
              настройки профиля, публикация события и темизация. Всё живое.
            </p>
            <div className="section-note">
              <span className="status-dot" />
              Нажимайте, переключайте, сохраняйте
            </div>
          </div>
        </div>

        <div className="bento-grid">
          <article className="bento-card bento-profile" data-reveal>
            <div className="bento-head">
              <span className="bento-icon"><Settings size={18} /></span>
              <div>
                <h3>Настройки профиля</h3>
                <p>Input · Select · Switch · Slider</p>
              </div>
              <span className="bento-tag">экран 01</span>
            </div>

            <div className="profile-hero">
              <div className="profile-avatar-wrap">
                <Avatar size={96} src="./avatar-alex.svg" />
                <span className="profile-online" aria-label="В сети" />
              </div>
              <div className="profile-identity">
                <h4>{name || 'Без имени'}</h4>
                <span>@alex.kim</span>
                <div className="profile-badges">
                  <Badge mode="primary" type="number">Pro</Badge>
                  <span className="profile-place">
                    <MapPin size={13} />
                    Москва
                  </span>
                </div>
              </div>
              <Button mode="bezeled" size="s" className="profile-photo-button">
                Изменить фото
              </Button>
            </div>

            <div className="profile-form">
              <Input
                header="Имя"
                onChange={(event) => setName(event.target.value)}
                placeholder="Как вас зовут?"
                value={name}
              />
              <Select header="Город" onChange={(event) => setCity(event.target.value)} value={city}>
                <option value="moscow">Москва</option>
                <option value="spb">Санкт-Петербург</option>
                <option value="kazan">Казань</option>
              </Select>
            </div>

            <List className="profile-list">
              <Cell
                after={<Switch checked={privateProfile} onChange={(event) => setPrivateProfile(event.target.checked)} />}
                subtitle="Профиль виден только друзьям"
                multiline
              >
                Приватный профиль
              </Cell>
              <Cell
                after={<Switch checked={online} onChange={(event) => setOnline(event.target.checked)} />}
                subtitle="Друзья увидят зелёный статус"
                multiline
              >
                Показывать онлайн
              </Cell>
              <Cell
                after={<Switch checked={hiddenPhone} onChange={(event) => setHiddenPhone(event.target.checked)} />}
                subtitle="Номер будет виден только контактам"
                multiline
              >
                Скрывать номер телефона
              </Cell>
            </List>

            <div className="profile-range">
              <div className="profile-range-head">
                <span>Радиус поиска событий</span>
                <strong>{radius} км</strong>
              </div>
              <Slider max={30} min={1} onChange={(value) => setRadius(value)} value={radius} />
              <div className="profile-range-scale">
                <span>1 км</span>
                <span>30 км</span>
              </div>
            </div>

            <div className="profile-footer">
              <span>Изменения сохраняются в Telegram Cloud</span>
              <Button after={saved ? <Check size={16} /> : null} onClick={saveProfile} size="m">
                {saved ? 'Сохранено' : 'Сохранить'}
              </Button>
            </div>
          </article>

          <article className="bento-card bento-feedback" data-reveal>
            <div className="bento-head">
              <span className="bento-icon"><Bell size={18} /></span>
              <div>
                <h3>Обратная связь</h3>
                <p>Toast · Modal · Progress</p>
              </div>
              <span className="bento-tag">экран 02</span>
            </div>

            <div className="toast-preview">
              <span className="toast-preview-icon"><CheckCircle size={18} /></span>
              <div>
                <strong>Событие опубликовано</strong>
                <span>Ссылка уже в вашем канале</span>
              </div>
              <button type="button" aria-label="Закрыть уведомление" onClick={() => onSnackbar('Уведомление скрыто', 'Это демо, всё в порядке')}>
                <Close size={15} />
              </button>
            </div>

            <div className="feedback-progress">
              <div className="feedback-progress-head">
                <span>Готовность карточки</span>
                <strong>82%</strong>
              </div>
              <Progress value={82} />
              <span className="feedback-progress-hint">Осталось добавить обложку и цену</span>
            </div>

            <div className="feedback-actions">
              <Button
                mode="bezeled"
                size="m"
                before={<Send size={16} />}
                onClick={() => setShareOpen(true)}
              >
                Поделиться
              </Button>
              <Button
                mode="outline"
                size="m"
                onClick={() => onSnackbar('Билет сохранён', 'Мы напомним за час до начала')}
              >
                Показать snackbar
              </Button>
            </div>

            <div className="feedback-mini">
              <span className="feedback-mini-avatars">
                <Avatar size={28} src="./avatar-mila.svg" />
                <Avatar size={28} src="./avatar-timur.svg" />
                <Avatar size={28} src="./avatar-alex.svg" />
              </span>
              <span>Уже сохранили 128 человек</span>
            </div>
          </article>

          <article className="bento-card bento-theme" data-reveal id="theming">
            <div className="bento-head">
              <span className="bento-icon"><Palette size={18} /></span>
              <div>
                <h3>Тема и акцент</h3>
                <p>AppRoot · CSS variables</p>
              </div>
              <span className="bento-tag">экран 03</span>
            </div>

            <SegmentedControl className="theme-segmented">
              <SegmentedControl.Item selected={theme === 'light'} onClick={() => theme !== 'light' && onToggleTheme()}>
                <Sun size={14} />
                Светлая
              </SegmentedControl.Item>
              <SegmentedControl.Item selected={theme === 'dark'} onClick={() => theme !== 'dark' && onToggleTheme()}>
                <Moon size={14} />
                Тёмная
              </SegmentedControl.Item>
            </SegmentedControl>

            <div className="accent-block">
              <span className="accent-label">Акцентный цвет</span>
              <div className="accent-swatches" role="group" aria-label="Акцентный цвет">
                {Object.entries(ACCENTS).map(([key, item]) => (
                  <button
                    key={key}
                    className={`accent-swatch${accent === key ? ' is-active' : ''}`}
                    type="button"
                    style={{ '--swatch': item.value, '--swatch-ink': item.ink }}
                    onClick={() => onAccentChange(key)}
                    aria-label={item.label}
                    aria-pressed={accent === key}
                    title={item.label}
                  >
                    {accent === key ? <Check size={14} /> : null}
                  </button>
                ))}
              </div>
            </div>

            <div className="theme-demo">
              <div className="theme-demo-top">
                <Avatar size={32} src="./avatar-mila.svg" />
                <div>
                  <strong>Превью в реальном времени</strong>
                  <span>components inherit theme</span>
                </div>
                <Badge mode="secondary">live</Badge>
              </div>
              <Button after={<ArrowRight size={16} />} size="m" stretched>
                Продолжить
              </Button>
              <div className="theme-demo-cells">
                <span><Users size={15} /> 128 участников</span>
                <span><Sparkles size={15} /> 4.9 рейтинг</span>
              </div>
            </div>

            <div className="theme-code">
              <code>
                &lt;AppRoot appearance=<span>"{theme}"</span> /&gt;
              </code>
              <span className="theme-code-copy">CSS-переменные</span>
            </div>
          </article>
        </div>
      </div>

      <Modal
        aria-label="Поделиться событием"
        className="showcase-modal"
        header={
          <header className="showcase-modal-header">
            <span>Поделиться событием</span>
            <Modal.Close>
              <button className="modal-close" type="button" aria-label="Закрыть">
                <span aria-hidden="true">×</span>
              </button>
            </Modal.Close>
          </header>
        }
        onOpenChange={setShareOpen}
        open={shareOpen}
        overlayComponent={<Modal.Overlay style={{ background: 'rgba(3, 10, 16, 0.56)' }} />}
      >
        <div className="share-modal">
          <Banner
            before={<span className="banner-icon"><Sparkles size={20} /></span>}
            header="Ночь музыки"
            subheader="12 июля · Парк Горького"
            type="section"
          />
          <p className="share-copy">Ссылка выглядит как обычный пост в Telegram — получателю не нужен браузер.</p>
          <div className="share-field">
            <Input readOnly value="https://t.me/tgui_showcase/42" header="Ссылка на событие" />
            <button className="share-copy-button" type="button" onClick={copyLink} aria-label="Скопировать ссылку">
              {linkCopied ? <Check size={17} /> : <Copy size={17} />}
            </button>
          </div>
          <div className="share-actions">
            <Button mode="bezeled" size="m" before={<Send size={16} />} onClick={copyLink}>
              В чат
            </Button>
            <Button size="m" onClick={() => setShareOpen(false)}>
              Готово
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
