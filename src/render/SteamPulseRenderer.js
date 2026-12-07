import RichText from "./RichText";
import TelegramTable from "./TelegramTable";

import { getDateTime } from "../utils/DateHelper";

import { EMOJIS } from "../constants/Emoji.js";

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
			.text("\u200F🌐 ")
			.buttonactive(
				"صفحه کلید در مارکت استیم",
				"https://steamcommunity.com/market/listings/440/Mann%20Co.%20Supply%20Crate%20Key",
			)
			.text("  ")
			//.bold(" • ")
			.buttonactive(
				"فروش تعداد عمده",
				"https://steamcommunity.com/market/multisell?appid=440&contextid=2&items[]=Mann%20Co.%20Supply%20Crate%20Key",
			);
	}

	Footer() {
		this.builder
			.newLine()
			.text("───────────────")
			.newLine()
			//.premiumEmoji(EMOJIS.steampulse.logo)
			.text("💎 SteamPulse Charts")
			.newLine()
			.text("Made With ❤️ by ")
			.link("SteamPulse Team", "https://t.me/SteamPulse");
		/*.link("AresGame.ir", "https://aresgame.ir/")
			.bold(" • ")
			.link("Gaming-Club.ir", "https://gaming-club.ir/");*/
	}

	table(prices) {
		const table = new TelegramTable();

		table.headers(["🌍 Region", "💵 Price", "💰 Net Price", "📊 Change"]);

		for (const region of prices) {
			table.row([
				`${region.flag} ${region.name}`,
				region.price
					? `${new Intl.NumberFormat("en-US", {
							minimumFractionDigits: 2,
							maximumFractionDigits: 2,
						}).format(region.price)} ${region.symbol}`
					: "—",
				region.net ? `${region.net.toFixed(2)} ${region.symbol}` : "—",
				this.formatChange(region.change),
			]);
		}

		this.builder.html(table.render());
	}

	iran(iran, prices) {
		const us = prices.find((region) => region.country === "US");

		if (iran.stock > 0) {
			this.builder.bold("\u200F🇮🇷 ایران").newLine();

			this.builder
				.text("💰 قیمت: ")
				.code(iran.price.toLocaleString("en-US"))
				.text(" تومان");

			this.builder.newLine();

			//this.builder.text(`⏳ تغییر: ${this.formatChange(iran.change, 0)} تومان`);

			const changeText =
				iran.change == "➖"
					? "➖ بدون تغییر"
					: this.formatChange(iran.change, 0, " تومان");

			this.builder.text(`⏳ تغییر: ${changeText}`);

			this.builder.newLine();

			this.builder
				.text("📦 موجودی: ")
				.code(iran.stock.toLocaleString("en-US"))
				.text(" عدد ")
				//.bold(" • ")
				//.link("خرید", "https://aresgame.ir/product/tf2-key/")
				.buttonsuccess("خرید", "aresgame.ir/product/tf2-key")
				.button();

			this.builder.newLine();

			if (us?.net) {
				const ratio = Math.floor(iran.price / us.net);

				this.builder.text(
					`🔰 نرخ هر دلار شارژ شده: ${ratio.toLocaleString("en-US")} تومان`,
				);
			}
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

	formatChange(diff, digits = 2, suffix = "") {
		if (diff === null || diff === undefined) {
			return "➖";
		}

		const value = new Intl.NumberFormat("en-US", {
			maximumFractionDigits: digits,
		}).format(Math.abs(diff));

		if (diff > 0) {
			return `📈 +${value}${suffix}`;
		}

		if (diff < 0) {
			return `📉 -${value}${suffix}`;
		}

		return "➖";
	}
}
