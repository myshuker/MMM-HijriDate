/* MMM-HijriDate - shows today's date in the Hijri (Islamic) calendar.
 * Pure front-end module: uses the browser's built-in Intl calendars, no node_helper needed.
 */
Module.register("MMM-HijriDate", {
	defaults: {
		header: "",
		locale: "ar-SA", // "ar-SA" (Arabic), "en-US" (English month names), ...
		calendar: "islamic-umalqura", // Saudi Umm al-Qura. Or "islamic-civil" / "islamic"
		numerals: "latn", // "latn" = 0123, "arab" = ٠١٢٣
		dayOffset: 0, // +1 / -1 to match your local moon sighting
		showWeekday: true,
		showGregorian: false, // small Gregorian date underneath
		gregorianLocale: "en-GB",
		align: "left", // "left" | "center" | "right" (left matches most modules; center moves when the column width changes)
		bigDay: true, // large day number, month + year next to it
		// colours (any CSS colour, or null to keep the default white/gray)
		colorWeekday: "#4fc3f7", // light blue
		colorDay: "#ffd54f", // gold
		colorMonthYear: "#81c784", // green
		colorGregorian: "#b0bec5", // blue-gray
		colorFriday: "#ff8a65" // weekday colour on Friday (null = same as colorWeekday)
	},

	getStyles() {
		return ["MMM-HijriDate.css"];
	},

	start() {
		// check every 30s so the date flips right after midnight
		setInterval(() => this.updateDom(), 30 * 1000);
	},

	fmt(date, opts, locale, calendar) {
		const tag = `${locale || this.config.locale}-u-ca-${calendar || this.config.calendar}-nu-${this.config.numerals}`;
		return new Intl.DateTimeFormat(tag, opts);
	},

	getDom() {
		const c = this.config;
		const now = new Date(Date.now() + c.dayOffset * 86400000);
		const wrapper = document.createElement("div");
		wrapper.className = "hijri";
		// Fixed alignment: the block no longer shifts when other modules make the column wider/narrower
		wrapper.style.textAlign = c.align;
		const dir = c.locale.startsWith("ar") ? "rtl" : "ltr"; // text direction only, not alignment

		if (c.showWeekday) {
			const wd = document.createElement("div");
			wd.className = "hijri-weekday dimmed";
			wd.dir = dir;
			wd.textContent = this.fmt(now, { weekday: "long" }).format(now);
			wd.style.color = (now.getDay() === 5 && c.colorFriday) || c.colorWeekday || "";
			wrapper.appendChild(wd);
		}

		const main = document.createElement("div");
		main.className = "hijri-main bright";
		main.dir = dir;
		if (c.bigDay) {
			const parts = this.fmt(now, { day: "numeric", month: "long", year: "numeric", era: "short" }).formatToParts(now);
			const get = (t) => (parts.find((p) => p.type === t) || {}).value || "";
			const day = document.createElement("span");
			day.className = "hijri-day";
			day.textContent = get("day");
			const rest = document.createElement("span");
			rest.className = "hijri-rest";
			rest.textContent = `${get("month")} ${get("year")} ${get("era")}`.trim();
			day.style.color = c.colorDay || "";
			rest.style.color = c.colorMonthYear || "";
			main.append(day, rest);
		} else {
			main.textContent = this.fmt(now, { day: "numeric", month: "long", year: "numeric" }).format(now);
			main.style.color = c.colorMonthYear || "";
		}
		wrapper.appendChild(main);

		if (c.showGregorian) {
			const g = document.createElement("div");
			g.className = "hijri-greg dimmed";
			g.style.color = c.colorGregorian || "";
			if (!c.gregorianLocale.startsWith("ar")) g.dir = "ltr"; // keep "26 November 2026" order inside an RTL block
			g.textContent = new Intl.DateTimeFormat(c.gregorianLocale, { day: "numeric", month: "long", year: "numeric" }).format(new Date());
			wrapper.appendChild(g);
		}
		return wrapper;
	}
});
