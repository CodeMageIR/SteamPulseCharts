export default class RichText {
	constructor() {
		this._text = "";
		this._entities = [];
	}

	get offset() {
		return [...this._text].length;
	}

	build() {
		return {
			text: this._text,
			entities: this._entities,
		};
	}

	clear() {
		this._text = "";
		this._entities = [];

		return this;
	}

	text(value = "") {
		this._text += String(value);

		return this;
	}

	bold(value = "") {
		return this._addEntity("bold", value);
	}

	code(value = "") {
		return this._addEntity("code", value);
	}

	italic(value = "") {
		return this._addEntity("italic", value);
	}

	underline(value = "") {
		return this._addEntity("underline", value);
	}
	strikethrough(value = "") {
		return this._addEntity("strikethrough", value);
	}
	spoiler(value = "") {
		return this._addEntity("spoiler", value);
	}

	link(text = "", url = "") {
		return this._addEntity("text_link", text, {
			url,
		});
	}

	_addEntity(type, value, extra = {}) {
		value = String(value);

		this._entities.push({
			type,
			offset: this.offset,
			length: [...value].length,
			...extra,
		});

		this._text += value;

		return this;
	}
	newLine(count = 1) {
		this._text += "\n".repeat(count);

		return this;
	}
	space(count = 1) {
		this._text += " ".repeat(count);

		return this;
	}
	raw(text = "") {
		this._text += String(text);

		return this;
	}
}
