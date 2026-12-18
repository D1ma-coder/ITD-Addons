# Примеры

[Главная](../README.md) · [Создание](create.md) · [Справочник](index.md) · [Язык](language.md) · [API](api.md) · [Примеры](examples.md) · [Права](safety.md)

## Готовые папки

| Проект | Исходник | Манифест |
| --- | --- | --- |
| Моя сводка | [Код](../examples/summary/main.itd) | [JSON](../examples/summary/manifest.json) |
| Поиск по нику | [Код](../examples/lookup/main.itd) | [JSON](../examples/lookup/manifest.json) |
| Автоподписка v2 | [Код](../auto-follow/main.itd) | [JSON](../auto-follow/manifest.json) |

## Статистика ленты

Версия 2, единственное разрешение `feed.read`. Замените значение tab в настройках на popular, following или clan.

```text
input tab popular
let posts = feed.count $tab
let likes = feed.likes $tab
let views = feed.views $tab
print Постов — {posts}
print Реакций — {likes}
if views > 0 then print Просмотров — {views}
```

## Найти автора

Версия 2, разрешение `search.read`. Для пустой выдачи появится только счётчик.

```text
input query музыка
let n = search.count $query
let first = search.first $query
print Найдено — {n}
if n > 0 then print Первый результат — @{first}
```

## Автоподписка

```itd
on feed.visible do follow
```

Команда занимает весь файл main.itd. Её нельзя совмещать с чтением данных, выводом или параметрами. Клиент проверяет профили видимых авторов и может подписаться или отправить заявку от вашего имени. Лимит задаёт пользователь в приложении от 1 до 30 попыток в сутки, по умолчанию 10. Для нескольких включённых аддонов действует наименьший лимит аккаунта. [Подробнее](../auto-follow/README.md)

---

[Главная](../README.md) · [Создание](create.md) · [Справочник](index.md) · [Язык](language.md) · [API](api.md) · [Примеры](examples.md) · [Права](safety.md)
