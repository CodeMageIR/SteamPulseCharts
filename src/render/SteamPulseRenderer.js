import RichText from "./RichText";
import TelegramTable from "./TelegramTable";

import { getDateTime } from "../utils/DateHelper";

export default class SteamPulseRenderer {
	constructor() {
		this.builder = new RichText();
	}

	header() {
		const date = getDateTime();

		this.builder
			.bold("🔑 قیمت کلید در ریجن‌های مختلف")
			.newLine()
			.newLine()
			.text(
				`📅 ${date.weekday}، ${date.day} ${date.month} ${date.year} - ⏰ ${date.time}`,
			)
			.newLine(2);
	}

	Links() {
		this.builder
			.newLine()
			.text("\u200F───────────────")
			.newLine()
			.text("🌐")
			.link(
				"صفحه کلید در مارکت استیم",
				"https://steamcommunity.com/market/listings/440/Mann%20Co.%20Supply%20Crate%20Key",
			)
			.bold(" • ")
			.link(
				"فروش تعداد عمده",
				"https://steamcommunity.com/market/multisell?appid=440&contextid=2&items[]=Mann%20Co.%20Supply%20Crate%20Key",
			);
	}

	Footer() {
		this.builder
			.newLine()
			.text("───────────────")
			.newLine()
			.text("💎 SteamPulse Charts")
			.newLine()
			.text("Made With ❤️ by ")
			.link("AresGame.ir", "https://aresgame.ir/")
			.bold(" • ")
			.link("Gaming-Club.ir", "https://gaming-club.ir/");
	}

	table(prices) {
		const table = new TelegramTable();

		table.headers(["🌍 Region", "💵 Price", "💰 Net Price", "📊 Change"]);

		for (const region of prices) {
			table.row([
				`${region.flag} ${region.name}`,
				region.price ? `${region.price.toFixed(2)} ${region.symbol}` : "—",
				region.net ? `${region.net.toFixed(2)} ${region.symbol}` : "—",
				this.formatChange(region.change),
			]);
		}

		this.builder.html(table.render());
	}

	iran(iran, prices) {
		const us = prices.find((region) => region.country === "US");

		this.builder.bold("\u200F🇮🇷 ایران").newLine();

		this.builder.text(`💰 قیمت: ${iran.price.toLocaleString("fa-IR")} تومان`);

		this.builder.newLine();

		if (iran.stock > 0) {
			this.builder.text(`📦 موجودی: ${iran.stock.toLocaleString("fa-IR")} عدد`);

			this.builder.newLine();
		}

		if (us?.net) {
			const ratio = Math.floor(iran.price / us.net);

			this.builder.text(
				`🔰 نرخ هر دلار شارژ شده: ${ratio.toLocaleString("fa-IR")}`,
			);
		}
	}

	render(data) {
		this.builder.clear();

		this.header();

		this.table(data.prices);

		if (data.iran) {
			this.builder.newLine(2);

			this.iran(data.iran, data.prices);
		}

		this.Links();

		this.Footer();

		return this.builder.build();
	}

	formatChange(diff) {
		if (diff === null || diff === undefined) {
			return "—";
		}

		if (diff > 0) {
			return `📈 +${diff.toFixed(2)}`;
		}

		if (diff < 0) {
			return `📉 ${diff.toFixed(2)}`;
		}

		return "➖";
	}
}
