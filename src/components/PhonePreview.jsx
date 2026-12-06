import React, { useState } from 'react';
import {
  AppRoot,
  Avatar,
  Badge,
  Button,
  Cell,
  List,
  SegmentedControl,
} from '@telegram-apps/telegram-ui';
import {
  ArrowRight,
  Battery,
  Calendar,
  CheckCircle,
  ChevronRight,
  Compass,
  Home,
  MapPin,
  Search,
  Signal,
  Ticket,
  User,
  Wifi,
} from './Icons';

const events = {
  today: {
    title: 'Ночь музыки',
    date: '12 июля · 20:00',
    place: 'Парк Горького',
    price: 'от 1 200 ₽',
  },
  weekend: {
    title: 'Выставка света',
    date: '13 июля · 21:00',
    place: 'ВДНХ, павильон 1',
    price: 'от 450 ₽',
  },
};

export default function PhonePreview({ theme }) {
  const [day, setDay] = useState('today');
  const [saved, setSaved] = useState(false);
  const active = events[day];

  return (
    <div className="phone-wrap" aria-label="Пример мини-приложения на Telegram UI Kit">
      <div className="phone-glow" aria-hidden="true" />
      <div className="orbit-line orbit-line--one" aria-hidden="true" />
      <div className="orbit-line orbit-line--two" aria-hidden="true" />

      <div className="float-chip float-chip--segment" aria-hidden="true">
        <span className="float-chip-dot" />
        SegmentedControl
      </div>

      <div className="float-chip float-chip--cell" aria-hidden="true">
        <Avatar size={30} src="./avatar-mila.svg" alt="" />
        <span className="float-chip-copy">
          <strong>Cell</strong>
          <span>iOS · Base</span>
        </span>
        <Badge type="number">3</Badge>
      </div>

      <div className="float-chip float-chip--toast" aria-hidden="true">
        <span className="float-toast-icon">
          <CheckCircle size={15} />
        </span>
        <span>
          <strong>Билет сохранён</strong>
          <span>Snackbar · 4 сек</span>
        </span>
      </div>

      <div className="phone-frame">
        <div className="phone-hardware">
          <span className="phone-speaker" />
          <span className="phone-camera" />
        </div>
        <div className="phone-screen">
          <div className="phone-status">
            <span>9:41</span>
            <span className="phone-status-icons">
              <Signal size={15} />
              <Wifi size={14} />
              <Battery size={21} />
            </span>
          </div>

          <AppRoot className="phone-app" platform="ios" appearance={theme}>
            <div className="mini-nav">
              <div>
                <span className="mini-kicker">Москва</span>
                <h3>Афиша</h3>
              </div>
              <button className="mini-round-button" type="button" aria-label="Поиск">
                <Search size={19} />
              </button>
            </div>

            <SegmentedControl className="mini-segmented">
              <SegmentedControl.Item selected={day === 'today'} onClick={() => setDay('today')}>
                Сегодня
              </SegmentedControl.Item>
              <SegmentedControl.Item selected={day === 'weekend'} onClick={() => setDay('weekend')}>
                Выходные
              </SegmentedControl.Item>
            </SegmentedControl>

            <div className="phone-scroll">
              <article className="mini-feature">
                <img alt="" className="mini-feature-image" src="./poster-night.svg" />
                <div className="mini-feature-shade" />
                <div className="mini-feature-topline">
                  <span className="mini-feature-tag">Выбор редакции</span>
                  <button
                    className={`mini-save${saved ? ' is-saved' : ''}`}
                    type="button"
                    aria-label={saved ? 'Убрать из избранного' : 'Сохранить в избранное'}
                    onClick={() => setSaved((value) => !value)}
                  >
                    <span aria-hidden="true">♥</span>
                  </button>
                </div>
                <div className="mini-feature-body">
                  <span className="mini-feature-date">{active.date}</span>
                  <h4>{active.title}</h4>
                  <span className="mini-feature-meta">
                    <MapPin size={13} />
                    {active.place}
                  </span>
                  <div className="mini-feature-footer">
                    <span>{active.price}</span>
                    <Button
                      after={<ArrowRight size={14} />}
                      className="mini-buy-button"
                      mode="white"
                      size="s"
                    >
                      Билеты
                    </Button>
                  </div>
                </div>
              </article>

              <div className="mini-progress">
                <div className="mini-progress-copy">
                  <span>Заполнено 3 из 5</span>
                  <strong>68%</strong>
                </div>
                <div className="mini-progress-track">
                  <span style={{ width: '68%' }} />
                </div>
              </div>

              <div className="mini-section-head">
                <span>Рядом с вами</span>
                <button type="button">
                  Все
                  <ChevronRight size={14} />
                </button>
              </div>

              <List className="mini-list">
                <Cell
                  before={<img alt="" className="mini-thumb" src="./thumb-light.svg" />}
                  className="mini-cell"
                  subtitle="ВДНХ · до 31 августа"
                  after={<span className="mini-price">450 ₽</span>}
                >
                  Выставка света
                </Cell>
                <Cell
                  before={<img alt="" className="mini-thumb" src="./thumb-cinema.svg" />}
                  className="mini-cell"
                  subtitle="Парк Горького · сегодня"
                  after={<span className="mini-price">0 ₽</span>}
                >
                  Кино под открытым небом
                </Cell>
              </List>

              <div className="mini-note">
                <Calendar size={15} />
                <span>Сохранённые события синхронизируются с Telegram</span>
              </div>
            </div>

            <div className="mini-tabbar" aria-hidden="true">
              <span>
                <Home size={21} />
                Главная
              </span>
              <span>
                <Compass size={21} />
                Афиша
              </span>
              <span className="is-active">
                <Ticket size={21} />
                Билеты
              </span>
              <span>
                <User size={21} />
                Профиль
              </span>
            </div>
          </AppRoot>
        </div>
      </div>
    </div>
  );
}
