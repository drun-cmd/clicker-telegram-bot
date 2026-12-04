const TelegramBot = require("node-telegram-bot-api");
const http = require("http");

const TOKEN = process.env.BOT_TOKEN;
const GAME_URL = "https://clicker-server-d69x.onrender.com";

if (!TOKEN) throw new Error("Не задан BOT_TOKEN");

const bot = new TelegramBot(TOKEN, { polling: true });

const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("CLICKER BOT IS ONLINE");
});

server.listen(process.env.PORT || 3000, "0.0.0.0");

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id,
    "🎮 CLICKER\n\nДобро пожаловать! Зарабатывай монеты и улучшай свои возможности.",
    {
      reply_markup: {
        inline_keyboard: [
          [{ text: "🎮 Играть", web_app: { url: GAME_URL } }],
          [
            { text: "👤 Профиль", callback_data: "profile" },
            { text: "🏆 Рейтинг", callback_data: "rating" }
          ],
          [{ text: "ℹ️ Помощь", callback_data: "help" }]
        ]
      }
    }
  );
});

bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;

  if (query.data === "profile")
    await bot.sendMessage(chatId, "👤 Профиль скоро появится!");

  if (query.data === "rating")
    await bot.sendMessage(chatId, "🏆 Рейтинг скоро появится!");

  if (query.data === "help")
    await bot.sendMessage(chatId, "ℹ️ Нажми 🎮 Играть.");

  await bot.answerCallbackQuery(query.id);
});

console.log("CLICKER BOT запущен!");
