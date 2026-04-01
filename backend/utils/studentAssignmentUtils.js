const pool = require('../config/database');

/**
 * Récupère les informations d'affectation d'un étudiant
 * Remplace la procédure stockée GetStudentAssignment
 */
const getStudentAssignment = async(studentId, schoolYear) => {
    try {
        const [rows] = await pool.query(`
            SELECT 
                sa.is_assigned,
                sa.assigned_date,
                sa.assigned_by,
                CONCAT(u.first_name, ' ', u.last_name) as assigned_by_name,
                sa.notes
            FROM student_assignments sa
            LEFT JOIN users u ON sa.assigned_by = u.id
            WHERE sa.student_id = ? 
            AND sa.school_year = ?
        `, [studentId, schoolYear]);

        return rows;
    } catch (error) {
        console.error('[ERROR] getStudentAssignment:', error);
        throw error;
    }
};

/**
 * Met à jour ou crée l'affectation d'un étudiant
 * Remplace la procédure stockée UpdateStudentAssignment
 */
const updateStudentAssignment = async(studentId, schoolYear, isAssigned, assignedBy, notes) => {
    try {
        const [result] = await pool.query(`
            INSERT INTO student_assignments (student_id, school_year, is_assigned, assigned_by, notes)
            VALUES (?, ?, ?, ?, ?)
            ON DUPLICATE KEY UPDATE
                is_assigned = VALUES(is_assigned),
                assigned_by = VALUES(assigned_by),
                notes = VALUES(notes),
                assigned_date = CURRENT_TIMESTAMP
        `, [studentId, schoolYear, isAssigned, assignedBy, notes]);

        return result;
    } catch (error) {
        console.error('[ERROR] updateStudentAssignment:', error);
        throw error;
    }
};

module.exports = {
    getStudentAssignment,
    updateStudentAssignment
};