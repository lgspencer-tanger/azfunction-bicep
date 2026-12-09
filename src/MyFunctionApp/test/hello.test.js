const assert = require('node:assert/strict');
const test = require('node:test');
const { HttpRequest } = require('@azure/functions');
const { hello } = require('../hello');

function request(query = '') {
  return new HttpRequest({
    method: 'GET',
    url: `http://localhost:7071/api/hello${query}`,
  });
}

test('greets the world as plain text when no name is supplied', () => {
  const response = hello(request());
  assert.equal(response.body, 'Hello, world!');
  assert.equal(response.headers['content-type'], 'text/plain; charset=utf-8');
});

test('greets a name containing an encoded space', () => {
  assert.equal(hello(request('?name=Azure%20Functions')).body, 'Hello, Azure Functions!');
});

test('preserves an explicitly empty name', () => {
  assert.equal(hello(request('?name=')).body, 'Hello, !');
});
