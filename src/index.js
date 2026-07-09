import TelegramClient from "./telegram/TelegramClient";

import SteamApi from "./api/SteamAPI";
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

		/*
		const steam = new SteamApi();
		const history = new History(env.HISTORY);
		const telegram = new TelegramClient(env);

		const prices = [];

		for (const region of REGIONS) {
			const result = await steam.getPrice(region);

			const old = await history.get(region.code);

			let change = null;

			if (old) {
				change = Number(result.price - old.price);
			}

			prices.push({
				...region,
				price: result.price,
				change,
			});

			await history.set(region.code, {
				price: result.price,
			});
		}

		const renderer = new SteamPulseRenderer();

		const message = renderer.render({
			prices,
		});

		await telegram.send(message);

		return Response.json({
			success: true,
			prices,
		});*/

		const telegram = new TelegramClient(env);
		await telegram.send({
			html: `
<b>SteamPulse</b>

سلام مهندس 😎

این اولین تست Rich Message هست.
`,
		});

		return Response.json({
			success: true,
		});
	},
};
