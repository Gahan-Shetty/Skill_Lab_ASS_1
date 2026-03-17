// Parses JSON body from incoming request
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON in request body'));
      }
    });
    req.on('error', reject);
  });
}

// Parses query string into an object
function parseQuery(urlString) {
  const qIndex = urlString.indexOf('?');
  if (qIndex === -1) return {};
  const params = new URLSearchParams(urlString.slice(qIndex + 1));
  const result = {};
  for (const [key, value] of params.entries()) {
    result[key] = value;
  }
  return result;
}

module.exports = { parseBody, parseQuery };
