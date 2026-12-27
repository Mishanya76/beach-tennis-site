# Сайт пляжного тенниса — раздел турниров

Раздел турниров входит в основной статический сайт (HTML + CSS + JS, без сборки).
Все страницы используют общие стили и навигацию сайта.

**Развёрнуто на GitHub Pages:**
- Сайт: https://mishanya76.github.io/beach-tennis-site/
- Админка: https://mishanya76.github.io/beach-tennis-site/admin/index.html
- Репозиторий: https://github.com/Mishanya76/beach-tennis-site

## Структура

| Путь | Назначение |
| --- | --- |
| `/tournaments/` | Публичный список турниров с фильтрами (тип, город, даты), синхронизированными с query-параметрами URL |
| `/tournaments/?id=t_001` (или `/tournaments/t_001`) | Карточка турнира: метаданные, команды, сетка, результаты. для прямых адресов `/tournaments/:id` используется `404.html` |
| `/players/` | Заглушка: список игроков не публикуется (доступ только в админке) |
| `/admin/` | Админка: вход по GitHub PAT, база игроков, турниры, составы, сетка, результаты, роли |
| `public/data-tournaments.json` | Единственный источник правды для игроков, турниров и ролей |
| `.github/workflows/update-tournaments.yml` | Единственный способ записи данных через `workflow_dispatch` |

Публичная часть **read-only**: статус `draft` не показывается, форм регистрации участников нет.
База игроков не публикуется — доступ только авторизованным `super_admin` / `organizer` в `/admin`.
Модель участия: **организатор сам выбирает игроков из базы**.

## Роли

| Роль | Определение | Права |
| --- | --- | --- |
| `super_admin` | `username` в `admins.super_admins` | Всё: роли, все турниры, игроки, удаление |
| `organizer` | `username` в `admins.organizers` | Только свои турниры (`ownerId === username`), игроки (кроме удаления) |
| `guest` | не авторизован | Только чтение |

Роли `participant` и `secretary` не используются.

### Организаторы без GitHub

Если у проводника турнира нет GitHub-аккаунта, `super_admin` создаёт и ведёт турнир за него:
в форме турнира заполняются **«Организатор (имя на сайте)»** (`organizerName`, показывается
в списке и карточке турнира) и **«Владелец в админке (ownerId)»** — произвольный псевдоним,
например `ivan_org`. Workflow разрешает `super_admin` задавать `ownerId` при создании и
редактировании; обычный `organizer` менять `ownerId` не может. Псевдоним можно также добавить
в `admins.organizers` как метку, но войти по нему без GitHub нельзя — изменения вносит
`super_admin`.

## Первоначальная настройка

1. В `public/data-tournaments.json` замените `YOUR_GITHUB_USERNAME` в `admins.super_admins`
   на свой GitHub login. `players` и `tournaments` можно оставить пустыми.
2. В `js/tournaments-common.js` укажите реальные `REPO_OWNER` и `REPO_NAME` вашего репозитория:
   ```js
   const REPO_OWNER = 'ваш-логин';
   const REPO_NAME = 'название-репозитория';
   ```
   These values are used to form the GitHub Actions dispatch URL and the link to the Actions tab.
3. В настройках репозитория: **Settings → Actions → General → Workflow permissions → Read and write**
   (иначе workflow не сможет закоммитить обновлённый JSON).
4. Опубликуйте сайт через GitHub Pages из ветки `main` (корень репозитория; папка `public/` отдаётся как обычная папка `/public/`).

## Создание GitHub PAT для входа в `/admin`

Нужен **classic PAT** (fine-grained PAT не может запускать `workflow_dispatch` — GitHub возвращает 403 даже при `Actions: Read and write`):

1. GitHub → **Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token (classic)**.
2. **Note**: `beach-tennis-admin`, **Expiration**: 90 дней (рекомендуется).
3. **Select scopes**: `repo` (полный доступ к репозиториям) и `workflow` (запуск Actions).
4. Скопируйте токен (`ghp_...`) и вставьте в поле «GitHub token» на `/admin`, нажмите «Войти».

При входе выполняется `GET https://api.github.com/user` → `login` → проверка в
`admins.super_admins` / `admins.organizers`. Если пользователь не найден — выводится
«Доступ запрещён», токен из `localStorage` (`gh_token`) очищается.

### Локальный вход через `.env` (без вставки токена в браузер)

1. Скопируйте `.env.example` в `.env` (файл `.env` уже создан и добавлен в `.gitignore`).
2. Запишите в `.env` свой токен:
   ```ini
   GH_PAT=ghp_...   # classic PAT с правами repo + workflow
   REPO_OWNER=Mishanya76
   REPO_NAME=beach-tennis-site
   ```
3. Запустите локальный сервер из корня проекта:
   ```powershell
   node local-server.js
   ```
4. Откройте `http://localhost:8000/admin/index.html` — админка сама возьмёт токен из `.env`,
   проверит его через `GET https://api.github.com/user` и определит роль по
   `public/data-tournaments.json`. `REPO_OWNER`/`REPO_NAME` из `.env` подставятся для workflow.

Служебный адрес `/__local-env` отдаёт содержимое `.env` **только при запросе с localhost**
(на GitHub Pages этого файла/эндпоинта нет). `local-server.js` также запрещает прямую
загрузку `.env` из браузера. Если нужен только просмотр UI без GitHub, оставьте `GH_PAT`
пустым и в консоли браузера выполните:
```js
localStorage.setItem('gh_token', 'local-test');
localStorage.setItem('gh_login', 'ваш_github_логин');
localStorage.setItem('gh_role', 'super_admin');
location.reload();
```

### Как пригласить организатора

1. Попросите организатора создать свой fine-grained PAT с теми же правами.
2. Войдите в `/admin` как `super_admin`, в блоке «Пользователи и роли» допишите его
   GitHub username через запятую в поле **Organizers** и нажмите «Сохранить роли».
   Либо добавьте username вручную в `admins.organizers` в `public/data-tournaments.json`.
3. Организатор входит со своим токеном и видит только свои турниры (`ownerId === его username`).
   Созданные им турниры автоматически получают `ownerId = его username`.

## Запись данных

Фронтенд на GitHub Pages **никогда не редактирует JSON напрямую**. Каждое изменение
отправляет `workflow_dispatch` в `.github/workflows/update-tournaments.yml` с `action`,
`payload` (JSON) и `actor` (GitHub login из API). Workflow:

1. Читает `public/data-tournaments.json`.
2. Проверяет `actor` в `admins` и владение турниром для `organizer`.
3. Валидирует данные (в том числе состав команд и `gender` для `mixed`).
4. Записывает файл, делает commit + push только если файл изменился.

Поддерживаемые действия: `add_player`, `update_player`, `delete_player`, `add_tournament`,
`update_tournament`, `delete_tournament`, `add_team`, `remove_team`, `generate_bracket`,
`update_match_score`, `update_roles`.

### Валидация составов

- `single`: ровно 1 игрок.
- `doubles`: ровно 2 игрока.
- `mixed`: ровно 2 игрока, один `M` и один `F`.
- Повторное использование игрока в двух командах одного турнира запрещено.

Проверка выполняется и в UI админки (с отображением пола `M/F` при выборе), и в workflow.

### Сетка и результаты

- `generate_bracket`: олимпийская сетка до ближайшей степени двойки; при нечётном
  числе команд пустые слоты получают `bye` и победители автоматически переходят в следующий раунд.
- `update_match_score`: сохраняются сеты `[{ "a": 6, "b": 4 }, ...]`, определяется
  `winnerId`, победитель записывается в свободный слот матча следующего раунда.
- Если после изменения состава команда удаляется, сетка сбрасывается и генерируется заново.

После каждого dispatch в админке отображается «Отправлено, ожидайте обновления (10–60 сек)»
и выполняется опрос `data-tournaments.json` каждые 5 секунд до 2 минут. При ошибке
показывается понятное сообщение со ссылкой на вкладку Actions.

## Известные компромиссы

- **Задержка обновления 10–60 сек**: после push в `main` GitHub Pages пересобирает сайт.
- **Realtime отсутствует**: админка опрашивает JSON, а не получает push-уведомления.
- **Токен в `localStorage`**: допустимо для теста; для боевого режима нужен серверный прокси,
  чтобы PAT не хранился в браузере.
- **Лимит GitHub API**: 5000 запросов/час на IP для неавторизованных запросов
  (авторизованные — до 15000/час на токен).
- **GitHub Pages Hobby**: подходит для теста; публичный репозиторий, без приватного доступа.
