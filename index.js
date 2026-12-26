const { Telegraf } = require('telegraf');
const express = require('express');

const token = process.env.BOT_TOKEN;
if (!token) {
  console.error('Ошибка: не задан BOT_TOKEN');
  process.exit(1);
}

const bot = new Telegraf(token);
const app = express();

// Мини-сервер, чтобы бесплатный хостинг видел, что бот жив
app.get('/', (req, res) => {
  res.send('VortexMOD is running 24/7');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Web server started on port ${PORT}`);
});

// --- ЗДЕСЬ НАЧИНАЮТСЯ ТВОИ КОМАНДЫ ---

bot.start((ctx) => {
  ctx.reply('Привет! Бот VortexMOD запущен и готов к работе.');
});

// Пример заготовки под твою будущую команду (раскомментируй когда нужно):
// bot.command('help', (ctx) => {
//   ctx.reply('Список команд VortexMOD пока пуст.');
// });

// --- КОНЕЦ БЛОКА КОМАНД ---

bot.launch()
  .then(() => console.log('VortexMOD успешно подключился к Telegram'))
  .catch((err) => console.error('Ошибка запуска:', err));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
