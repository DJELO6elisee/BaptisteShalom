/**
 * Génère les INSERT SQL pour les candidats BEPC Blanc 2026 à partir du CSV.
 * Usage: node scripts/generate_bepc_import.js
 */
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DOMAIN = 'baptisteshalom.ci';
const PARENT_DEFAULT_PASSWORD = 'Parent123!';
const START_INDEX = 636; // E00636, P00636

const CLASS_MAP = { '3ème1': 6, '3ème2': 7 };

function parseCSVLine(line) {
  const tokens = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if ((c === ',' && !inQuotes) || (c === '\r' || c === '\n')) {
      tokens.push(current.trim());
      current = '';
      if (c === '\r' || c === '\n') break;
    } else {
      current += c;
    }
  }
  if (current !== '') tokens.push(current.trim());
  return tokens;
}

function parseName(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first_name: '', last_name: '' };
  if (parts.length === 1) return { first_name: parts[0], last_name: parts[0] };
  const last_name = parts[parts.length - 1];
  const first_name = parts.slice(0, -1).join(' ');
  return { first_name, last_name };
}

function escapeSql(s) {
  if (s == null || s === '') return '';
  return String(s).replace(/'/g, "''");
}

const csvPath = path.join(__dirname, '..', 'FICHIER-COLLECTE-DE-DONNEES-CANDIDATS-BEPC-BLANC-2026.csv');
const csv = fs.readFileSync(csvPath, 'utf8');
const lines = csv.split(/\r?\n/).filter(Boolean);

const rows = [];
for (let i = 1; i < lines.length; i++) {
  const tokens = parseCSVLine(lines[i]);
  const matricule = (tokens[4] || '').replace(/^"|"$/g, '').trim();
  if (!matricule) continue;
  const nomPrenoms = (tokens[5] || '').replace(/^"|"$/g, '').trim();
  const sexe = (tokens[6] || '').replace(/^"|"$/g, '').trim().toUpperCase();
  const codeClasse = (tokens[8] || '').replace(/^"|"$/g, '').trim();
  const classId = CLASS_MAP[codeClasse] || 6;
  const genderSql = sexe === 'M' ? "'M'" : sexe === 'F' ? "'F'" : 'NULL';
  const { first_name, last_name } = parseName(nomPrenoms);
  rows.push({
    matricule,
    first_name: escapeSql(first_name),
    last_name: escapeSql(last_name),
    genderSql,
    class_id: classId,
  });
}

const parentPasswordHash = bcrypt.hashSync(PARENT_DEFAULT_PASSWORD, 10);

const studentHashes = {};
rows.forEach((r) => {
  studentHashes[r.matricule] = bcrypt.hashSync(r.matricule, 10);
});

let sqlStudents = '';
let sqlEnrollments = '';
let sqlUsers = '';
const matricules = [];

rows.forEach((r, i) => {
  const n = START_INDEX + i;
  const eCode = 'E' + String(n).padStart(5, '0');
  const pCode = 'P' + String(n).padStart(5, '0');
  matricules.push(r.matricule);

  sqlStudents += `
-- Étudiant BEPC ${i + 1}: ${r.first_name} ${r.last_name}
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    '${r.first_name}', '${r.last_name}', ${r.genderSql},
    '${r.matricule}', 'onsite',
    'Parent ${r.first_name}', 'de ${r.last_name}', '+2250000000000', '+2250000000000',
    '${eCode}', '${pCode}'
);
`;

  sqlEnrollments += `
-- Inscription BEPC ${i + 1}: ${r.matricule} -> class_id ${r.class_id}
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, ${r.class_id}, NOW(), 'active', '2025-2026', 1
FROM students s
WHERE s.registration_number = '${r.matricule}'
LIMIT 1;
`;

  const studentHash = studentHashes[r.matricule];
  sqlUsers += `
-- Compte élève BEPC ${i + 1}: ${eCode}
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.${eCode.toLowerCase()}@${DOMAIN}',
    '${r.first_name}',
    '${r.last_name}',
    '${studentHash}',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.${eCode.toLowerCase()}@${DOMAIN}',
    first_name = '${r.first_name}',
    last_name = '${r.last_name}',
    updated_at = NOW();

-- Compte parent BEPC ${i + 1}: ${pCode}
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.${pCode.toLowerCase()}@${DOMAIN}',
    'Parent ${r.first_name}',
    'de ${r.last_name}',
    '+2250000000000',
    '${parentPasswordHash}',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.${pCode.toLowerCase()}@${DOMAIN}',
    first_name = 'Parent ${r.first_name}',
    last_name = 'de ${r.last_name}',
    contact = '+2250000000000',
    updated_at = NOW();
`;
});

const sqlAssignments = matricules.map((m) => `    '${m}'`).join(',\n');

const out = {
  students: sqlStudents.trim(),
  enrollments: sqlEnrollments.trim(),
  users: sqlUsers.trim(),
  assignmentMatricules: sqlAssignments,
  count: rows.length,
};

const root = path.join(__dirname, '..');
fs.writeFileSync(path.join(root, 'bepc_import_generated.json'), JSON.stringify(out, null, 2), 'utf8');
fs.writeFileSync(path.join(root, 'bepc_students.sql'), out.students, 'utf8');
fs.writeFileSync(path.join(root, 'bepc_enrollments.sql'), out.enrollments, 'utf8');
fs.writeFileSync(path.join(root, 'bepc_users.sql'), out.users, 'utf8');
fs.writeFileSync(path.join(root, 'bepc_assignment_matricules.txt'), out.assignmentMatricules, 'utf8');

console.log('Généré:', rows.length, 'élèves. Fichiers: bepc_*.sql, bepc_assignment_matricules.txt');
