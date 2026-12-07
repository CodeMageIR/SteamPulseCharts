export default class RichText {
	constructor() {
		this._html = "";
	}

	build() {
		return {
			html: this._html,
		};
	}

	clear() {
		this._html = "";

		return this;
	}

	escape(value = "") {
		return String(value)
			.replace(/&/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;");
	}

	text(value = "") {
		this._html += this.escape(value);

		return this;
	}

	raw(value = "") {
		return this.text(value);
	}

	html(value = "") {
		this._html += String(value);

		return this;
	}

	bold(value = "") {
		this._html += `<b>${this.escape(value)}</b>`;

		return this;
	}

	italic(value = "") {
		this._html += `<i>${this.escape(value)}</i>`;

		return this;
	}

	underline(value = "") {
		this._html += `<u>${this.escape(value)}</u>`;

		return this;
	}

	strikethrough(value = "") {
		this._html += `<s>${this.escape(value)}</s>`;

		return this;
	}

	spoiler(value = "") {
		this._html += `<tg-spoiler>${this.escape(value)}</tg-spoiler>`;

		return this;
	}

	code(value = "") {
		this._html += `<code>${this.escape(value)}</code>`;

		return this;
	}

	link(text = "", url = "") {
		this._html += `<a href="${this.escape(url)}">${this.escape(text)}</a>`;

		return this;
	}

	newLine(count = 1) {
		this._html += "<br>".repeat(count);

		return this;
	}

	space(count = 1) {
		this._html += "&nbsp;".repeat(count);

		return this;
	}
	hr(count = 1) {
		this._html += "<hr/>".repeat(count);

		return this;
	}

	premiumEmoji(emoji, fallback = "⚜️") {
		this._html += "<tg-emoji emoji-id='5801103041264358391'></tg-emoji>";

		return this;
	}
	buttonsuccess(text = "", url = "") {
		this._html += `<tg-button style="success" url="${this.escape(url)}">${this.escape(text)}</tg-button>`;
		return this;
	}
	buttondanger(text = "", url = "") {
		this._html += `<tg-button style="danger" url="${this.escape(url)}">${this.escape(text)}</tg-button>`;
		return this;
	}
	buttonactive(text = "", url = "") {
		this._html += `<tg-button style="primary" url="${this.escape(url)}">${this.escape(text)}</tg-button>`;
		return this;
	}
	button() {
		this.html += `<tg-button style="success" url="https://t.me">url</tg-button>`;
		return this;
	}
}
