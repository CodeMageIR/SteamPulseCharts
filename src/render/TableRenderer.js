const FixedBOX = {
	TL: "┌",
	TR: "┐",
	BL: "└",
	BR: "┘",
	H: "─",
	V: "│",
	T: "┬",
	B: "┴",
	L: "├",
	R: "┤",
	C: "┼",
};

const BOX = {
	TL: "╭",
	TR: "╮",
	BL: "╰",
	BR: "╯",

	H: "─",
	V: "│",

	T: "┬",
	B: "┴",

	L: "├",
	R: "┤",

	C: "┼",
};

export default class TableRenderer {
	constructor() {
		this._headers = [];
		this._rows = [];
	}

	headers(headers = []) {
		this._headers = headers.map(String);

		return this;
	}

	row(row = []) {
		this._rows.push(row.map(String));

		return this;
	}

	rows(rows = []) {
		for (const row of rows) {
			this.row(row);
		}

		return this;
	}

	_getColumnWidths() {
		const widths = [];

		const rows = [this._headers, ...this._rows];

		for (const row of rows) {
			row.forEach((cell, index) => {
				const length = [...cell].length;

				widths[index] = Math.max(widths[index] || 0, length);
			});
		}

		return widths;
	}

	_renderRow(row, widths) {
		const cells = row.map((cell, index) => {
			return this._pad(cell, widths[index]);
		});

		return `│ ${cells.join(" │ ")} │`;
	}

	_pad(text, length) {
		const size = [...text].length;

		return text + " ".repeat(length - size);
	}

	_renderBorder(left, center, right, widths) {
		return (
			left + widths.map((width) => BOX.H.repeat(width + 2)).join(center) + right
		);
	}

	_renderHeader(widths) {
		return this._renderRow(this._headers, widths);
	}

	render() {
		const widths = this._getColumnWidths();

		const lines = [];

		lines.push(this._renderBorder(BOX.TL, BOX.T, BOX.TR, widths));

		lines.push(this._renderHeader(widths));

		lines.push(this._renderBorder(BOX.L, BOX.C, BOX.R, widths));

		this._rows.forEach((row, index) => {
			lines.push(this._renderRow(row, widths));

			if (index < this._rows.length - 1) {
				lines.push(this._renderBorder(BOX.L, BOX.C, BOX.R, widths));
			}
		});

		lines.push(this._renderBorder(BOX.BL, BOX.B, BOX.BR, widths));

		return lines.join("\n");
	}
}
