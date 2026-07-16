import TelegramClient from "./telegram/TelegramClient";

import SteamApi from "./api/SteamAPI";
import ShopApi from "./api/ShopApi.js";

import History from "./storage/History";

import SteamPulseRenderer from "./render/SteamPulseRenderer";

import { REGIONS } from "./constants/Regions";

export default {
	async fetch(request, env) {
		const url = new URL(request.url);

		if (url.pathname !== "/") {
			return new Response("Not Found", {
				status: 404,
			});
		}

		const telegram = new TelegramClient(env);

		const steam = new SteamApi();

		const shop = new ShopApi();

		const history = new History(env);

		await history.load();

		/* ---------------- Steam ---------------- */

		const prices = await steam.getPrices(REGIONS);

		for (const region of prices) {
			const old = history.get(region.id);

			region.change = old ? region.price - old.price : null;

			if (region.price !== null) {
				history.set(region.id, {
					price: region.price,
					updated: Date.now(),
				});
			}
		}

		/* ---------------- Iran ---------------- */

		const iran = await shop.get();

		if (iran) {
			const old = history.get("ir");

			iran.change = old ? iran.price - old.price : null;

			history.set("ir", {
				price: iran.price,
				updated: Date.now(),
			});
		}

		/* ---------------- Render ---------------- */

		const renderer = new SteamPulseRenderer();

		const message = renderer.render({
			prices,
			iran,
		});

		/* ---------------- Save ---------------- */

		await history.save();

		/* ---------------- Telegram ---------------- */

		await telegram.send(message);

		return Response.json({
			success: true,
		});
	},
};
