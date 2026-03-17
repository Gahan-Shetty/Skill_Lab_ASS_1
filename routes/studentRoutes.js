const {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

const { parseBody, parseQuery } = require('../middleware/parser');

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

async function router(req, res) {
  const method = req.method.toUpperCase();
  const rawUrl = req.url;

  // Strip query string for path matching
  const pathname = rawUrl.split('?')[0];
  const query = parseQuery(rawUrl);

  // Log request
  console.log(`[${new Date().toISOString()}] ${method} ${rawUrl}`);

  // Route: /students
  if (pathname === '/students') {
    if (method === 'GET') {
      return getAllStudents(req, res, query);
    }
    if (method === 'POST') {
      try {
        const body = await parseBody(req);
        return createStudent(req, res, body);
      } catch (err) {
        return sendJSON(res, 400, { success: false, message: err.message });
      }
    }
    return sendJSON(res, 405, {
      success: false,
      message: `Method ${method} not allowed on /students`,
    });
  }

  // Route: /students/:id
  const match = pathname.match(/^\/students\/([^/]+)$/);
  if (match) {
    const id = match[1];

    if (method === 'GET') {
      return getStudentById(req, res, id);
    }
    if (method === 'PUT') {
      try {
        const body = await parseBody(req);
        return updateStudent(req, res, id, body);
      } catch (err) {
        return sendJSON(res, 400, { success: false, message: err.message });
      }
    }
    if (method === 'DELETE') {
      return deleteStudent(req, res, id);
    }
    return sendJSON(res, 405, {
      success: false,
      message: `Method ${method} not allowed on /students/:id`,
    });
  }

  // No route matched
  sendJSON(res, 404, {
    success: false,
    message: `Route '${method} ${pathname}' not found`,
  });
}

module.exports = router;
