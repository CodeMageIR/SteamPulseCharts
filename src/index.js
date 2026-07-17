import TelegramClient from "./telegram/TelegramClient";

import SteamApi from "./api/SteamAPI";
import ShopApi from "./api/ShopApi";

import History from "./storage/History";

import SteamPulseRenderer from "./render/SteamPulseRenderer";

import { REGIONS } from "./constants/Regions";

async function run(env) {
	const telegram = new TelegramClient(env);

	const steam = new SteamApi();

	const shop = new ShopApi();

	const history = new History(env);

	await history.load();

	/* ---------------- Steam ---------------- */

	const prices = await steam.getPrices(REGIONS);

	for (const region of prices) {
		if (region.price !== null) {
			const previous = history.get(region.id);

			region.change = previous ? region.price - previous.price : null;

			history.set(region.id, {
				price: region.price,
				updated: Date.now(),
			});
		} else {
			region.change = null;
		}
	}

	/* ---------------- Iran ---------------- */

	const iran = await shop.get();

	if (iran) {
		const previous = history.get("ir");

		iran.change = previous ? iran.price - previous.price : null;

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
}

export default {
	async fetch(request, env) {
		const url = new URL(request.url);

		if (url.pathname !== "/") {
			return new Response("Not Found", {
				status: 404,
			});
		}

		await run(env);

		return Response.json({
			merssage: "tesyt",
			success: true,
		});
	},

	async scheduled(event, env, ctx) {
		ctx.waitUntil(run(env));
	},
};
