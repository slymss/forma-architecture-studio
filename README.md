# FORMA — Architecture & Interiors

FORMA is a responsive portfolio website for a fictional architecture and interiors studio. It is a self initiated web development project, not a commission for a real client. The design combines editorial typography, warm neutral colors, architectural photography and restrained motion.

## Features

- Home page with featured and selected projects
- Filterable portfolio with six individual project pages
- Animated mobile navigation with keyboard and backdrop dismissal
- Fullscreen project galleries with arrow controls, keyboard navigation and page scroll lock
- Studio and contact pages
- Demo contact form with client side validation and a clear no delivery message
- Reduced motion support, semantic HTML and visible keyboard focus

## Tech and structure

HTML5, CSS3 and vanilla JavaScript. No framework, package installation, build step or backend is needed for the website.

| Path | Purpose |
| --- | --- |
| `index.html` | Home page |
| `projects.html` | Project catalog and filters |
| `projects/*.html` | Individual project URLs |
| `studio.html`, `contact.html` | Studio and contact pages |
| `styles.css`, `script.js` | Shared styling, project data and interactions |
| `assets/images/` | Locally stored photographs |
| `serve.cjs` | Optional local development server |

## Run locally

Open `index.html` directly, or run `node serve.cjs` from the project directory and visit `http://127.0.0.1:5099/`. Node.js is needed only for the optional local server. Relative asset links also allow the site to run under a GitHub Pages repository path.

## Demo notes

The contact form validates input but does not send email. The displayed address uses the reserved `.example` domain. FORMA, its projects and descriptions are fictional; the photographs illustrate the layout and do not claim that the studio designed the pictured spaces.

## Image credits

The photographs are from [Pexels](https://www.pexels.com/license/). Original pages are listed below.

| File | Source |
| --- | --- |
| `28586227.jpg` | [Villa and pool](https://www.pexels.com/photo/luxury-villa-with-pool-at-sunset-28586227/) |
| `16959786.jpg` | [House garden and pool](https://www.pexels.com/photo/lawn-and-swimming-pool-in-house-garden-16959786/) |
| `8251559.jpg` | [Interior](https://www.pexels.com/photo/interior-design-of-room-8251559/) |
| `29252625.jpg` | [Living room](https://www.pexels.com/photo/modern-minimalist-living-room-interior-design-29252625/) |
| `34339970.jpg` | [Modern interior](https://www.pexels.com/photo/bright-modern-minimalist-home-interior-design-34339970/) |
| `9056700.jpg` | [Bathroom](https://www.pexels.com/photo/the-interior-of-a-bathroom-9056700/) |
| `20773072.jpg` | [Living room and fireplace](https://www.pexels.com/photo/empty-interior-of-a-modern-living-room-with-a-fireplace-20773072/) |
| `31993929.jpg` | [Glass building](https://www.pexels.com/photo/minimalist-modern-glass-building-architecture-31993929/) |
| `31416984.jpg` | [Art gallery](https://www.pexels.com/photo/contemporary-architecture-in-tokyo-art-gallery-31416984/) |
| `17325394.jpg` | [Gallery hall](https://www.pexels.com/photo/hall-in-an-art-gallery-17325394/) |
| `37157537.jpg` | [Stone villa](https://www.pexels.com/photo/modern-stone-villa-with-palm-trees-in-sunny-resort-37157537/) |

---

# FORMA — архитектура и интерьеры

FORMA — адаптивный сайт-портфолио вымышленной студии архитектуры и интерьеров. Это самостоятельный проект для портфолио веб-разработчика, а не работа для реального клиента. В основе дизайна — редакционная типографика, тёплые нейтральные цвета, архитектурные фотографии и сдержанная анимация.

## Возможности

- Главная страница с главным и избранными проектами
- Каталог с фильтрами и шестью отдельными страницами проектов
- Мобильное меню с анимацией, закрытием клавишей и нажатием на фон
- Полноэкранные галереи со стрелками, управлением с клавиатуры и блокировкой прокрутки страницы
- Страницы студии и контактов
- Демо-форма с проверкой полей и ясным сообщением о том, что письмо не отправлено
- Поддержка уменьшения анимации, семантическая разметка и видимый фокус клавиатуры

## Технологии и структура

HTML5, CSS3 и JavaScript без фреймворков. Для работы сайта не нужны установка пакетов, сборка или серверная часть. Назначение файлов указано в таблице выше.

## Локальный запуск

Откройте `index.html` напрямую либо выполните `node serve.cjs` в папке проекта и перейдите на `http://127.0.0.1:5099/`. Node.js нужен только для необязательного локального сервера. Относительные пути позволяют запускать сайт и в подпапке GitHub Pages.

## Примечания к демоверсии

Форма проверяет данные, но не отправляет письма. Указанный адрес использует зарезервированный домен `.example`. Студия FORMA, проекты и их описания вымышлены. Фотографии иллюстрируют дизайн сайта и не означают, что студия проектировала изображённые пространства.

## Источники фотографий

Фотографии взяты с [Pexels](https://www.pexels.com/license/). Ссылки на исходные страницы приведены в таблице выше.
