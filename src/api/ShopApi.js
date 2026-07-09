export default class ShopApi {
	async getData() {
		const response = await fetch(
			"https://api.codemage.ir/Projects/SteamPulse/ShopData/",
		);

		if (!response.ok) {
			throw new Error(`Shop API failed (${response.status})`);
		}

		const json = await response.json();

		return json;
	}
}
