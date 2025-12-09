const mineflayer = require('mineflayer');

// تنظیمات اتصال
function createBot() {
  console.log("Connecting to server...");

  const bot = mineflayer.createBot({
    host: process.env.MC_HOST,      // آدرس سرور
    port: parseInt(process.env.MC_PORT), // پورت سرور
    username: process.env.MC_USERNAME,   // اسم ربات
    version: false // تشخیص خودکار نسخه
  });

  bot.on('spawn', () => {
    console.log("Bot spawned successfully.");
    startAntiAFK(bot);
  });

  bot.on('error', err => console.log("Bot error:", err));
  bot.on('end', () => {
    console.log("Disconnected. Reconnecting in 5 seconds...");
    setTimeout(createBot, 5000);
  });
}

// فانکشن ضد AFK
function startAntiAFK(bot) {
  console.log("Anti-AFK started.");

  setInterval(() => {
    if (!bot.entity) return;

    // تکان دادن سر
    const yaw = bot.entity.yaw + (Math.random() - 0.5) * 1.0;
    const pitch = bot.entity.pitch + (Math.random() - 0.5) * 0.3;
    bot.look(yaw, pitch, false);

    // پرش گاه‌به‌گاه
    if (Math.random() < 0.3) {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 300);
    }

    console.log("Anti-AFK action executed.");
  }, 5000); // هر 5 ثانیه یک حرکت
}

createBot();
