export default class History {
	constructor(kv) {
		this.kv = kv;
	}

	async get(key) {
		const data = await this.kv.get(`price:${key}`);

		if (!data) {
			return null;
		}

		return JSON.parse(data);
	}

	async set(key, value) {
		await this.kv.put(`price:${key}`, JSON.stringify(value));
	}

	async remove(key) {
		await this.kv.delete(`price:${key}`);
	}

	async compare(key, currentPrice) {
		const old = await this.get(key);

		let diff = null;

		if (old) {
			diff = currentPrice - old.price;
		}

		await this.set(key, {
			price: currentPrice,
		});

		return {
			old,
			diff,
		};
	}
}
