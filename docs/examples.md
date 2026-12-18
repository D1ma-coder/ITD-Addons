# Примеры

[Главная](../README.md) · [Создание](create.md) · [Справочник](index.md) · [Язык](language.md) · [API](api.md) · [Примеры](examples.md) · [Права](safety.md)

## Готовые папки

| Проект | Исходник | Манифест |
| --- | --- | --- |
| Моя сводка | [Код](../examples/summary/main.itd) | [JSON](../examples/summary/manifest.json) |
| Поиск по нику | [Код](../examples/lookup/main.itd) | [JSON](../examples/lookup/manifest.json) |
| Автоподписка v1 | [Код](../auto-follow/main.itd) | [JSON](../auto-follow/manifest.json) |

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

## Локальная настройка чтения

Версия 1, разрешения `posts.match` и `posts.collapse`. Оба правила сравнения используют общее право только один раз.

```text
textSize 18
highlight концерт
collapse спойлер
```

---

[Главная](../README.md) · [Создание](create.md) · [Справочник](index.md) · [Язык](language.md) · [API](api.md) · [Примеры](examples.md) · [Права](safety.md)
