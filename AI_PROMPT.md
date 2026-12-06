# AI_PROMPT — tgui showcase

Контекстный промпт для следующего агента/разработчика. Прочитайте его целиком перед изменениями.

## Что это за проект

`tgui showcase` — статический одностраничный сайт-витрина возможностей **Telegram UI Kit** (`@telegram-apps/telegram-ui` 2.1.13). Это не официальный продукт Telegram, а демо-витрина сторонней open-source библиотеки.

Сайт показывает живые компоненты: кнопки, ячейки, формы, табы, пагинацию, snackbar, модальные окна, настройки профиля, темизацию светлая/тёмная и акцентные цвета. Бэкенда, API, аналитики и сбора пользовательских данных нет.

Репозиторий: `git@github-neuro:neuroT2rin/tguiExample.git` (GitHub: `https://github.com/neuroT2rin/tguiExample`), основная ветка `main`.
Локальная папка проекта: `telegram-ui-site/` (она же корень git-репозитория).

## Текущее состояние

- React 18.3.1 + `@telegram-apps/telegram-ui` 2.1.13.
- Сборка — собственный esbuild-скрипт, без Vite и без SSR.
- Готовый статический сайт лежит **в корне репозитория**: `index.html`, `assets/`, SVG-ассеты, `.nojekyll`.
- Исходники — `src/`, `public/`, конфиги и скрипты в корне.
- `dist/` — промежуточная сборка, в git игнорируется.
- `node_modules/` игнорируется.
- Тема и акцент сохраняются в `localStorage`.
- Превью для README — `preview/hero.png`.
- Лицензии сторонних компонентов — `THIRD_PARTY_NOTICES.txt` (генерируется).

## Стек и команды

```bash
npm install
npm run build         # собрать dist/
npm run build:pages   # собрать dist/ и опубликовать в корень репозитория
npm run preview       # статический сервер dist/ на http://127.0.0.1:4173
npm run licenses      # пересобрать THIRD_PARTY_NOTICES.txt
```

Требуется Node.js 18+. В окружении DeepSeek Harness может не быть `node`/`npm` в PATH — используйте бандленный Node и `build.mjs`; скрипт умеет находить esbuild-бинарник в pnpm-хранилище. SSH к GitHub работает из Git Bash (`C:\Program Files\Git\bin\bash.exe`), не из обычного PowerShell.

## Структура

```text
index.html                     сгенерированная страница для GitHub Pages
assets/                        сгенерированные JS/CSS/шрифты
*.svg                          сгенерированные постеры/аватары/favicon
.nojekyll                      GitHub Pages: отключить Jekyll
THIRD_PARTY_NOTICES.txt        лицензии зависимостей
preview/hero.png               превью
AI_PROMPT.md                   этот файл
README.md                      пользовательская документация
src/
  main.jsx                     точка входа, подключение CSS
  App.jsx                      shell, тема, акцент, snackbar, reveal
  theme.js                     палитры, акценты, CSS-переменные
  utils.js                     copyToClipboard с fallback
  styles.css                   вся презентационная вёрстка и адаптив
  components/
    Icons.jsx                  самописные SVG-иконки; бренд-знак UiMark
    Header.jsx                 навигация, тема, мобильное меню
    Hero.jsx                   первый экран, установка, статистика
    PhonePreview.jsx           телефон с мини-приложением «Афиша»
    Marquee.jsx                бегущая строка компонентов
    Showcase.jsx               интерактивная лаборатория + Modal
    Scenarios.jsx              bento-сценарии, настройки, тема, share
    Install.jsx                установка, пакетные менеджеры
    Footer.jsx                 подвал, дисклеймер, лицензии
    CodeBlock.jsx              подсветка кода и копирование
public/                        исходные SVG и favicon
build.mjs                      esbuild → dist/, генерация index.html
publish-root.mjs               dist/ → корень репозитория
serve.mjs                      локальный статический сервер
tools/collect-licenses.mjs     генератор THIRD_PARTY_NOTICES.txt
```

## Важные архитектурные решения

- **Не добавляйте Vite/Next/CRA.** Сборка специально сделана на esbuild CLI: итоговый бандл — классический IIFE (`format: 'iife'`), поэтому `index.html` открывается даже по `file://`, а на GitHub Pages не нужен base path.
- `build.mjs` сам подставляет имена хэшированных JS/CSS в HTML и копирует `THIRD_PARTY_NOTICES.txt` в `dist/`.
- `publish-root.mjs` по умолчанию публикует в текущую папку (корень репозитория). Необязательный аргумент позволяет указать другую папку.
- Весь визуал — обычный CSS в `src/styles.css`, без Tailwind/CSS-in-JS. Токены темы приходят из `theme.js` в inline CSS-переменные `AppRoot`.
- UI-компоненты — настоящие компоненты пакета. Не заменяйте их кастомными клонами без причины.
- Телефон внутри hero — вложенный `AppRoot platform="ios"`; не ломайте локальные CSS-переменные.
- `Modal` использует кастомный overlay и `showcase-modal` (max-width 520px на десктопе). Не возвращайте полноширинную шторку.
- Копирование работает через `navigator.clipboard` с fallback на `execCommand`; тестируйте настоящим кликом, а не `element.click()`.
- Все иллюстрации — локальные SVG, без внешних URL и фотостоков.

## Юридические и бренд-ограничения

Это важно, не отменяйте без явного запроса владельца:

1. Проект **неофициальный**. Сохраняйте видимый дисклеймер в hero/footer и README: «не связан с Telegram Messenger Inc. и не одобрен им».
2. **Не возвращайте** бумажный самолётик Telegram или другие фирменные ассеты Telegram. Бренд-знак проекта — нейтральный `UiMark` (четыре квадрата). Favicon тоже нейтральный.
3. Слово Telegram можно использовать только описательно (совместимость/название библиотеки), без ощущения официальности.
4. `@telegram-apps/telegram-ui` — сторонний MIT-проект (© XeleneStudio). React, Radix UI, Floating UI, `@swc/helpers`, `tslib` и др. имеют собственные лицензии. При изменении зависимостей обязательно запускайте `npm run licenses` и проверяйте `THIRD_PARTY_NOTICES.txt`.
5. Manrope распространяется по SIL OFL 1.1; уведомление должно оставаться в notices.
6. Не добавляйте чужие изображения, шрифты, музыку или тексты без лицензии.
7. Это не юридическая консультация. Для коммерческого запуска/рекламы нужна отдельная проверка юристом.

## Что проверять после изменений

- `npm run build:pages` проходит без ошибок, корневой `index.html` и `assets/` обновились.
- Страница открывается по `file://` (не только через сервер).
- На 1440px, 390px и 320px нет горизонтального скролла и обрезанного текста.
- Светлая/тёмная темы, 4 акцента, сохранение в localStorage.
- Лаборатория: все 5 категорий, кнопки, свитчи, слайдер, табы, пагинация.
- Snackbar появляется и сам скрывается; Modal открывается/закрывается, в том числе по кнопке ×.
- Мобильное меню открывается, блокирует скролл, закрывается по якорной ссылке.
- Копирование команд/кода работает при настоящем клике.
- Футер: ссылки, «Лицензии» открывают `THIRD_PARTY_NOTICES.txt`.
- Дисклеймер и нейтральный логотип на месте.

## Git и публикация

```bash
# Git Bash
cd /c/Users/tatarin/Documents/deepseek-harness/123/telegram-ui-site
git status
git add <files>
git commit -m "type: message"
git push origin main
```

Remote уже настроен на `github-neuro`. SSH-проверка:

```bash
ssh -T git@github-neuro
# Hi neuroT2rin! You've successfully authenticated...
```

Не добавляйте в коммиты `node_modules/`, `dist/`, временные Chrome-профили и файлы из соседних папок workspace. Репозиторий самодостаточен.

## Возможные следующие шаги

- Проверить деплой на GitHub Pages после пуша и при необходимости поправить кэш/ассеты.
- Добавить CI (GitHub Actions) для `npm ci && npm run build:pages` и проверки, что корневая сборка не устарела.
- Добавить больше сценариев (Accordion, Rating, PinInput) без раздувания первого экрана.
- Проверить контрастность и клавиатурную навигацию в светлой теме.
- Добавить `404.html` только если появятся клиентские маршруты; сейчас SPA-роутинга нет.
