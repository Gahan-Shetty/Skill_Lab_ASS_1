const http = require('http');
const router = require('./routes/studentRoutes');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  try {
    await router(req, res);
  } catch (err) {
    console.error('Unhandled server error:', err);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ success: false, message: 'Internal Server Error' }));
  }
});

server.listen(PORT, () => {
  console.log(`\n🎓 Student Management API running at http://localhost:${PORT}`);
  console.log(`📁 Data persisted to ./data/students.json`);
  console.log('\nAvailable routes:');
  console.log('  GET    /students               – Get all students (supports ?page, ?limit, ?year, ?course, ?name)');
  console.log('  POST   /students               – Create a student');
  console.log('  GET    /students/:id           – Get a student by ID');
  console.log('  PUT    /students/:id           – Update a student');
  console.log('  DELETE /students/:id           – Delete a student\n');
});
