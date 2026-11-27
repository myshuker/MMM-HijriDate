# MMM-HijriDate

MagicMirror² module that shows today's date in the Hijri calendar (Arabic by default), e.g. `الخميس  ٥ جمادى الآخرة ١٤٤٨ هـ`.
No dependencies and no network access: it uses the browser's built-in `Intl` calendars.

## Install

Copy this folder to `MagicMirror/modules/MMM-HijriDate`, then add to `config/config.js`:

```js
{
  module: "MMM-HijriDate",
  position: "top_center",
  config: {
    // all optional
    locale: "ar-SA",
    numerals: "arab",
    showGregorian: true
  }
}
```

## Options

| Option | Default | Description |
|---|---|---|
| `locale` | `"ar-SA"` | `"ar-SA"` Arabic, `"en-US"` English names (Jumada I...) |
| `calendar` | `"islamic-umalqura"` | Saudi Umm al-Qura. Also `"islamic-civil"`, `"islamic"` |
| `numerals` | `"latn"` | `"latn"` = 0123, `"arab"` = ٠١٢٣ |
| `dayOffset` | `0` | `+1` / `-1` to match your local moon sighting |
| `showWeekday` | `true` | Show the weekday name |
| `showGregorian` | `false` | Small Gregorian date underneath |
| `gregorianLocale` | `"en-GB"` | Locale of the Gregorian line |
| `align` | `"left"` | `"left"`, `"center"` or `"right"`. Left keeps the date at the same place on every page |
| `bigDay` | `true` | Large day number next to month and year |
| `colorWeekday` | `"#4fc3f7"` | Weekday colour (light blue) |
| `colorDay` | `"#ffd54f"` | Big day number (gold) |
| `colorMonthYear` | `"#81c784"` | Month and year (green) |
| `colorGregorian` | `"#b0bec5"` | Gregorian line (blue-gray) |
| `colorFriday` | `"#ff8a65"` | Weekday colour on Friday (`null` = same as `colorWeekday`) |

Set any colour to `null` to use the default MagicMirror white/gray.
