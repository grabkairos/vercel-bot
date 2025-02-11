"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_telegram_bot_api_1 = __importDefault(require("node-telegram-bot-api"));
const botToken = "7178825833:AAHUiW2fuJejoc9IjpTXHB3XNDtdi0qtFC0";
const bot = new node_telegram_bot_api_1.default(botToken, { polling: true });
let botName;
const start = () => __awaiter(void 0, void 0, void 0, function* () {
    bot.getMe().then((user) => {
        botName = user.username.toString();
    });
    bot.on(`message`, (msg) => __awaiter(void 0, void 0, void 0, function* () {
        const chatId = msg.chat.id;
        const text = msg.text;
        const msgId = msg.message_id;
        const username = msg.from.username;
        const callbackQueryId = msg.id;
        switch (text) {
            case `/ping`:
                console.log("ping");
                bot.sendMessage(chatId, "pong");
                console.log("pong");
                break;
        }
    }));
});
start();
