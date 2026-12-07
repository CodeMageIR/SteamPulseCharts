export default class TelegramClient {
	constructor(env) {
		this.token = env.TELEGRAM_BOT_TOKEN;
		this.chatIdChannel = "-1003238553347";
		this.chatIdTest = "-1001582058194";
		this.chatIdPV = "298938095";
	}

	async send(message, chatId = this.chatIdChannel) {
		console.log(message.html);

		const url = `https://api.telegram.org/bot${this.token}/sendRichMessage`;

		const response = await fetch(url, {
			method: "POST",

			headers: {
				"Content-Type": "application/json",
			},

			body: JSON.stringify({
				chat_id: chatId,
				rich_message: {
					html: message.html,
					//is_rtl: true,
				},
			}),
		});

		const data = await response.json();

		if (!data.ok) {
			throw new Error(`Telegram error: ${data.description}`);
		}

		return data;
	}
}
