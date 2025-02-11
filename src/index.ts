import TelegramBot, { CallbackQuery } from 'node-telegram-bot-api';

const botToken = "7178825833:AAHUiW2fuJejoc9IjpTXHB3XNDtdi0qtFC0"

const bot = new TelegramBot(botToken, { polling: true });

let botName;

const start = async () => {

  bot.getMe().then((user: any) => {
    botName = user.username!.toString()
  })

  bot.on(`message`, async (msg: any) => {
    const chatId = msg.chat.id!
    const text = msg.text!
    const msgId = msg.message_id!
    const username: string = msg.from!.username!
    const callbackQueryId = msg.id!

    switch (text) {

      case `/ping`:
        console.log("ping");
        bot.sendMessage(chatId, "pong")
        console.log("pong");
        break;
    }
  })
}

start()