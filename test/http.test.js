const assert = require('node:assert');
const test = require('node:test');
const { buildQuery, parseResponse } = require('../build/utils/http');

test('lists and booleans are sent in the form the API accepts', () => {
  const query = buildQuery({
    one: ['a'], 'two[]': ['b'], flag: false, skipped: undefined,
  });

  assert.deepStrictEqual([...new URLSearchParams(query)], [
    ['one[]', 'a'],
    ['two[]', 'b'],
    ['flag', 'false'],
  ]);
});

test('a validation error names the field', () => {
  const errors = [{ rule: 'required', field: 'q', message: 'required validation failed' }];

  assert.throws(() => parseResponse(JSON.stringify({ errors }), 422), {
    message: 'Validation error: q: required validation failed',
    statusCode: 422,
    validationErrors: errors,
  });
});

test('an API message and an HTML error page both become errors', () => {
  assert.throws(() => parseResponse('{"message":"Invalid api key"}', 401), { message: 'Invalid api key', statusCode: 401 });
  assert.throws(() => parseResponse('<html></html>', 502), { message: 'Invalid response (HTTP 502)', statusCode: 502 });
});

test('a failed scrape keeps the reason from the API', () => {
  const body = { requestMetadata: { status: 'error' }, errorMessage: 'The target domain does not resolve' };

  assert.throws(() => parseResponse(JSON.stringify(body), 400), { message: 'The target domain does not resolve', statusCode: 400 });
});
