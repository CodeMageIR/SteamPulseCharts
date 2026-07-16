export default class TelegramTable {
	constructor() {
		this._headers = [];
		this._rows = [];
	}

	headers(values = []) {
		this._headers = values.map(String);

		return this;
	}

	row(values = []) {
		this._rows.push(values.map(String));

		return this;
	}

	escape(value = "") {
		return String(value)
			.replace(/&/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;");
	}

	render() {
		let html = `<table bordered striped>`;

		if (this._headers.length) {
			html += "<thead><tr>";

			for (const cell of this._headers) {
				html += `<th align="left">${this.escape(cell)}</th>`;
			}

			html += "</tr></thead>";
		}

		html += "<tbody>";

		for (const row of this._rows) {
			html += "<tr>";

			for (const cell of row) {
				html += `<td align="left">${this.escape(cell)}</td>`;
			}

			html += "</tr>";
		}

		html += "</tbody>";
		html += "</table>";

		return html;
	}
}
