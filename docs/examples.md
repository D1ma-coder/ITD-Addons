# Примеры

[Главная](../README.md) · [Создание](create.md) · [Справочник](index.md) · [Язык](language.md) · [API](api.md) · [Примеры](examples.md) · [Права](safety.md)

## Готовые папки

| Проект | Исходник | Манифест |
| --- | --- | --- |
| Моя сводка | [Код](../examples/summary/main.js) | [JSON](../examples/summary/manifest.json) |
| Поиск по нику | [Код](../examples/lookup/main.js) | [JSON](../examples/lookup/manifest.json) |
| Мини-плеер | [Код](../mini-player/main.js) | [JSON](../mini-player/manifest.json) |

## Статистика ленты

Версия 3, сетевое разрешение `feed.read`. Замените значение tab в настройках на popular, following или clan.

```js
const tab = input("popular");
const posts = feed.count(tab);
const likes = feed.likes(tab);
const views = feed.views(tab);
print(`Постов — ${posts}`);
print(`Реакций — ${likes}`);
if (views > 0) print(`Просмотров — ${views}`);
```

## Найти автора

Версия 3, разрешение `search.read`. Для пустой выдачи появится только счётчик.

```js
const query = input("музыка");
const n = search.count(query);
const first = search.first(query);
print(`Найдено — ${n}`);
if (n > 0) print(`Первый результат — @${first}`);
```
