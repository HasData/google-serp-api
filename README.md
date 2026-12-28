# Google SERP API for Node.js

Get Google search results as JSON with the [Google SERP API](https://hasdata.com/apis/google-serp-api?utm_source=github&utm_medium=syndication&utm_campaign=google-serp-api) from HasData: organic results, ads, AI Overview, People Also Ask, local results and more.

[Get an API key](https://app.hasdata.com/sign-up?utm_source=github&utm_medium=syndication&utm_campaign=google-serp-api) | [API documentation](https://docs.hasdata.com/apis/google-serp/serp?utm_source=github&utm_medium=syndication&utm_campaign=google-serp-api)

## Install

```bash
npm install google-serp-scraper-api
```

## Quick start

```js
const GoogleSerpApi = require('google-serp-scraper-api');

const client = new GoogleSerpApi('YOUR_API_KEY');

const main = async () => {
  const results = await client.getSearchResults({
    q: 'coffee',
    location: 'Austin,Texas,United States',
    gl: 'us',
  });

  results.organicResults.forEach((result) => {
    console.log(result.position, result.title, result.link);
  });
};

main().catch((error) => console.log(error.message));
```

## Methods and parameters

| Method | What it does |
| --- | --- |
| `getSearchResults(params)` | Searches Google and returns the parsed results page |

Parameters:

| Parameter | What it does |
| --- | --- |
| `q` | Required. Search query |
| `location` | Google canonical location, for example `Austin,Texas,United States` |
| `gl`, `hl` | Two-letter country and language codes |
| `lr` | List of result languages, for example `["lang_en"]` |
| `domain` | Google domain, for example `google.com` |
| `deviceType` | `desktop`, `mobile` or `tablet` |
| `tbm` | Search type, for example images or news |
| `tbs` | Advanced filters, such as the time range |
| `start`, `num` | Result offset and number of results per page |

All parameters are in the documentation: [Google SERP API](https://docs.hasdata.com/apis/google-serp/serp?utm_source=github&utm_medium=syndication&utm_campaign=google-serp-api).

## Response

Shortened:

```json
{
  "requestMetadata": {"id": "ef3b4340-5292-412a-9f49-01d97ef3c7f3", "status": "ok"},
  "searchInformation": {"totalResults": 209, "queryDisplayed": "coffee"},
  "organicResults": [
    {
      "position": 1,
      "title": "Coffee",
      "link": "https://en.wikipedia.org/wiki/Coffee",
      "source": "Wikipedia",
      "snippet": "Coffee is a beverage brewed from roasted, ground coffee beans. Dark-colored and bitter,..."
    },
    {
      "position": 2,
      "title": "What is coffee? - NCA",
      "link": "https://www.aboutcoffee.org/origins/what-is-coffee/",
      "source": "About Coffee - National Coffee Association",
      "snippet": "What is coffee made of? Learn about the coffee tree, its lifespan, how it produces coffee..."
    }
  ],
  "relatedQuestions": [
    {"question": "What did Ellie leave at Joel's grave?"},
    {"question": "Which organ is most affected by coffee?"}
  ]
}
```

## Errors

The client throws an `Error` with the reason in `message` and the HTTP status in `statusCode`:

- **401**: the API key is wrong.
- **422**: a parameter is missing or invalid. The error also has `validationErrors`, a list with each field and the rule it broke.
- **429**: too many requests at the same time for your plan. Wait for a running request to finish, then try again.

```js
client.getSearchResults({}).catch((error) => {
  console.log(error.statusCode, error.message);
  console.log(error.validationErrors);
});
```

## Free plan

The free plan includes 1,000 credits every month, no credit card required. See [plans and pricing](https://hasdata.com/prices?utm_source=github&utm_medium=syndication&utm_campaign=google-serp-api).

## Migrating from @scrapeit-cloud/google-serp-api

This package was `@scrapeit-cloud/google-serp-api`, formerly Scrape-It.Cloud. Your API key stays the same.

```bash
npm uninstall @scrapeit-cloud/google-serp-api
npm install google-serp-scraper-api
```

```js
// before
const GoogleSerpApi = require('@scrapeit-cloud/google-serp-api');
// after
const GoogleSerpApi = require('google-serp-scraper-api');
```

## License

MIT

HasData is an independent service and is not affiliated with, endorsed by, or sponsored by Google LLC. Google is a trademark of its respective owner.
