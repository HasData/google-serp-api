import { GOOGLE_SERP_API } from './const';
import { buildQuery, doRequest } from './utils';
import * as hdType from './types';

class GoogleSerpApi {
  constructor(private apiKey: string) {
    if (!this.apiKey) {
      throw new Error('API Key is not provided');
    }
  }

  public async getSearchResults(params: hdType.GetSearchResultsParams): Promise<any> {
    const query = buildQuery({ ...params, source: 'nodejs_sdk' });

    return doRequest(`${GOOGLE_SERP_API}?${query}`, this.apiKey);
  }

  public scrape(params: hdType.GetSearchResultsParams): Promise<any> {
    return this.getSearchResults(params);
  }
}

export = GoogleSerpApi;
