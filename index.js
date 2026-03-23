const TelegramBot = require('node-telegram-bot-api');
const token = '8782414158:AAHVFvu0eDYzxHoC8AwzJFHvUkX79BCh9OM'; 
const bot = new TelegramBot(token, {polling: true});

let users = {};

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, '🎉 اضغط /click عشان تكسب فلوس!');
});

bot.onText(/\/click/, (msg) => {
  const userId = msg.from.id;
  if(!users[userId]) users[userId] = {balance: 0};
  users[userId].balance += 0.01;
  bot.sendMessage(msg.chat.id, `💰 رصيدك: $${users[userId].balance.toFixed(2)}`);
});

console.log('Bot شغال!');
