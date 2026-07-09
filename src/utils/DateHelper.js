import { toJalaali } from "jalaali-js";

const MONTHS = [
	"فروردین",
	"اردیبهشت",
	"خرداد",
	"تیر",
	"مرداد",
	"شهریور",
	"مهر",
	"آبان",
	"آذر",
	"دی",
	"بهمن",
	"اسفند",
];

const WEEKDAYS = [
	"یکشنبه",
	"دوشنبه",
	"سه‌شنبه",
	"چهارشنبه",
	"پنجشنبه",
	"جمعه",
	"شنبه",
];

export function getDateTime() {
	const now = new Date();

	const tehran = new Date(
		now.toLocaleString("en-US", {
			timeZone: "Asia/Tehran",
		}),
	);

	const j = toJalaali(tehran);

	const weekday = WEEKDAYS[tehran.getDay()];

	const month = MONTHS[j.jm - 1];

	const time =
		String(tehran.getHours()).padStart(2, "0") +
		":" +
		String(tehran.getMinutes()).padStart(2, "0");

	return {
		weekday,
		day: j.jd,
		month,
		year: j.jy,
		time,
	};
}
