function hello(request) {
  const name = request.query.get('name') ?? 'world';
  return {
    headers: { 'content-type': 'text/plain; charset=utf-8' },
    body: `Hello, ${name}!`,
  };
}

module.exports = { hello };
