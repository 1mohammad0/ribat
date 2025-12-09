const http = require('http');
const port = process.env.PORT || 3000;  // Render خودش PORT را می‌دهد

http.createServer((req, res) => {
  res.end("Bot is running"); // پاسخ ساده به هر درخواست
}).listen(port, () => {
  console.log("Web server listening on port", port);
});
