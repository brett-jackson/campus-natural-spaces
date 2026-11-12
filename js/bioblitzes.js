// Bioblitz events at each space, by space id (see js/spaces.js), as YYYY-MM-DD dates.
// Maintained by hand; marked on each space's Trends chart. scripts/update_trends_cache.py reads it
// too (adding exact totals around each event), so keep it valid JSON: no trailing commas.
window.BIOBLITZES = {};
