import TelegramClient from "./telegram/TelegramClient";

import SteamApi from "./api/SteamAPI";
import History from "./storage/History";

import SteamPulseRenderer from "./render/SteamPulseRenderer";

import { REGIONS } from "./constants/Regions";

import TelegramTable from "./render/TelegramTable.js";

export default {
	async fetch(request, env) {
		const url = new URL(request.url);
		if (url.pathname !== "/") {
			return new Response("Not Found", {
				status: 404,
			});
		}

		const telegram = new TelegramClient(env);
		const table = new TelegramTable();

		table.headers(["Name", "Price"]);

		table.row(["Steam", "$2.49"]);

		table.row(["Epic", "$1.99"]);

		await telegram.send({
			html: table.render(),
		});

		return Response.json({
			success: true,
		});
	},
};
