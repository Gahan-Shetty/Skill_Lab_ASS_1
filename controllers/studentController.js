const {
  readStudents,
  writeStudents,
  generateId,
  validateStudent,
} = require('../models/studentModel');

// Helper: send JSON response
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// POST /students
function createStudent(req, res, body) {
  const errors = validateStudent(body, true);
  if (errors.length) {
    return sendJSON(res, 400, { success: false, message: errors.join('; ') });
  }

  const students = readStudents();

  // Check for duplicate email
  const emailExists = students.some(
    (s) => s.email.toLowerCase() === body.email.toLowerCase()
  );
  if (emailExists) {
    return sendJSON(res, 409, {
      success: false,
      message: 'A student with this email already exists',
    });
  }

  const now = new Date().toISOString();
  const newStudent = {
    id: generateId(),
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    course: body.course.trim(),
    year: Number(body.year),
    createdAt: now,
    updatedAt: now,
  };

  students.push(newStudent);
  writeStudents(students);

  sendJSON(res, 201, { success: true, data: newStudent });
}

// GET /students
function getAllStudents(req, res, query) {
  let students = readStudents();

  // Filtering by year
  if (query.year !== undefined) {
    const yearFilter = Number(query.year);
    if (!isNaN(yearFilter)) {
      students = students.filter((s) => s.year === yearFilter);
    }
  }

  // Filtering by course (case-insensitive partial match)
  if (query.course) {
    students = students.filter((s) =>
      s.course.toLowerCase().includes(query.course.toLowerCase())
    );
  }

  // Filtering by name (case-insensitive partial match)
  if (query.name) {
    students = students.filter((s) =>
      s.name.toLowerCase().includes(query.name.toLowerCase())
    );
  }

  const total = students.length;

  // Pagination
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || total || 1;
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginated = students.slice(startIndex, endIndex);

  sendJSON(res, 200, {
    success: true,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    data: paginated,
  });
}

// GET /students/:id
function getStudentById(req, res, id) {
  const students = readStudents();
  const student = students.find((s) => s.id === id);
  if (!student) {
    return sendJSON(res, 404, {
      success: false,
      message: `No student found with id '${id}'`,
    });
  }
  sendJSON(res, 200, { success: true, data: student });
}

// PUT /students/:id
function updateStudent(req, res, id, body) {
  const students = readStudents();
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return sendJSON(res, 404, {
      success: false,
      message: `No student found with id '${id}'`,
    });
  }

  const errors = validateStudent(body, true);
  if (errors.length) {
    return sendJSON(res, 400, { success: false, message: errors.join('; ') });
  }

  // Check duplicate email (excluding current student)
  const emailExists = students.some(
    (s, i) => i !== index && s.email.toLowerCase() === body.email.toLowerCase()
  );
  if (emailExists) {
    return sendJSON(res, 409, {
      success: false,
      message: 'Another student already has this email',
    });
  }

  const updated = {
    ...students[index],
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    course: body.course.trim(),
    year: Number(body.year),
    updatedAt: new Date().toISOString(),
  };

  students[index] = updated;
  writeStudents(students);
  sendJSON(res, 200, { success: true, data: updated });
}

// DELETE /students/:id
function deleteStudent(req, res, id) {
  const students = readStudents();
  const index = students.findIndex((s) => s.id === id);
  if (index === -1) {
    return sendJSON(res, 404, {
      success: false,
      message: `No student found with id '${id}'`,
    });
  }

  const deleted = students.splice(index, 1)[0];
  writeStudents(students);
  sendJSON(res, 200, {
    success: true,
    message: `Student '${deleted.name}' deleted successfully`,
    data: deleted,
  });
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
