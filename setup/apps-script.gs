// Google Apps Script: получает заявку с сайта и присылает её на почту и в Telegram.
// Токен бота и chat id хранятся в «Свойствах скрипта», а не на сайте, поэтому их никто не увидит.
// Свойства: TG_TOKEN (токен от @BotFather), TG_CHAT (ваш chat id), EMAIL (куда слать письма).

function doPost(e) {
  var p = PropertiesService.getScriptProperties();
  var d = JSON.parse(e.postData.contents || "{}");
  var name = String(d.name || "").slice(0, 100);
  var contact = String(d.contact || "").slice(0, 200);
  var message = String(d.message || "").slice(0, 3000);
  if (!name || !contact || !message) return ContentService.createTextOutput("bad");

  // Простая защита от спама: не больше 20 заявок в час
  var cache = CacheService.getScriptCache();
  var n = Number(cache.get("count") || 0);
  if (n >= 20) return ContentService.createTextOutput("limit");
  cache.put("count", String(n + 1), 3600);

  var text = "Новая заявка с сайта\n\nИмя: " + name + "\nКонтакт: " + contact + "\n\n" + message;

  if (p.getProperty("EMAIL")) {
    MailApp.sendEmail(p.getProperty("EMAIL"), "Новая заявка: " + name, text);
  }
  if (p.getProperty("TG_TOKEN") && p.getProperty("TG_CHAT")) {
    UrlFetchApp.fetch("https://api.telegram.org/bot" + p.getProperty("TG_TOKEN") + "/sendMessage", {
      method: "post",
      payload: {chat_id: p.getProperty("TG_CHAT"), text: text},
      muteHttpExceptions: true
    });
  }
  return ContentService.createTextOutput("ok");
}

// Запустите эту функцию один раз вручную, чтобы проверить, что письмо и сообщение приходят
function test() {
  doPost({postData: {contents: JSON.stringify({name: "Тест", contact: "test@example.com", message: "Проверка заявки"})}});
}

// Запустите один раз после того, как нажали «Start» у своего бота: скрипт сам найдёт ваш chat id
// в последних сообщениях боту и сохранит его в свойство TG_CHAT.
function findChat() {
  var p = PropertiesService.getScriptProperties();
  var r = UrlFetchApp.fetch("https://api.telegram.org/bot" + p.getProperty("TG_TOKEN") + "/getUpdates", {muteHttpExceptions: true});
  var res = JSON.parse(r.getContentText());
  if (!res.ok) { Logger.log("Telegram ответил ошибкой: " + res.description + ". Проверьте TG_TOKEN в настройках проекта"); return; }
  var u = (res.result || []).filter(function (x) { return x.message && x.message.chat.type === "private"; });
  if (!u.length) { Logger.log("Сообщений нет: откройте бота в Telegram, нажмите Start (или напишите ему что-нибудь) и запустите снова"); return; }
  var chat = u[u.length - 1].message.chat;
  p.setProperty("TG_CHAT", String(chat.id));
  Logger.log("Готово: chat id сохранён для " + (chat.username ? "@" + chat.username : chat.first_name));
}
