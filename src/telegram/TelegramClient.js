export default class TelegramClient {
	constructor(env) {
		this.token = env.TELEGRAM_BOT_TOKEN;
		this.chatId2 = "-1003238553347";
		this.chatId = "-1001582058194";
	}

	async send(message) {
		const url = `https://api.telegram.org/bot${this.token}/sendMessage`;

		const response = await fetch(url, {
			method: "POST",

			headers: {
				"Content-Type": "application/json",
			},

			body: JSON.stringify({
				chat_id: this.chatId,
				text: message.text,
				entities: message.entities || [],
				disable_web_page_preview: true,
			}),
		});

		const data = await response.json();

		if (!data.ok) {
			throw new Error(`Telegram error: ${data.description}`);
		}

		return data;
	}
}
