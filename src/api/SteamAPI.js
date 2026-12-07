export default class SteamApi {
	parsePrice(value) {
		if (typeof value !== "string" || !value.trim()) {
			return null;
		}

		const normalized = value
			.replace(/[\u00a0\u202f\s]/g, "")
			.replace(/[^0-9,.-]/g, "");

		if (!normalized || !/\d/.test(normalized)) {
			return null;
		}

		const separators = [...normalized.matchAll(/[,.]/g)];
		let number = normalized;

		if (separators.length) {
			const lastSeparator = separators[separators.length - 1][0];
			const lastIndex = normalized.lastIndexOf(lastSeparator);
			const decimals = normalized.length - lastIndex - 1;
			const hasBothSeparators = normalized.includes(",") && normalized.includes(".");

			if (hasBothSeparators || (decimals > 0 && decimals <= 2)) {
				number =
					normalized.slice(0, lastIndex).replace(/[,.]/g, "") +
					"." +
					normalized.slice(lastIndex + 1);
			} else {
				number = normalized.replace(/[,.]/g, "");
			}
		}

		const price = Number(number);
		return Number.isFinite(price) ? price : null;
	}

	async getPrice(region) {
		const params = new URLSearchParams({
			appid: "440",
			country: region.country,
			currency: String(region.currency),
			market_hash_name: "Mann Co. Supply Crate Key",
		});

		const response = await fetch(
			`https://steamcommunity.com/market/priceoverview/?${params.toString()}`,
		);

		if (!response.ok) {
			throw new Error(`Steam request failed (${response.status})`);
		}

		const json = await response.json();

		if (!json.success) {
			return null;
		}

		let price = this.parsePrice(json.lowest_price);

		if (price === null) {
			return null;
		}

		// Steam returns Russian RUB prices scaled by 100 in this response.
		if (region.id === "ru") {
			price /= 100;
		}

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
						...(data ?? {
							price: null,
							net: null,
							tax: null,
						}),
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
