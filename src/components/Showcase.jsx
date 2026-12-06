import React, { useState } from 'react';
import {
  Avatar,
  Badge,
  Banner,
  Breadcrumbs,
  Button,
  Cell,
  Chip,
  CompactPagination,
  Input,
  Link,
  List,
  Modal,
  Placeholder,
  Progress,
  Select,
  Slider,
  Spinner,
  Switch,
  TabsList,
} from '@telegram-apps/telegram-ui';
import CodeBlock from './CodeBlock';
import {
  ArrowRight,
  CheckCircle,
  ChevronRight,
  Compass,
  Heart,
  Layers,
  MapPin,
  Search,
  Send,
  Sliders,
  Sparkles,
  Ticket,
  Users,
  Zap,
} from './Icons';

const categories = [
  {
    id: 'base',
    index: '01',
    title: 'Основы',
    hint: 'Button · Cell · Badge',
    icon: Layers,
  },
  {
    id: 'forms',
    index: '02',
    title: 'Формы',
    hint: 'Input · Select · Switch',
    icon: Sliders,
  },
  {
    id: 'nav',
    index: '03',
    title: 'Навигация',
    hint: 'Tabs · Pagination',
    icon: Compass,
  },
  {
    id: 'feedback',
    index: '04',
    title: 'Обратная связь',
    hint: 'Banner · Progress · Toast',
    icon: Zap,
  },
  {
    id: 'overlays',
    index: '05',
    title: 'Оверлеи',
    hint: 'Modal · Placeholder',
    icon: Ticket,
  },
];

const snippets = {
  base: `import {
  Avatar, Badge, Button, Cell, List,
} from '@telegram-apps/telegram-ui';

<List>
  <Cell
    before={<Avatar size={40} src="avatar.jpg" />}
    subtitle="был(а) недавно"
    after={<Badge type="number">3</Badge>}
  >
    Александра
  </Cell>
</List>

<Button size="l" stretched>
  Продолжить
</Button>

<Button mode="bezeled" before={<Send />}>
  Поделиться
</Button>`,
  forms: `import {
  Cell, Input, Select, Slider, Switch,
} from '@telegram-apps/telegram-ui';

<Input header="Имя" placeholder="Александра" />

<Select header="Город" defaultValue="moscow">
  <option value="moscow">Москва</option>
  <option value="spb">Санкт-Петербург</option>
</Select>

<Cell
  subtitle="Push и e-mail"
  after={<Switch defaultChecked />}
>
  Уведомления
</Cell>

<Slider min={0} max={100} defaultValue={64} />`,
  nav: `import {
  CompactPagination,
  TabsList,
} from '@telegram-apps/telegram-ui';

<TabsList>
  <TabsList.Item selected>Сегодня</TabsList.Item>
  <TabsList.Item>Выходные</TabsList.Item>
</TabsList>

<CompactPagination mode="ambient">
  {[1, 2, 3].map((page) => (
    <CompactPagination.Item
      key={page}
      selected={page === 1}
    >
      {page}
    </CompactPagination.Item>
  ))}
</CompactPagination>`,
  feedback: `import {
  Banner,
  Button,
  Progress,
  Snackbar,
  Spinner,
} from '@telegram-apps/telegram-ui';

<Banner
  type="section"
  header="Новый сезон"
  subheader="Билеты уже в продаже"
>
  <Button size="s">Смотреть</Button>
</Banner>

<Progress value={68} />
<Spinner size="m" />

<Snackbar
  before={<CheckCircle />}
  onClose={close}
>
  Билет сохранён
</Snackbar>`,
  overlays: `import {
  Button,
  Modal,
  Placeholder,
} from '@telegram-apps/telegram-ui';

<Modal
  header="Ночь музыки"
  trigger={<Button stretched>Открыть шторку</Button>}
>
  <Placeholder
    header="12 июля, 20:00"
    description="Парк Горького"
    action={<Button stretched>Купить билет</Button>}
  />
</Modal>`,
};

function DemoHeading({ children, meta }) {
  return (
    <div className="demo-heading">
      <span>{children}</span>
      {meta ? <span className="demo-heading-meta">{meta}</span> : null}
    </div>
  );
}

function BasePreview({ onSnackbar }) {
  return (
    <div className="demo-app">
      <DemoHeading meta="iOS">Нативные элементы</DemoHeading>

      <div className="demo-block">
        <span className="demo-label">Button · modes</span>
        <Button after={<ArrowRight size={17} />} size="l" stretched>
          Продолжить
        </Button>
        <div className="demo-row">
          <Button mode="bezeled" before={<Send size={17} />} onClick={() => onSnackbar('Приглашение отправлено', 'Ссылка скопирована в буфер')}>
            Поделиться
          </Button>
          <Button mode="outline" before={<Heart size={17} />}>
            В избранное
          </Button>
        </div>
        <div className="demo-row demo-row--center">
          <Button mode="plain" size="s">
            Отмена
          </Button>
          <Button mode="gray" size="s" after={<Badge type="number" mode="critical">2</Badge>}>
            Ещё
          </Button>
        </div>
      </div>

      <div className="demo-block">
        <span className="demo-label">Cell · Avatar · Badge</span>
        <List>
          <Cell
            after={<Badge type="number">3</Badge>}
            before={<Avatar size={40} src="./avatar-alex.svg" />}
            className="demo-cell"
            subtitle="был(а) недавно"
          >
            Александра
          </Cell>
          <Cell
            after={<ChevronRight size={18} />}
            before={<Avatar size={40} src="./avatar-timur.svg" />}
            className="demo-cell"
            subtitle="дизайн-система"
          >
            Команда
          </Cell>
        </List>
      </div>
    </div>
  );
}

function FormsPreview({ onSnackbar }) {
  const [volume, setVolume] = useState(64);
  const [notifications, setNotifications] = useState(true);
  const [quiet, setQuiet] = useState(false);

  return (
    <div className="demo-app">
      <DemoHeading meta="base">Формы и поля</DemoHeading>

      <div className="demo-block demo-block--form">
        <Input defaultValue="Александра" header="Имя" placeholder="Как вас зовут?" />
        <Select defaultValue="moscow" header="Город">
          <option value="moscow">Москва</option>
          <option value="spb">Санкт-Петербург</option>
          <option value="kazan">Казань</option>
        </Select>
      </div>

      <List>
        <Cell
          after={<Switch checked={notifications} onChange={(event) => setNotifications(event.target.checked)} />}
          subtitle="Push, e-mail и звук"
          multiline
        >
          Уведомления
        </Cell>
        <Cell
          after={<Switch checked={quiet} onChange={(event) => setQuiet(event.target.checked)} />}
          subtitle="Только важные события"
          multiline
        >
          Тихий режим
        </Cell>
      </List>

      <div className="demo-block">
        <div className="demo-range-head">
          <span>Громкость</span>
          <strong>{volume}%</strong>
        </div>
        <Slider max={100} min={0} onChange={(value) => setVolume(value)} value={volume} />
      </div>

      <div className="demo-chips" aria-label="Интересы">
        <Chip mode="elevated" before={<Sparkles size={14} />}>
          Музыка
        </Chip>
        <Chip mode="mono">Выставки</Chip>
        <Chip mode="outline" before={<MapPin size={14} />}>
          Рядом
        </Chip>
      </div>

      <Button
        mode="bezeled"
        size="s"
        stretched
        onClick={() => onSnackbar('Настройки сохранены', `Громкость ${volume}% · уведомления ${notifications ? 'вкл' : 'выкл'}`)}
      >
        Сохранить изменения
      </Button>
    </div>
  );
}

function NavPreview() {
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState(1);
  const tabContent = [
    'Сегодня в городе: 12 событий, 3 бесплатных.',
    'На выходных: фестиваль, кинопоказ и выставка света.',
    'Вам может понравиться: джаз на крыше и ночной велопробег.',
  ];

  return (
    <div className="demo-app">
      <DemoHeading meta="base">Навигация</DemoHeading>

      <div className="demo-block">
        <span className="demo-label">TabsList</span>
        <TabsList>
          {['Сегодня', 'Выходные', 'Для вас'].map((label, index) => (
            <TabsList.Item key={label} selected={tab === index} onClick={() => setTab(index)}>
              {label}
            </TabsList.Item>
          ))}
        </TabsList>
        <p className="demo-tab-copy">{tabContent[tab]}</p>
      </div>

      <div className="demo-block">
        <span className="demo-label">Breadcrumbs</span>
        <Breadcrumbs divider="slash">
          <Breadcrumbs.Item href="#top">Главная</Breadcrumbs.Item>
          <Breadcrumbs.Item href="#components">Афиша</Breadcrumbs.Item>
          <Breadcrumbs.Item>Ночь музыки</Breadcrumbs.Item>
        </Breadcrumbs>
      </div>

      <div className="demo-block demo-block--pagination">
        <span className="demo-label">CompactPagination</span>
        <CompactPagination mode="ambient">
          {[1, 2, 3, 4].map((value) => (
            <CompactPagination.Item key={value} selected={page === value} onClick={() => setPage(value)}>
              {value}
            </CompactPagination.Item>
          ))}
        </CompactPagination>
        <span className="demo-caption">Страница {page} из 4</span>
      </div>

      <div className="demo-block demo-block--navlink">
        <span className="demo-label">Link</span>
        <Link href="#scenarios">
          Перейти к сценариям
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}

function FeedbackPreview({ onSnackbar, onOpenModal }) {
  return (
    <div className="demo-app">
      <DemoHeading meta="base">Обратная связь</DemoHeading>

      <Banner
        before={<span className="banner-icon"><Sparkles size={22} /></span>}
        header="Новый сезон"
        onCloseIcon={() => onSnackbar('Баннер скрыт', 'Вернуть можно в настройках')}
        subheader="Билеты на летние события уже в продаже"
        type="section"
      >
        <Button mode="white" size="s">
          Смотреть
        </Button>
      </Banner>

      <div className="demo-block">
        <div className="demo-range-head">
          <span>Заполнено 3 из 5</span>
          <strong>68%</strong>
        </div>
        <Progress value={68} />
        <div className="demo-status-row">
          <span className="demo-spinner">
            <Spinner size="s" />
            <span>Синхронизация</span>
          </span>
          <span className="demo-status-ok">
            <CheckCircle size={16} />
            Готово
          </span>
        </div>
      </div>

      <div className="demo-row">
        <Button
          mode="bezeled"
          size="s"
          onClick={() => onSnackbar('Билет сохранён', 'Мы напомним за час до начала')}
        >
          Показать Snackbar
        </Button>
        <Button mode="outline" size="s" onClick={onOpenModal}>
          Открыть Modal
        </Button>
      </div>
    </div>
  );
}

function OverlaysPreview({ onOpenModal }) {
  return (
    <div className="demo-app">
      <DemoHeading meta="iOS">Оверлеи</DemoHeading>

      <Placeholder
        action={<Button size="m" onClick={onOpenModal}>Открыть шторку</Button>}
        description="Модальные окна поддерживают свайп, вложенность и управление извне."
        header="Modal снизу"
      >
        <span className="placeholder-art">
          <span className="placeholder-art-sheet" />
          <Ticket size={30} />
        </span>
      </Placeholder>

      <div className="demo-block demo-block--quiet">
        <span className="demo-label">Что внутри</span>
        <ul className="demo-list">
          <li><CheckCircle size={15} /> Свайп вниз и закрытие по оверлею</li>
          <li><CheckCircle size={15} /> Controlled и uncontrolled режимы</li>
          <li><CheckCircle size={15} /> Работает поверх любого контента</li>
        </ul>
      </div>
    </div>
  );
}

export default function Showcase({ onSnackbar }) {
  const [active, setActive] = useState('base');
  const [modalOpen, setModalOpen] = useState(false);
  const category = categories.find((item) => item.id === active) ?? categories[0];

  const openModal = () => setModalOpen(true);

  return (
    <section className="section showcase-section" id="components">
      <div className="container">
        <div className="section-heading section-heading--split" data-reveal>
          <div>
            <div className="eyebrow">
              <span className="eyebrow-index">02</span>
              Живая витрина
            </div>
            <h2>
              Не макет.
              <br />
              <span className="muted-strong">Настоящие компоненты.</span>
            </h2>
          </div>
          <div className="section-heading-side">
            <p>
              Переключайте категории и трогайте всё руками: кнопки нажимаются,
              свитчи щёлкают, шторка открывается. Рядом — код, который вы
              скопируете в проект.
            </p>
            <div className="section-note">
              <span className="status-dot" />
              Всё работает прямо на этой странице
            </div>
          </div>
        </div>

        <div className="lab" id="playground" data-reveal>
          <div className="lab-topbar">
            <div className="lab-window-controls" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="lab-topbar-title">
              <span>tgui</span>
              <span className="lab-slash">/</span>
              playground
            </div>
            <div className="lab-topbar-status">
              <span className="lab-live" />
              live preview
            </div>
          </div>

          <div className="lab-body">
            <aside className="lab-nav" aria-label="Категории компонентов">
              <span className="lab-nav-label">Компоненты</span>
              <div className="lab-nav-list">
                {categories.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      className={`lab-nav-item${active === item.id ? ' is-active' : ''}`}
                      key={item.id}
                      type="button"
                      onClick={() => setActive(item.id)}
                      aria-pressed={active === item.id}
                    >
                      <span className="lab-nav-index">{item.index}</span>
                      <span className="lab-nav-text">
                        <span>{item.title}</span>
                        <small>{item.hint}</small>
                      </span>
                      <span className="lab-nav-icon">
                        <Icon size={16} />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lab-help">
                <span className="lab-help-icon"><Users size={17} /></span>
                <p>Все компоненты наследуют тему и платформу через AppRoot.</p>
                <a href="#theming">
                  Про темы
                  <ArrowRight size={14} />
                </a>
              </div>
            </aside>

            <div className="lab-stage">
              <div className="lab-stage-head">
                <div>
                  <span className="lab-stage-label">{category.title}</span>
                  <span className="lab-stage-count">{category.index} / 05</span>
                </div>
                <div className="lab-platform-badge">
                  <span className="lab-platform-dot" />
                  iOS
                </div>
              </div>

              <div className="lab-canvas">
                <div className="lab-canvas-grid" aria-hidden="true" />
                <div className="lab-canvas-inner" key={active}>
                  {active === 'base' && <BasePreview onSnackbar={onSnackbar} />}
                  {active === 'forms' && <FormsPreview onSnackbar={onSnackbar} />}
                  {active === 'nav' && <NavPreview />}
                  {active === 'feedback' && <FeedbackPreview onOpenModal={openModal} onSnackbar={onSnackbar} />}
                  {active === 'overlays' && <OverlaysPreview onOpenModal={openModal} />}
                </div>
              </div>
            </div>

            <aside className="lab-code">
              <div className="lab-code-head">
                <div>
                  <span className="lab-code-label">Исходный код</span>
                  <span className="lab-code-sub">React + TypeScript</span>
                </div>
                <span className="lab-code-badge">
                  <Search size={13} />
                  copy-ready
                </span>
              </div>
              <CodeBlock code={snippets[active]} filename={`${active}.jsx`} label="JSX" />
              <div className="lab-code-foot">
                <span>Telegram UI Kit 2.1.13</span>
                <span className="lab-code-foot-dot" />
                <span>React 18.2+</span>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <Modal
        aria-label="Ночь музыки"
        className="showcase-modal"
        header={
          <header className="showcase-modal-header">
            <span>Ночь музыки</span>
            <Modal.Close>
              <button className="modal-close" type="button" aria-label="Закрыть">
                <span aria-hidden="true">×</span>
              </button>
            </Modal.Close>
          </header>
        }
        onOpenChange={setModalOpen}
        open={modalOpen}
        overlayComponent={<Modal.Overlay style={{ background: 'rgba(3, 10, 16, 0.56)' }} />}
      >
        <div className="demo-modal">
          <div className="demo-modal-visual">
            <img alt="" src="./poster-night.svg" />
            <span className="demo-modal-badge">12 июля · 20:00</span>
          </div>
          <div className="demo-modal-body">
            <span className="demo-label">Парк Горького · Москва</span>
            <h3>Большая сцена, три диджея и закат над рекой.</h3>
            <p>
              Электроника, живой вокал и световая инсталляция. Вход для гостей
              от 18 лет.
            </p>
            <List>
              <Cell before={<MapPin size={20} />} subtitle="Крымский Вал, 9">
                Парк Горького
              </Cell>
              <Cell before={<Ticket size={20} />} subtitle="Осталось 12 билетов" after={<Badge type="number">12</Badge>}>
                Входной билет
              </Cell>
            </List>
            <Button
              size="l"
              stretched
              onClick={() => {
                setModalOpen(false);
                onSnackbar('Билет сохранён', 'Мы напомним за час до начала');
              }}
            >
              Купить за 1 200 ₽
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
