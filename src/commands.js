
import { InlineKeyboard } from "grammy";

const ADMIN_ID = process.env.ADMIN_ID;
const SUPPORT = "https://t.me/milkiway_s";

const menu = new InlineKeyboard()
  .text("⭐ Telegram Stars", "stars").row()
  .text("💎 Telegram Premium", "premium").row()
  .text("🎁 Подарки", "gifts").row()
  .text("🛒 Мои заказы", "orders").row()
  .url("💬 Поддержка", SUPPORT);

export function registerCommands(bot) {

  bot.command("start", async (ctx) => {
    await ctx.reply(
      `🖤 MILKI LUXE

Добро пожаловать в мир эксклюзивных покупок!

⭐ Telegram Stars
💎 Telegram Premium
🎁 Коллекционные подарки

Выберите интересующий раздел ниже.`,
      { reply_markup: menu }
    );
  });

  bot.command("help", async (ctx) => {
    await ctx.reply(
      "🖤 MILKI LUXE\n\n/start — открыть магазин\n/support — связаться с поддержкой"
    );
  });

  bot.command("support", async (ctx) => {
    await ctx.reply("💬 Наша поддержка:", {
      reply_markup: new InlineKeyboard().url(
        "Написать @milkiway_s",
        SUPPORT
      )
    });
  });

  bot.callbackQuery("stars", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply(
      "⭐ TELEGRAM STARS\n\nВыберите нужное количество звёзд.\n\nСтоимость уточняйте у администратора.",
      {
        reply_markup: new InlineKeyboard()
          .text("50 ⭐", "buy_stars_50").row()
          .text("100 ⭐", "buy_stars_100").row()
          .text("250 ⭐", "buy_stars_250").row()
          .text("500 ⭐", "buy_stars_500").row()
          .text("⬅️ Главное меню", "home")
      }
    );
  });

  bot.callbackQuery("premium", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply(
      "💎 TELEGRAM PREMIUM\n\nВыберите подписку:\n\n⚠️ Для оформления Premium на 1 месяц не нужно передавать нам пароль, код входа или данные аккаунта. Покупка будет согласована через безопасный официальный способ.",
      {
        reply_markup: new InlineKeyboard()
          .text("1 месяц", "buy_premium_1").row()
          .text("3 месяца", "buy_premium_3").row()
          .text("6 месяцев", "buy_premium_6").row()
          .text("12 месяцев", "buy_premium_12").row()
          .text("⬅️ Главное меню", "home")
      }
    );
  });

  bot.callbackQuery("gifts", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply(
      "🎁 КОЛЛЕКЦИОННЫЕ ПОДАРКИ\n\nЗдесь будут представлены оригинальные Telegram-подарки с фотографиями, названиями и ценами.\n\nКаталог скоро пополнится!",
      {
        reply_markup: new InlineKeyboard()
          .text("Узнать о наличии", "gift_request").row()
          .text("⬅️ Главное меню", "home")
      }
    );
  });

  bot.callbackQuery("orders", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply(
      "🛒 МОИ ЗАКАЗЫ\n\nЧтобы узнать статус заказа, напишите нашей поддержке.",
      {
        reply_markup: new InlineKeyboard()
          .url("Связаться с администратором", SUPPORT)
          .row()
          .text("⬅️ Главное меню", "home")
      }
    );
  });

  bot.callbackQuery("home", async (ctx) => {
    await ctx.answerCallbackQuery();
    await ctx.reply("🖤 MILKI LUXE\n\nВыберите раздел:", {
      reply_markup: menu
    });
  });

  const requests = {
    buy_stars_50: "Покупка 50 Telegram Stars ⭐",
    buy_stars_100: "Покупка 100 Telegram Stars ⭐",
    buy_stars_250: "Покупка 250 Telegram Stars ⭐",
    buy_stars_500: "Покупка 500 Telegram Stars ⭐",
    buy_premium_1: "Telegram Premium на 1 месяц 💎",
    buy_premium_3: "Telegram Premium на 3 месяца 💎",
    buy_premium_6: "Telegram Premium на 6 месяцев 💎",
    buy_premium_12: "Telegram Premium на 12 месяцев 💎",
    gift_request: "Хочу узнать о наличии подарков 🎁"
  };

  for (const [action, product] of Object.entries(requests)) {
    bot.callbackQuery(action, async (ctx) => {
      await ctx.answerCallbackQuery();

      const user = ctx.from;
      const message =
        `🖤 MILKI LUXE — новая заявка\n\n` +
        `Товар: ${product}\n` +
        `Покупатель: ${user.first_name}\n` +
        `Username: @${user.username ?? "не указан"}\n` +
        `ID: ${user.id}`;

      if (ADMIN_ID) {
        await bot.api.sendMessage(ADMIN_ID, message);
      }

      await ctx.reply(
        "✨ Ваша заявка принята!\n\nДля уточнения цены и оформления покупки напишите администратору.",
        {
          reply_markup: new InlineKeyboard()
            .url("💬 Написать администратору", SUPPORT)
            .row()
            .text("⬅️ В магазин", "home")
        }
      );
    });
  }
}
