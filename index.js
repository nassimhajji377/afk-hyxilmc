const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'hyxilMc.aternos.me',
  port: 30760,
  username: 'HyxilMC',
  auth: 'offline',
  version: false
});

let yaw = 0;

bot.on('spawn', () => {
  console.log('🟢 Bot joined');

  setInterval(() => {
    yaw += Math.PI / 8;
    bot.look(yaw, 0, true);

    bot.setControlState('forward', true);
    setTimeout(() => bot.setControlState('forward', false), 400);
  }, 20000);
});

bot.on('kicked', r => console.log('Kicked:', r));
bot.on('end', () => console.log('Disconnected'));
bot.on('error', e => console.log('Error:', e));
