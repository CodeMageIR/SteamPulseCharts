const table = new TelegramTable();

table.headers(["ریجن", "قیمت", "تغییر"]);

table.row(["🇺🇸", "$2.49", "📈 +0.01"]);

table.row(["🇷🇺", "185 ₽", "📉 -0.20"]);

const blocks = table.build();
