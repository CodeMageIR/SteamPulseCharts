export default class SteamApi {
	async getPrice(region) {
		const url =
			"https://steamcommunity.com/market/itemordershistogram" +
			`?country=${region.country}` +
			"&language=english" +
			`&currency=${region.currency}` +
			"&item_nameid=1" +
			"&two_factor=0";

		const response = await fetch(url);

		if (!response.ok) {
			throw new Error(`Steam request failed (${response.status})`);
		}

		const json = await response.json();

		if (!json.sell_order_graph?.length) {
			return null;
		}

		const price = Number(json.sell_order_graph[0][0]);

		return {
			price,
			net: price / 1.15,
			tax: price - price / 1.15,
		};
	}
	async getPrices(regions) {
		const prices = await Promise.all(
			regions.map(async (region) => {
				try {
					const data = await this.getPrice(region);

					return {
						...region,
						...data,
					};
				} catch {
					return {
						...region,
						price: null,
						net: null,
						tax: null,
					};
				}
			}),
		);

		return prices;
	}
}
