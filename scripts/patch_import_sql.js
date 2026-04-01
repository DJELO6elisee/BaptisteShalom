/**
 * Insère les blocs BEPC générés dans import_college_students.sql
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const mainPath = path.join(root, 'import_college_students.sql');
const studentsPath = path.join(root, 'bepc_students.sql');
const enrollmentsPath = path.join(root, 'bepc_enrollments.sql');
const usersPath = path.join(root, 'bepc_users.sql');
const matriculesPath = path.join(root, 'bepc_assignment_matricules.txt');

let sql = fs.readFileSync(mainPath, 'utf8');
const students = fs.readFileSync(studentsPath, 'utf8');
const enrollments = fs.readFileSync(enrollmentsPath, 'utf8');
const users = fs.readFileSync(usersPath, 'utf8');
const matricules = fs.readFileSync(matriculesPath, 'utf8');

// 1. Après le dernier étudiant (E00635), insérer les étudiants BEPC
// On enlève d'abord le bloc qu'on a partiellement ajouté (5 premiers) pour le remplacer par le bloc complet
sql = sql.replace(
  /-- 3b\. INSERTION DES ÉTUDIANTS BEPC BLANC 2026[\s\S]*?-- Étudiant BEPC 5: AMIN TCHIMOU MARIE JEANNE[\s\S]*?'E00640', 'P00640'\s*\);\s*\n\n-- ============================================\n-- 4\. CRÉATION DES INSCRIPTIONS/,
  '-- 3b. INSERTION DES ÉTUDIANTS BEPC BLANC 2026 (depuis CSV)\n-- ============================================\n\n' + students + '\n\n-- ============================================\n-- 4. CRÉATION DES INSCRIPTIONS'
);

// 2. Après la dernière inscription (17000448P), insérer les enrollments BEPC
sql = sql.replace(
  /WHERE s\.registration_number = '17000448P'\s*\nLIMIT 1;\s*\n\n-- ============================================\n-- 5\. CRÉATION DES ASSIGNATIONS/,
  "WHERE s.registration_number = '17000448P'\nLIMIT 1;\n\n" + enrollments + '\n\n-- ============================================\n-- 5. CRÉATION DES ASSIGNATIONS'
);

// 3. Dans student_assignments, ajouter les matricules BEPC après '17000448P'
sql = sql.replace(
  /    '17000448P'\s*\n\)\s*\nON DUPLICATE KEY UPDATE\s*\n    is_assigned = 0/,
  "    '17000448P',\n" + matricules + '\n)\nON DUPLICATE KEY UPDATE \n    is_assigned = 0'
);

// 4. Après le dernier user (P00635), insérer les users BEPC
sql = sql.replace(
  /email = 'parent\.p00635@lapetiteacademie\.ci',\s*\n    first_name = 'ZOGBA',\s*\n    last_name = 'ROMUALD',\s*\n    contact = '\+2250748930914',\s*\n    updated_at = NOW\(\);\s*\n\n-- ============================================\n-- Lier les comptes/,
  "email = 'parent.p00635@lapetiteacademie.ci',\n    first_name = 'ZOGBA',\n    last_name = 'ROMUALD',\n    contact = '+2250748930914',\n    updated_at = NOW();\n\n" + users + '\n\n-- ============================================\n-- Lier les comptes'
);

fs.writeFileSync(mainPath, sql, 'utf8');
console.log('import_college_students.sql mis à jour avec les données BEPC.');
