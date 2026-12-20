# #177 Weather Dashboard Pro — Advanced

**SkyBoard** — a weather dashboard UI built with plain HTML, CSS, and JavaScript. Open `index.html` directly (file:// works); no server, no CDN, no external assets, fonts, or images. Charts are hand-drawn on canvas and weather icons are inline SVG.

Built by MITHAIGHAR TOUFIQ

## Honesty note — sample data

Every reading in this project is **fixed sample data** defined in `script.js` for 12 Indian cities (Tadipatri, Anantapur, Bengaluru, Hyderabad, Chennai, Mumbai, Delhi, Kolkata, Pune, Jaipur, Kochi, Lucknow). No weather API is called, nothing is live, and the sample-data label is shown in the banner, the hero panel, and the footer. Hourly and 7-day series are generated deterministically from each city's sample min/max with a seeded generator, so the demo is stable between reloads. Do not use it for travel, farming, or safety decisions.

## Features

- City list with live search (name or state), favourites-only filter, and sorting by name, hottest, coldest, or worst AQI
- Current sample conditions hero: temperature, feels-like, condition, today's low/high, inline SVG condition icon
- Favourites with persistence; unit toggle Celsius/Fahrenheit (conversion applied everywhere, including the chart)
- Hourly temperature chart (hand-drawn canvas: grid, area fill, min/max labels) plus a 24-hour strip with rain chance
- Conditions detail cards: humidity, wind speed/direction, AQI with band label and meter, UV index with band, sunrise, sunset, pressure, visibility
- Sample weather alerts for cities that have one (labelled as sample/demo text, never presented as official warnings)
- 7-day sample forecast cards with condition, high/low, and rain chance
- Compare two cities side by side with a temperature-difference summary
- Persistence in localStorage: selected city, favourites, unit, and compare pair survive reload; stored values are validated against the known city list on load
- All rendered text is HTML-escaped; responsive layout for phone and desktop

## Limits

- Sample data only — there is no live weather feed, no location detection, and no API key anywhere in the project
- AQI/UV band labels follow the common Indian AQI bands for display purposes; the underlying numbers are demo values
