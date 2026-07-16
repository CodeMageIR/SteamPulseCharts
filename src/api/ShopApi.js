export default class ShopAPI {
	async get() {
		const response = await fetch(
			"https://api.codemage.ir/Projects/SteamPulse/ShopData/",
		);

		if (!response.ok) {
			throw new Error("Shop API failed");
		}

		const json = await response.json();

		if (!json.Key) {
			return null;
		}

		if (Date.now() / 1000 - json.LastUpdate > 178200) {
			return null;
		}

		return {
			price: json.Key - 1,
			stock: json.KeyStock,
		};
	}
}
