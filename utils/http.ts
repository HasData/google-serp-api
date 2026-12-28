// The path is relative to the compiled file in build/utils
const { version } = require('../../package.json');

const TIMEOUT_MS = 300000;

export const buildQuery = (params: Record<string, any>): string => {
  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return;
    }

    if (Array.isArray(value)) {
      // Without [] the API rejects lists
      const name = key.endsWith('[]') ? key : `${key}[]`;
      value.forEach((item) => query.append(name, item));
    } else {
      query.append(key, value);
    }
  });

  return query.toString();
};

export const parseResponse = (body: string, statusCode: number): any => {
  let result: any;

  try {
    result = JSON.parse(body);
  } catch {
    result = {};
  }

  const isOk = statusCode < 400 && result.requestMetadata && result.requestMetadata.status !== 'error';

  if (isOk && !result.error) {
    return result;
  }

  const details = (result.errors || []).map((e: any) => `${e.field}: ${e.message}`).join('; ');
  const message = details ? `Validation error: ${details}` : result.message || result.errorMessage || result.error;

  throw Object.assign(
    new Error(message || `Invalid response (HTTP ${statusCode})`),
    { statusCode },
    details ? { validationErrors: result.errors } : {},
  );
};

export const doRequest = async (url: string, apiKey: string): Promise<any> => {
  const response = await fetch(url, {
    headers: {
      'x-api-key': apiKey,
      'User-Agent': `HasData-google-serp-node/${version}`,
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  return parseResponse(await response.text(), response.status);
};
