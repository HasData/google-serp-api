"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.doRequest = exports.parseResponse = exports.buildQuery = void 0;
const { version } = require('../../package.json');
const TIMEOUT_MS = 300000;
const buildQuery = (params) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null) {
            return;
        }
        if (Array.isArray(value)) {
            const name = key.endsWith('[]') ? key : `${key}[]`;
            value.forEach((item) => query.append(name, item));
        }
        else {
            query.append(key, value);
        }
    });
    return query.toString();
};
exports.buildQuery = buildQuery;
const parseResponse = (body, statusCode) => {
    let result;
    try {
        result = JSON.parse(body);
    }
    catch {
        result = {};
    }
    const isOk = statusCode < 400 && result.requestMetadata && result.requestMetadata.status !== 'error';
    if (isOk && !result.error) {
        return result;
    }
    const details = (result.errors || []).map((e) => `${e.field}: ${e.message}`).join('; ');
    const message = details ? `Validation error: ${details}` : result.message || result.errorMessage || result.error;
    throw Object.assign(new Error(message || `Invalid response (HTTP ${statusCode})`), { statusCode }, details ? { validationErrors: result.errors } : {});
};
exports.parseResponse = parseResponse;
const doRequest = async (url, apiKey) => {
    const response = await fetch(url, {
        headers: {
            'x-api-key': apiKey,
            'User-Agent': `HasData-google-serp-node/${version}`,
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return (0, exports.parseResponse)(await response.text(), response.status);
};
exports.doRequest = doRequest;
//# sourceMappingURL=http.js.map