import RichText from "./RichText";
import TableRenderer from "./TableRenderer";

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
			.text(
				`📅 ${date.weekday}، ${date.day} ${date.month} ${date.year} - ⏰ ${date.time}`,
			)
			.newLine(2);
	}

	table(prices) {
		const table = new TableRenderer();

		table.headers(["ریجن", "قیمت", "تغییر"]);

		for (const region of prices) {
			table.row([
				region.flag,
				region.price ? `${region.price.toFixed(2)} ${region.symbol}` : "—",
				"—",
			]);
		}

		this.builder.text(table.render());
	}

	render(data) {
		this.builder.clear();

		this.header();

		this.table(data.prices);

		return this.builder.build();
	}

	formatChange(diff) {
		if (diff === null || diff === undefined) {
			return "➖";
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
