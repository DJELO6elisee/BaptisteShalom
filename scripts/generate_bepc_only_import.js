/**
 * Génère import_college_students.sql BEPC-only :
 * - 1 niveau : 3ème
 * - 2 classes : 3ème1 (id 1), 3ème2 (id 2)
 * - 70 élèves du CSV BEPC Blanc 2026
 */
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DOMAIN = 'baptisteshalom.ci';
const PARENT_DEFAULT_PASSWORD = 'Parent123!';
const CLASS_MAP = { '3ème1': 1, '3ème2': 2 };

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
  const classId = CLASS_MAP[codeClasse] || 1;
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
  const n = i + 1;
  const eCode = 'E' + String(n).padStart(5, '0');
  const pCode = 'P' + String(n).padStart(5, '0');
  matricules.push(r.matricule);

  sqlStudents += `
-- Étudiant ${n}: ${r.first_name} ${r.last_name}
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
-- Inscription ${n}: ${r.matricule} -> class_id ${r.class_id}
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, ${r.class_id}, NOW(), 'active', '2025-2026', 1
FROM students s
WHERE s.registration_number = '${r.matricule}'
LIMIT 1;
`;

  const studentHash = studentHashes[r.matricule];
  sqlUsers += `
-- Compte élève ${n}: ${eCode}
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

-- Compte parent ${n}: ${pCode}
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

const sqlAssignmentsMatricules = matricules.map((m) => `    '${m}'`).join(',\n');

const header = `-- ============================================
-- Script d'importation des élèves du collège
-- Candidats BEPC Blanc 2026 uniquement (FICHIER-COLLECTE-DE-DONNEES-CANDIDATS-BEPC-BLANC-2026.csv)
-- 1 niveau : 3ème | 2 classes : 3ème1, 3ème2 | 70 élèves
-- Domaine courriel: baptisteshalom.ci
-- ============================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- ============================================
-- 1. CRÉATION DU NIVEAU 3ème
-- ============================================

INSERT INTO levels (name, display_name, order_index, created_at, updated_at)
VALUES ('3e', '3ème', 1, NOW(), NOW())
ON DUPLICATE KEY UPDATE
    display_name = '3ème',
    order_index = 1,
    updated_at = NOW();

-- ============================================
-- 2. CRÉATION DES CLASSES (3ème1, 3ème2)
-- ============================================

INSERT INTO classes (id, name, level_id, academic_year, created_at)
SELECT 1, '3è1', l.id, '2025-2026', NOW()
FROM levels l WHERE l.name = '3e'
ON DUPLICATE KEY UPDATE
    name = '3è1',
    level_id = (SELECT l2.id FROM levels l2 WHERE l2.name = '3e' LIMIT 1),
    academic_year = '2025-2026';

INSERT INTO classes (id, name, level_id, academic_year, created_at)
SELECT 2, '3è2', l.id, '2025-2026', NOW()
FROM levels l WHERE l.name = '3e'
ON DUPLICATE KEY UPDATE
    name = '3è2',
    level_id = (SELECT l2.id FROM levels l2 WHERE l2.name = '3e' LIMIT 1),
    academic_year = '2025-2026';

-- ============================================
-- 2b. UTILISATEUR SYSTÈME (pour created_by / assigned_by)
-- ============================================
INSERT INTO users (id, email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    1,
    'admin@baptisteshalom.ci',
    'Admin',
    'Système',
    '\$2a\$10\$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'admin',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'admin@baptisteshalom.ci',
    first_name = 'Admin',
    last_name = 'Système',
    updated_at = NOW();

-- ============================================
-- 3. INSERTION DES ÉTUDIANTS (70 élèves BEPC)
-- ============================================
`;

const enrollmentsSection = `
-- ============================================
-- 4. CRÉATION DES INSCRIPTIONS (ENROLLMENTS)
-- ============================================
${sqlEnrollments.trim()}
`;

const assignmentsSection = `
-- ============================================
-- 5. CRÉATION DES ASSIGNATIONS D'ÉTUDIANTS
-- ============================================

-- Par défaut, tous les étudiants sont non affectés (is_assigned = 0)
INSERT INTO student_assignments (student_id, school_year, is_assigned, assigned_date, assigned_by)
SELECT s.id, '2025-2026', 0, NOW(), 1
FROM students s
WHERE s.registration_number IN (
${sqlAssignmentsMatricules}
);
`;

const usersSection = `
-- ============================================
-- 6. CRÉATION DES COMPTES UTILISATEURS
-- ============================================
${sqlUsers.trim()}
`;

const footer = `
-- ============================================
-- Lier les comptes utilisateur étudiants aux enregistrements students
-- ============================================
UPDATE students s
JOIN users u ON LOWER(s.student_code) = SUBSTRING_INDEX(SUBSTRING_INDEX(u.email, '@', 1), '.', -1)
SET s.user_id = u.id
WHERE u.role = 'student' AND s.user_id IS NULL;

COMMIT;

-- ============================================
-- FIN DU SCRIPT
-- ============================================
`;

const fullSql = header + sqlStudents.trim() + enrollmentsSection + assignmentsSection + usersSection + footer;

const outPath = path.join(__dirname, '..', 'import_college_students.sql');
fs.writeFileSync(outPath, fullSql, 'utf8');

console.log('Généré:', rows.length, 'élèves. Fichier:', outPath);
if (rows.length !== 70) {
  console.warn('Attention: attendu 70 élèves, trouvé', rows.length);
}
