/**
 * Utilitaires pour la génération de codes d'étudiant et de parent
 */

/**
 * Génère un code unique pour un étudiant
 * @param {string} firstName - Prénom de l'étudiant
 * @param {string} lastName - Nom de l'étudiant
 * @param {number} studentId - ID de l'étudiant
 * @returns {string} Code étudiant unique
 */
const generateStudentCode = (firstName, lastName, studentId) => {
    const timestamp = Date.now();
    const randomSuffix = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    return `STU-${initials}-${studentId}-${randomSuffix}`;
};

/**
 * Génère un code unique pour un parent
 * @param {string} firstName - Prénom du parent
 * @param {string} lastName - Nom du parent
 * @param {number} parentId - ID du parent
 * @returns {string} Code parent unique
 */
const generateParentCode = (firstName, lastName, parentId) => {
    const timestamp = Date.now();
    const randomSuffix = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
    return `PAR-${initials}-${parentId}-${randomSuffix}`;
};

/**
 * Génère un code simple pour un étudiant
 * @param {number} studentId - ID de l'étudiant
 * @returns {string} Code étudiant simple
 */
const generateSimpleStudentCode = (studentId) => {
    return `STU-${studentId}`;
};

/**
 * Génère un code simple pour un parent
 * @param {number} parentId - ID du parent
 * @returns {string} Code parent simple
 */
const generateSimpleParentCode = (parentId) => {
    return `PAR-${parentId}`;
};

module.exports = {
    generateStudentCode,
    generateParentCode,
    generateSimpleStudentCode,
    generateSimpleParentCode
};