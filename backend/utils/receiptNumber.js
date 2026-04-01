/**
 * Utilitaires pour la génération de numéros de reçu
 */

/**
 * Génère un numéro de reçu unique
 * @param {number} paymentId - ID du paiement
 * @param {string} prefix - Préfixe du reçu (optionnel)
 * @returns {string} Numéro de reçu formaté
 */
const generateReceiptNumber = (paymentId, prefix = 'REC') => {
    const timestamp = Date.now();
    const randomSuffix = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `${prefix}-${paymentId}-${timestamp}-${randomSuffix}`;
};

/**
 * Génère un numéro de reçu simple basé sur l'ID du paiement
 * @param {number} paymentId - ID du paiement
 * @returns {string} Numéro de reçu simple
 */
const generateSimpleReceiptNumber = (paymentId) => {
    return `REC-${paymentId}`;
};

/**
 * Génère un numéro de reçu avec date
 * @param {number} paymentId - ID du paiement
 * @param {Date} date - Date du paiement
 * @returns {string} Numéro de reçu avec date
 */
const generateReceiptNumberWithDate = (paymentId, date = new Date()) => {
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
    return `REC-${paymentId}-${dateStr}`;
};

module.exports = {
    generateReceiptNumber,
    generateSimpleReceiptNumber,
    generateReceiptNumberWithDate
};