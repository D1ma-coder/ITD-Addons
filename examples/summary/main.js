// Два поля профиля используют один ответ API
const nick = me.username();
const total = me.followers();
const unread = notices.unread();
print(`@${nick} · Подписчиков — ${total}`);
if (unread > 0) print(`Новых уведомлений — ${unread}`);
