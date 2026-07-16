export default class History {
	constructor(env) {
		this.kv = env.HISTORY;
		this.data = {};
	}

	async load() {
		this.data = (await this.kv.get("prices", "json")) ?? {};
	}

	get(key) {
		return this.data[key] ?? null;
	}

	set(key, value) {
		this.data[key] = value;
	}

	async save() {
		await this.kv.put("prices", JSON.stringify(this.data));
	}
}
