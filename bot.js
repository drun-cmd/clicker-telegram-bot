
const TelegramBot = require("node-telegram-bot-api");

// Токен храним в переменных окружения
const TOKEN = process.env.BOT_TOKEN;

if (!TOKEN) {
  throw new Error("Не задан BOT_TOKEN");
}

const bot = new TelegramBot(TOKEN, { polling: true });

const GAME_URL = "https://clicker-server-d69x.onrender.com";

bot.onText(/\/start/, (msg) => {
  const keyboard = {
    inline_keyboard: [
      [{ text: "🎮 Играть", web_app: { url: GAME_URL } }],
      [
        { text: "👤 Профиль", callback_data: "profile" },
        { text: "🏆 Рейтинг", callback_data: "rating" }
      ],
      [{ text: "ℹ️ Помощь", callback_data: "help" }]
    ]
  };

  bot.sendMessage(
    msg.chat.id,
    "🎮 CLICKER\n\n" +
    "👋 Добро пожаловать!\n\n" +
    "💰 Зарабатывай монеты.\n" +
    "⚡ Улучшай свои возможности.\n" +
    "🏆 Соревнуйся с другими игроками!\n\n" +
    "🚀 Твой путь к вершине начинается здесь!",
    {
      reply_markup: keyboard
    }
  );
});

bot.on("callback_query", async (query) => {
  const chatId = query.message.chat.id;

  if (query.data === "profile") {
    await bot.sendMessage(chatId, "👤 Твой профиль скоро появится!");
  }

  if (query.data === "rating") {
    await bot.sendMessage(chatId, "🏆 Рейтинг скоро появится!");
  }

  if (query.data === "help") {
    await bot.sendMessage(
      chatId,
      "ℹ️ Нажми 🎮 Играть, чтобы открыть кликер."
    );
  }

  await bot.answerCallbackQuery(query.id);
});

console.log("CLICKER BOT запущен!");

