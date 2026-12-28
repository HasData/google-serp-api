# Changelog

## 1.1.0

- Fixed: the `lr` list was rejected as invalid.
- Renamed: `@scrapeit-cloud/google-serp-api` is now `google-serp-scraper-api`.
- Changed: errors carry `statusCode` and `validationErrors`.
- Removed: `error.response`. Use `error.statusCode`.
- Added: a request timeout of 300 seconds.
