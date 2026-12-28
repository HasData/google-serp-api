"use strict";
const const_1 = require("./const");
const utils_1 = require("./utils");
class GoogleSerpApi {
    constructor(apiKey) {
        this.apiKey = apiKey;
        if (!this.apiKey) {
            throw new Error('API Key is not provided');
        }
    }
    async getSearchResults(params) {
        const query = (0, utils_1.buildQuery)({ ...params, source: 'nodejs_sdk' });
        return (0, utils_1.doRequest)(`${const_1.GOOGLE_SERP_API}?${query}`, this.apiKey);
    }
    scrape(params) {
        return this.getSearchResults(params);
    }
}
module.exports = GoogleSerpApi;
//# sourceMappingURL=index.js.map