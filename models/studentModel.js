const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('crypto');

const DATA_FILE = path.join(__dirname, '../data/students.json');

// Read students from JSON file
function readStudents() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// Write students to JSON file
function writeStudents(students) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
}

// Generate a unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// Validate student fields
function validateStudent(data, requireAll = true) {
  const errors = [];
  const { name, email, course, year } = data;

  if (requireAll || name !== undefined) {
    if (!name || typeof name !== 'string' || name.trim() === '')
      errors.push('name is required and must be a non-empty string');
  }

  if (requireAll || email !== undefined) {
    if (!email || typeof email !== 'string')
      errors.push('email is required');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errors.push('email must be a valid format (e.g. user@example.com)');
  }

  if (requireAll || course !== undefined) {
    if (!course || typeof course !== 'string' || course.trim() === '')
      errors.push('course is required and must be a non-empty string');
  }

  if (requireAll || year !== undefined) {
    const y = Number(year);
    if (year === undefined || year === null || year === '')
      errors.push('year is required');
    else if (!Number.isInteger(y) || y < 1 || y > 4)
      errors.push('year must be an integer between 1 and 4');
  }

  return errors;
}

module.exports = { readStudents, writeStudents, generateId, validateStudent };
