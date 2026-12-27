---
description: Раздел турниров — база игроков, роли, GitHub Actions
agent: build
---

Создай раздел турниров в основном проекте по плану из AGENTS.md:

1. `public/data-tournaments.json` — admins, players (lastName, firstName,
telegram, gender), tournaments.
2. `.github/workflows/update-tournaments.yml` — действия add/update/delete
для players и tournaments, add_team/remove_team (с валидацией типа и
gender для mixed), generate_bracket, update_match_score (продвижение
победителя), update_roles. Проверка actor в admins и ownerId.
3. Роуты `/tournaments`, `/tournaments/:id`, `/players`, `/admin` в
существующем роутере, общий layout и стили.
4. Публичная часть: список турниров с фильтрами, карточка с сеткой и
результатами, страница игроков (Фамилия, Имя, Telegram, Пол).
Статус draft скрыт. Форм записи нет.
5. Админка `/admin`: вход по PAT → username → роль; CRUD игроков (удаление —
super_admin); CRUD турниров + состав с валидацией single/doubles/mixed +
сетка + ввод результатов (мобильный UX, polling data-tournaments.json);
управление ролями (super_admin).
6. Проверить полный цикл и разграничение прав, включая отклонение микста
с двумя мужчинами.

Ограничения: роль participant/secretary не вводить; данные только через
workflow; токен — в localStorage; после dispatch — polling JSON.
