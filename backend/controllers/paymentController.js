const pool = require('../config/database');
const axios = require('axios');
const apiUrl = "https://www.pay.moneyfusion.net/MON_Ecommerce/f8ebd53a28ac7ce0/pay/";
const { getCurrentSchoolYear } = require('../config/schoolYear');
const emailService = require('../services/emailService');

// Fonction utilitaire pour traduire les méthodes de paiement
const getPaymentMethodLabel = (method) => {
    switch (method) {
        case 'cash':
            return 'Espèces';
        case 'check':
            return 'Chèque';
        case 'transfer':
            return 'Virement';
        case 'Monnaie Fusion':
            return 'Monnaie Fusion';
        default:
            return method || 'Espèces';
    }
};

const paymentController = {
        // Obtenir tous les paiements
        getAllPayments: async(req, res) => {
            try {
                let query = `
                SELECT p.*, s.first_name, s.last_name, s.registration_number
                FROM payments p
                JOIN students s ON p.student_id = s.id
            `;
                const params = [];
                if (req.query.school_year) {
                    query += ' WHERE p.school_year = ?';
                    params.push(req.query.school_year);
                }
                query += ' ORDER BY p.payment_date DESC';
                const [payments] = await pool.query(query, params);
                res.json(payments);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        },

        // Obtenir tous les paiements avec informations utilisateur pour statistiques
        getAllPaymentsForStats: async(req, res) => {
            try {
                const schoolYear = req.query.school_year || '2024-2025'; // Valeur par défaut

                const query = `
                SELECT p.*, s.first_name, s.last_name, s.registration_number,
                       u.first_name as user_first_name, u.last_name as user_last_name
                FROM payments p
                JOIN students s ON p.student_id = s.id
                LEFT JOIN users u ON p.created_by = u.id
                WHERE p.school_year = ?
                ORDER BY p.payment_date DESC
            `;
                const [payments] = await pool.query(query, [schoolYear]);
                res.json(payments);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        },

        // Obtenir un paiement par ID
        getPaymentById: async(req, res) => {
            try {
                const [payment] = await pool.query(`
                SELECT p.*, s.first_name, s.last_name, s.registration_number
                FROM payments p
                JOIN students s ON p.student_id = s.id
                WHERE p.id = ?
            `, [req.params.id]);

                if (payment.length === 0) {
                    return res.status(404).json({ message: 'Paiement non trouvé' });
                }
                res.json(payment[0]);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        },

        // Créer un paiement de versement
        createInstallmentPayment: async(req, res) => {
            console.log('=== DÉBUT PAIEMENT VERSEMENT ===');
            console.log('Données reçues:', req.body);

            const { level_installment_id, student_id, amount_paid, payment_method, description } = req.body;

            if (!level_installment_id || !student_id || !amount_paid || !payment_method) {
                return res.status(400).json({
                    message: 'level_installment_id, student_id, amount_paid et payment_method sont requis'
                });
            }

            const connection = await pool.getConnection();
            try {
                await connection.beginTransaction();

                // Vérifier que le versement existe
                const [installment] = await connection.query(
                    'SELECT * FROM level_installments WHERE id = ?', [level_installment_id]
                );

                if (installment.length === 0) {
                    await connection.rollback();
                    return res.status(404).json({ message: 'Versement non trouvé' });
                }

                // Vérifier que l'étudiant existe et est inscrit
                const [student] = await connection.query(
                    `SELECT s.*, e.class_id, e.school_year
                    FROM students s
                    JOIN enrollments e ON s.id = e.student_id
                    WHERE s.id = ? AND e.status = 'active'`, [student_id]
                );

                if (student.length === 0) {
                    await connection.rollback();
                    return res.status(404).json({ message: 'Étudiant non trouvé ou non inscrit' });
                }

                const schoolYear = student[0].school_year || getCurrentSchoolYear();

                // Vérifier le solde du versement
                const [balance] = await connection.query(
                    `SELECT * FROM student_installment_balances 
                    WHERE level_installment_id = ? AND student_id = ? AND school_year = ?`, [level_installment_id, student_id, schoolYear]
                );

                if (balance.length === 0) {
                    await connection.rollback();
                    return res.status(404).json({ message: 'Solde du versement non trouvé' });
                }

                const currentBalance = balance[0].balance;

                if (currentBalance <= 0) {
                    await connection.rollback();
                    return res.status(400).json({ message: 'Ce versement est déjà entièrement payé' });
                }

                // Calculer le montant réellement nécessaire pour ce versement
                const amountNeededForThisInstallment = Math.min(amount_paid, currentBalance);
                const surplus = Math.max(0, amount_paid - currentBalance);

                console.log('[DEBUG INSTALLMENT] Calculs:', {
                    amount_paid,
                    currentBalance,
                    amountNeededForThisInstallment,
                    surplus
                });

                // Enregistrer le paiement pour ce versement
                const [paymentResult] = await connection.query(
                    `INSERT INTO installment_payments 
                    (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                    VALUES (?, ?, ?, ?, 'completed', ?, ?, ?)`, [level_installment_id, student_id, amountNeededForThisInstallment, payment_method, description, req.user.id, schoolYear]
                );

                // Mettre à jour le solde de ce versement
                // CORRECTION: Utiliser une formule qui calcule correctement le nouveau balance
                // Étape 1: Mettre à jour amount_paid
                await connection.query(`
                    UPDATE student_installment_balances 
                    SET amount_paid = amount_paid + ?,
                        last_payment_date = NOW()
                    WHERE student_id = ? 
                    AND level_installment_id = ? 
                    AND school_year = ?
                `, [amountNeededForThisInstallment, student_id, level_installment_id, schoolYear]);

                // Étape 2: Mettre à jour balance en utilisant la nouvelle valeur de amount_paid
                await connection.query(`
                    UPDATE student_installment_balances 
                    SET balance = total_amount - amount_paid
                    WHERE student_id = ? 
                    AND level_installment_id = ? 
                    AND school_year = ?
                `, [student_id, level_installment_id, schoolYear]);

                // Si il y a un surplus, l'appliquer aux versements suivants
                if (surplus > 0) {
                    console.log('[DEBUG INSTALLMENT] Surplus détecté:', surplus, 'FCFA');

                    // Récupérer tous les versements non soldés pour cet étudiant, ordonnés par numéro
                    const [remainingInstallments] = await connection.query(`
                        SELECT sib.*, li.installment_number, li.due_date
                        FROM student_installment_balances sib
                        JOIN level_installments li ON sib.level_installment_id = li.id
                        WHERE sib.student_id = ? 
                        AND sib.school_year = ? 
                        AND sib.balance > 0
                        AND li.installment_number > ?
                        ORDER BY li.installment_number
                    `, [student_id, schoolYear, installment[0].installment_number]);

                    console.log('[DEBUG INSTALLMENT] Versements restants trouvés:', remainingInstallments.length);

                    let remainingSurplus = surplus;

                    for (const remainingInstallment of remainingInstallments) {
                        if (remainingSurplus <= 0) break;

                        const amountToApply = Math.min(remainingSurplus, remainingInstallment.balance);

                        console.log('[DEBUG INSTALLMENT] Application du surplus:', {
                            installment_number: remainingInstallment.installment_number,
                            balance_avant: remainingInstallment.balance,
                            amountToApply,
                            remainingSurplus
                        });

                        // Créer un paiement pour ce versement
                        await connection.query(`
                            INSERT INTO installment_payments 
                            (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                            VALUES (?, ?, ?, ?, 'completed', ?, ?, ?)
                        `, [remainingInstallment.level_installment_id, student_id, amountToApply, payment_method, `Surplus du versement ${installment[0].installment_number} - ${amountToApply} FCFA`, req.user.id, schoolYear]);

                        // Mettre à jour le solde
                        // CORRECTION: Utiliser une approche en deux étapes pour le balance
                        // Étape 1: Mettre à jour amount_paid
                        await connection.query(`
                            UPDATE student_installment_balances 
                            SET amount_paid = amount_paid + ?,
                                last_payment_date = NOW()
                            WHERE student_id = ? 
                            AND level_installment_id = ? 
                            AND school_year = ?
                        `, [amountToApply, student_id, remainingInstallment.level_installment_id, schoolYear]);

                        // Étape 2: Mettre à jour balance en utilisant la nouvelle valeur de amount_paid
                        await connection.query(`
                            UPDATE student_installment_balances 
                            SET balance = total_amount - amount_paid
                            WHERE student_id = ? 
                            AND level_installment_id = ? 
                            AND school_year = ?
                        `, [student_id, remainingInstallment.level_installment_id, schoolYear]);

                        remainingSurplus -= amountToApply;
                        console.log('[DEBUG INSTALLMENT] Surplus appliqué, reste:', remainingSurplus);
                    }
                }

                // Marquer les versements en retard (procédure temporairement désactivée)
                // await connection.query(
                //     'CALL MarkOverdueInstallments(?)', [schoolYear]
                // );

                await connection.commit();

                // Récupérer les informations mises à jour
                const [updatedBalance] = await connection.query(
                    `SELECT sib.*, li.installment_number, li.due_date
                    FROM student_installment_balances sib
                    JOIN level_installments li ON sib.level_installment_id = li.id
                    WHERE sib.level_installment_id = ? AND sib.student_id = ? AND sib.school_year = ?`, [level_installment_id, student_id, schoolYear]
                );

                res.status(201).json({
                    message: 'Paiement de versement enregistré avec succès',
                    payment_id: paymentResult.insertId,
                    installment_number: installment[0].installment_number,
                    amount_paid: amountNeededForThisInstallment,
                    surplus_applied: surplus,
                    remaining_balance: updatedBalance[0] ? updatedBalance[0].balance : 0,
                    payment_method: payment_method
                });

            } catch (error) {
                await connection.rollback();
                console.error('Erreur lors du paiement de versement:', error);
                res.status(500).json({ message: error.message });
            } finally {
                connection.release();
            }
        },

        // Créer un nouveau paiement
        createPayment: async(req, res) => {
                console.log('=== DÉBUT PAIEMENT ===');
                console.log('Données reçues:', req.body);
                console.log('[DEBUG SERVER] Montant reçu:', req.body.amount, 'Type:', typeof req.body.amount);

                // Vérifier que l'utilisateur est authentifié
                if (!req.user || !req.user.id) {
                    return res.status(401).json({ message: 'Utilisateur non authentifié' });
                }

                const { student_id, amount, monnaie_fusion_account, payment_method, check_number, bank_name, issue_date, transfer_number, transfer_bank, apply_discounts = true } = req.body;

                if (!student_id || !amount || Number(amount) <= 0) {
                    return res.status(400).json({ message: 'Un ID étudiant et un montant valide sont requis.' });
                }

                let connection = null;
                try {
                    // Utiliser l'année scolaire fournie si présente (pour paiement reliquat), sinon année courante
                    const currentSchoolYear = getCurrentSchoolYear();
                    const schoolYearToUse = req.body.school_year || currentSchoolYear;

                    console.log('Student ID:', student_id);
                    console.log('Amount:', amount);
                    console.log('School Year:', schoolYearToUse);

                    // Paiement par chèque
                    if (payment_method === 'check') {
                        if (!check_number || !bank_name || !issue_date) {
                            return res.status(400).json({ message: 'Pour un paiement par chèque, le numéro de chèque, la banque et la date d\'émission sont requis.' });
                        }

                        // Enregistrer le chèque dans la table check_payments
                        const [checkResult] = await pool.query(
                            'INSERT INTO check_payments (student_id, school_year, amount, check_number, bank_name, issue_date, payment_type, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())', [student_id, schoolYearToUse, amount, check_number, bank_name, issue_date, 'check', 'pending']
                        );

                        res.status(201).json({
                            message: 'Chèque soumis avec succès. Il sera traité après approbation.',
                            check_id: checkResult.insertId,
                            status: 'pending'
                        });
                        return;
                    }
                    // Paiement par virement
                    else if (payment_method === 'transfer') {
                        if (!transfer_number || !transfer_bank) {
                            return res.status(400).json({ message: 'Pour un paiement par virement, le numéro de virement et la banque sont requis.' });
                        }

                        let paymentResult = null;
                        let transferResult = null;
                        let matchedInstallments = [];

                        connection = await pool.getConnection();
                        await connection.beginTransaction();

                        try {
                            // Enregistrer le virement dans la table check_payments avec statut 'approved'
                            [transferResult] = await connection.query(
                                'INSERT INTO check_payments (student_id, school_year, amount, check_number, bank_name, issue_date, payment_type, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())', [student_id, schoolYearToUse, amount, transfer_number, transfer_bank, new Date().toISOString().split('T')[0], 'transfer', 'approved']
                            );

                            // Récupérer la classe active de l'étudiant
                            const [enrollmentRows] = await connection.query(
                                'SELECT class_id FROM enrollments WHERE student_id = ? AND status = "active" AND school_year = ?', [student_id, schoolYearToUse]
                            );

                            const classId = enrollmentRows.length > 0 ? enrollmentRows[0].class_id : null;

                            // Récupérer les versements actifs pour cette classe via le niveau
                            const [installments] = await connection.query(
                                'SELECT li.* FROM level_installments li JOIN classes c ON li.level_id = c.level_id WHERE c.id = ? ORDER BY li.installment_number', [classId]
                            );

                            // Récupérer les soldes des versements pour cet étudiant
                            let [installmentBalances] = await connection.query(
                                `SELECT sib.*, li.installment_number, li.due_date, li.percentage
                                 FROM student_installment_balances sib
                                 JOIN level_installments li ON sib.level_installment_id = li.id
                                 WHERE sib.student_id = ? AND sib.school_year = ? AND sib.balance > 0
                                 ORDER BY li.installment_number`, [student_id, schoolYearToUse]
                            );

                            // Si aucun solde trouvé, créer les soldes automatiquement
                            if (installmentBalances.length === 0 && installments.length > 0) {
                                // Récupérer le statut d'affectation de l'étudiant
                                const [assignmentRows] = await connection.query(
                                    'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [student_id, schoolYearToUse]
                                );
                                const isAssigned = assignmentRows.length > 0 ? Number(assignmentRows[0].is_assigned) : 0;

                                // Créer les soldes pour tous les versements de ce niveau
                                for (const installment of installments) {
                                    // Déterminer le montant selon le statut d'affectation
                                    let installmentAmount = 0;
                                    if (isAssigned === 1) {
                                        installmentAmount = Number(installment.amount_assigned) || Number(installment.amount);
                                    } else {
                                        installmentAmount = Number(installment.amount_non_assigned) || Number(installment.amount);
                                    }

                                    // Créer le solde du versement
                                    await connection.query(`
                                        INSERT INTO student_installment_balances 
                                        (student_id, level_installment_id, total_amount, amount_paid, balance, school_year, created_at, updated_at)
                                        VALUES (?, ?, ?, 0, ?, ?, NOW(), NOW())
                                        ON DUPLICATE KEY UPDATE 
                                        updated_at = NOW()
                                    `, [student_id, installment.id, installmentAmount, installmentAmount, schoolYearToUse]);
                                }

                                // Récupérer à nouveau les soldes après création
                                [installmentBalances] = await connection.query(
                                    `SELECT sib.*, li.installment_number, li.due_date, li.percentage
                                     FROM student_installment_balances sib
                                     JOIN level_installments li ON sib.level_installment_id = li.id
                                     WHERE sib.student_id = ? AND sib.school_year = ? AND sib.balance > 0
                                     ORDER BY li.installment_number`, [student_id, schoolYearToUse]
                                );
                            }

                            // Vérifier si le paiement correspond à un versement spécifique
                            let remainingAmount = Number(amount);

                            // Trier les versements par date d'échéance (les plus anciens en premier)
                            const sortedBalances = installmentBalances.sort((a, b) => {
                                return new Date(a.due_date) - new Date(b.due_date);
                            });

                            for (const balance of sortedBalances) {
                                if (remainingAmount <= 0) break;

                                const installmentAmount = Math.min(remainingAmount, Number(balance.balance));
                                if (installmentAmount > 0) {
                                    matchedInstallments.push({
                                        level_installment_id: balance.level_installment_id,
                                        installment_number: balance.installment_number,
                                        amount_paid: installmentAmount,
                                        original_balance: Number(balance.balance)
                                    });
                                    remainingAmount -= installmentAmount;
                                }
                            }

                            // Créer le paiement principal
                            [paymentResult] = await connection.query(
                                'INSERT INTO payments (student_id, amount, original_amount, payment_date, status, payment_method, school_year, class_id, created_by) VALUES (?, ?, ?, NOW(), ?, ?, ?, ?, ?)', [student_id, amount, amount, 'completed', 'transfer', schoolYearToUse, classId, req.user.id]
                            );

                            // ENREGISTRER LES PAIEMENTS DE VERSEMENTS SI CORRESPONDANCE
                            if (matchedInstallments.length > 0) {
                                for (const matchedInstallment of matchedInstallments) {
                                    // Créer le paiement de versement
                                    await connection.query(`
                                        INSERT INTO installment_payments 
                                        (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                                        VALUES (?, ?, ?, 'transfer', 'completed', ?, ?, ?)
                                    `, [matchedInstallment.level_installment_id, student_id, matchedInstallment.amount_paid, `Paiement automatique via virement (ID: ${paymentResult.insertId})`, req.user.id, schoolYearToUse]);

                                    // Mettre à jour le solde du versement
                                    // CORRECTION: Utiliser une approche en deux étapes pour le balance
                                    // Étape 1: Mettre à jour amount_paid
                                    await connection.query(`
                                        UPDATE student_installment_balances 
                                        SET amount_paid = amount_paid + ?,
                                            last_payment_date = NOW()
                                        WHERE student_id = ? 
                                        AND level_installment_id = ? 
                                        AND school_year = ?
                                    `, [matchedInstallment.amount_paid, student_id, matchedInstallment.level_installment_id, schoolYearToUse]);

                                    // Étape 2: Mettre à jour balance en utilisant la nouvelle valeur de amount_paid
                                    await connection.query(`
                                        UPDATE student_installment_balances 
                                        SET balance = total_amount - amount_paid
                                        WHERE student_id = ? 
                                        AND level_installment_id = ? 
                                        AND school_year = ?
                                    `, [student_id, matchedInstallment.level_installment_id, schoolYearToUse]);
                                }
                            }

                            await connection.commit();

                        } catch (error) {
                            await connection.rollback();
                            console.error('Erreur lors du paiement par virement:', error);
                            return res.status(500).json({ message: error.message });
                        } finally {
                            if (connection) connection.release();
                        }

                        // Récupérer les informations de l'étudiant pour le reçu
                        const [studentRows] = await pool.query(
                            'SELECT first_name, last_name, registration_number FROM students WHERE id = ?', [student_id]
                        );

                        const student = studentRows[0];
                        const receiptHtml = `
                            <!DOCTYPE html>
                            <html>
                            <head>
                                <meta charset="UTF-8">
                                <title>Reçu de Paiement</title>
                                <style>
                                    body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background-color: #f5f5f5; }
                                    .receipt { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 0 20px rgba(0,0,0,0.1); }
                                    .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 30px; }
                                    .logo { width: 80px; height: 80px; margin: 0 auto 10px; display: block; }
                                    .school-name { font-size: 24px; font-weight: bold; color: #333; margin-bottom: 5px; }
                                    .receipt-title { font-size: 20px; color: #666; margin-bottom: 10px; }
                                    .receipt-number { font-size: 16px; color: #888; }
                                    .section { margin-bottom: 25px; }
                                    .section-title { font-size: 18px; font-weight: bold; color: #333; margin-bottom: 15px; border-bottom: 1px solid #eee; padding-bottom: 5px; }
                                    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
                                    .info-item { margin-bottom: 10px; }
                                    .info-label { font-weight: bold; color: #555; }
                                    .info-value { color: #333; }
                                    .amount-section { background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0; }
                                    .amount-row { display: flex; justify-content: space-between; margin-bottom: 10px; }
                                    .total-row { border-top: 2px solid #333; padding-top: 10px; font-weight: bold; font-size: 18px; }
                                    .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; color: #666; }
                                    @media print {
                                        body { background-color: white; }
                                        .receipt { box-shadow: none; }
                                    }
                                </style>
                            </head>
                            <body>
                                <div class="receipt">
                                    <div class="header">
                                        <img src="/uploads/2ISE.jpg" alt="Logo de l'établissement" class="logo">
                                        <div class="school-name">ÉTABLISSEMENT SCOLAIRE</div>
                                        <div class="receipt-title">REÇU DE PAIEMENT</div>
                                        <div class="receipt-number">N° ${paymentResult.insertId}</div>
                                    </div>

                                    <div class="section">
                                        <div class="section-title">Informations de l'étudiant</div>
                                        <div class="info-grid">
                                            <div class="info-item">
                                                <span class="info-label">Nom complet:</span>
                                                <span class="info-value">${student.first_name} ${student.last_name}</span>
                                            </div>
                                            <div class="info-item">
                                                <span class="info-label">Matricule:</span>
                                                <span class="info-value">${student.registration_number}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="section">
                                        <div class="section-title">Détails du paiement</div>
                                        <div class="info-grid">
                                            <div class="info-item">
                                                <span class="info-label">Date de paiement:</span>
                                                <span class="info-value">${new Date().toLocaleDateString('fr-FR')}</span>
                                            </div>
                                            <div class="info-item">
                                                <span class="info-label">Méthode de paiement:</span>
                                                <span class="info-value">Virement</span>
                                            </div>
                                            <div class="info-item">
                                                <span class="info-label">Numéro de virement:</span>
                                                <span class="info-value">${transfer_number}</span>
                                            </div>
                                            <div class="info-item">
                                                <span class="info-label">Banque:</span>
                                                <span class="info-value">${transfer_bank}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="amount-section">
                                        <div class="section-title">Détail des montants</div>
                                        <div class="amount-row total-row">
                                            <span>Montant payé:</span>
                                            <span>${Number(amount).toLocaleString('fr-FR')} FCFA</span>
                                        </div>
                                    </div>

                                    <div class="footer">
                                        <p>Ce reçu est généré automatiquement par le système de gestion scolaire.</p>
                                        <p>Pour toute question, veuillez contacter l'administration.</p>
                                    </div>
                                </div>
                            </body>
                            </html>
                        `;

                        // Envoi d'email et WhatsApp au parent après paiement par virement
                        try {
                            const [parentInfoRows] = await pool.query(
                                'SELECT parent_email, parent_first_name, parent_last_name, parent_phone FROM students WHERE id = ?', [student_id]
                            );
                            const parentInfo = parentInfoRows[0];

                            // Récupérer la classe active de l'année du paiement
                            let classNameForEmail = '';
                            const [activeClassRows] = await pool.query(
                                `SELECT c.name FROM enrollments e JOIN classes c ON e.class_id = c.id WHERE e.student_id = ? AND e.school_year = ? AND e.status = 'active' LIMIT 1`, [student_id, currentSchoolYear]
                            );
                            if (activeClassRows.length > 0) {
                                classNameForEmail = activeClassRows[0].name;
                            }

                            if (parentInfo && parentInfo.parent_email) {
                                const emailResult = await emailService.sendPaymentNotification({
                                    to: parentInfo.parent_email,
                                    parent_first_name: parentInfo.parent_first_name,
                                    parent_last_name: parentInfo.parent_last_name,
                                    student_first_name: student.first_name,
                                    student_last_name: student.last_name,
                                    class_name: classNameForEmail,
                                    amount: amount,
                                    date: new Date(),
                                    reste_a_payer: 0 // À calculer si nécessaire
                                });
                                if (emailResult.success) {
                                    console.log('[EMAIL PAYMENT] Notification virement envoyée au parent:', parentInfo.parent_email);
                                } else {
                                    console.error('[EMAIL PAYMENT] Erreur lors de l\'envoi de l\'email au parent:', emailResult.error);
                                }
                            }

                            // Envoi WhatsApp si numéro renseigné

                        } catch (err) {
                            console.error('[EMAIL PAYMENT] Exception lors de l\'envoi de l\'email ou WhatsApp au parent:', err);
                        }

                        res.status(201).json({
                            message: 'Virement approuvé automatiquement et paiement créé avec succès.',
                            transfer_id: transferResult.insertId,
                            payment_id: paymentResult.insertId,
                            status: 'approved',
                            receiptData: {
                                success: true,
                                html: receiptHtml
                            }
                        });
                        return;
                    }
                    // Paiement en ligne via Monnaie Fusion
                    else if (monnaie_fusion_account) {
                        // 1. Récupérer les infos de l'étudiant pour le nom
                        const [studentRows] = await pool.query('SELECT first_name, last_name FROM students WHERE id = ?', [student_id]);
                        if (!studentRows.length) {
                            return res.status(404).json({ message: 'Étudiant non trouvé.' });
                        }
                        const nomclient = `${studentRows[0].first_name} ${studentRows[0].last_name}`;

                        // 2. Construire les données pour Monnaie Fusion
                        const paymentData = {
                            totalPrice: amount,
                            article: [{ scolarite: amount }],
                            numeroSend: monnaie_fusion_account,
                            nomclient,
                            personal_Info: [{ studentId: student_id }],
                            return_url: "http://localhost:3000/student/payment-return" // à adapter en production
                        };


                        // 3. Appeler l'API Monnaie Fusion
                        let mfResponse;
                        try {
                            mfResponse = await axios.post(apiUrl, paymentData, {
                                headers: { 'Content-Type': 'application/json' }
                            });
                        } catch (err) {
                            return res.status(500).json({ message: "Erreur lors de la connexion à Monnaie Fusion : " + ((err.response && err.response.data && err.response.data.message) || err.message) });
                        }
                        const mfData = mfResponse.data;
                        if (!mfData.statut || !mfData.token || !mfData.url) {
                            return res.status(400).json({ message: 'Paiement Monnaie Fusion non initié : ' + (mfData.message || 'Erreur inconnue') });
                        }

                        // 4. Vérifier le statut du paiement (optionnel : attendre la confirmation ou utiliser le webhook)
                        // Ici, on enregistre en "pending" et on attend la confirmation via webhook ou polling
                        connection = await pool.getConnection();
                        await connection.beginTransaction();

                        // Calculer le montant que l'école recevra (97% du montant payé par le parent)
                        const amountPaidByParent = Number(amount);
                        const fusionFees = amountPaidByParent * 0.03; // 3% de frais
                        const amountReceivedBySchool = amountPaidByParent - fusionFees;

                        console.log('[DEBUG MONEY FUSION] Montant payé par parent:', amountPaidByParent);
                        console.log('[DEBUG MONEY FUSION] Frais Money Fusion (3%):', fusionFees);
                        console.log('[DEBUG MONEY FUSION] Montant reçu par l\'école:', amountReceivedBySchool);

                        // Enregistrer le montant que l'école recevra (après déduction des frais)
                        await connection.query(
                            'INSERT INTO payments (student_id, amount, original_amount, payment_date, status, transaction_id, payment_method, school_year, created_by) VALUES (?, ?, ?, NOW(), ?, ?, ?, ?, ?)', [student_id, amountReceivedBySchool, amountPaidByParent, 'pending', mfData.token, 'Monnaie Fusion', schoolYearToUse, req.user.id]
                        );

                        await connection.commit();

                        res.status(201).json({
                            message: 'Paiement initié via Monnaie Fusion',
                            fusion: {
                                url: mfData.url,
                                token: mfData.token,
                                statut: mfData.statut,
                                message: mfData.message
                            }
                        });
                    } else {
                        // Paiement en présentiel (direct à l'école)
                        connection = await pool.getConnection();
                        await connection.beginTransaction();

                        // 1. Récupérer la scolarité totale de la classe de l'élève via la table levels
                        const [enrollment] = await connection.query(
                            'SELECT l.amount, l.amount_non_assigned, c.id as class_id FROM enrollments e JOIN classes c ON e.class_id = c.id JOIN levels l ON c.level_id = l.id WHERE e.student_id = ? AND e.status = "active" AND e.school_year = ?', [student_id, schoolYearToUse]
                        );
                        console.log('[DEBUG ENROLLMENT] Données enrollment:', enrollment);

                        // Récupérer le statut d'affectation depuis student_assignments
                        const [assignmentRows] = await connection.query(
                            'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [student_id, schoolYearToUse]
                        );
                        const isAssigned = assignmentRows.length > 0 ? Number(assignmentRows[0].is_assigned) : 0;

                        // Calculer le montant selon le statut d'affectation
                        let tuitionFee = 0;
                        const classId = enrollment[0] && enrollment[0].class_id || null;

                        if (enrollment[0]) {
                            const levelAmount = Number(enrollment[0].amount) || 0;
                            const amountNonAssigned = Number(enrollment[0].amount_non_assigned) || 0;
                            tuitionFee = (isAssigned === 0) ? amountNonAssigned : levelAmount;
                        }

                        // 1.5. VÉRIFIER LES VERSEMENTS EN COURS
                        console.log('[DEBUG VERSEMENTS] Vérification des versements pour étudiant:', student_id, 'année:', schoolYearToUse);

                        // Récupérer les versements actifs pour cette classe via le niveau
                        const [installments] = await connection.query(
                            'SELECT li.* FROM level_installments li JOIN classes c ON li.level_id = c.level_id WHERE c.id = ? ORDER BY li.installment_number', [classId]
                        );
                        console.log('[DEBUG VERSEMENTS] Versements trouvés:', installments);

                        // Récupérer les soldes des versements pour cet étudiant
                        let [installmentBalances] = await connection.query(
                            `SELECT sib.*, li.installment_number, li.due_date, li.percentage
                             FROM student_installment_balances sib
                             JOIN level_installments li ON sib.level_installment_id = li.id
                             WHERE sib.student_id = ? AND sib.school_year = ? AND sib.balance > 0
                             ORDER BY li.installment_number`, [student_id, schoolYearToUse]
                        );
                        console.log('[DEBUG VERSEMENTS] Soldes des versements:', installmentBalances);

                        // Si aucun solde trouvé, créer les soldes automatiquement
                        if (installmentBalances.length === 0 && installments.length > 0) {
                            console.log('[DEBUG VERSEMENTS] Aucun solde trouvé, création automatique des soldes...');

                            // Récupérer le statut d'affectation de l'étudiant
                            const [assignmentRows] = await connection.query(
                                'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [student_id, schoolYearToUse]
                            );
                            const isAssigned = assignmentRows.length > 0 ? Number(assignmentRows[0].is_assigned) : 0;

                            // Créer les soldes pour tous les versements de ce niveau
                            for (const installment of installments) {
                                // Déterminer le montant selon le statut d'affectation
                                let installmentAmount = 0;
                                if (isAssigned === 1) {
                                    installmentAmount = Number(installment.amount_assigned) || Number(installment.amount);
                                } else {
                                    installmentAmount = Number(installment.amount_non_assigned) || Number(installment.amount);
                                }

                                // Créer le solde du versement
                                await connection.query(`
                                    INSERT INTO student_installment_balances 
                                    (student_id, level_installment_id, total_amount, amount_paid, balance, school_year, created_at, updated_at)
                                    VALUES (?, ?, ?, 0, ?, ?, NOW(), NOW())
                                    ON DUPLICATE KEY UPDATE 
                                    updated_at = NOW()
                                `, [student_id, installment.id, installmentAmount, installmentAmount, schoolYearToUse]);
                            }

                            // Récupérer à nouveau les soldes après création
                            [installmentBalances] = await connection.query(
                                `SELECT sib.*, li.installment_number, li.due_date, li.percentage
                                 FROM student_installment_balances sib
                                 JOIN level_installments li ON sib.level_installment_id = li.id
                                 WHERE sib.student_id = ? AND sib.school_year = ? AND sib.balance > 0
                                 ORDER BY li.installment_number`, [student_id, schoolYearToUse]
                            );
                            console.log('[DEBUG VERSEMENTS] Soldes créés et récupérés:', installmentBalances);
                        }

                        // Calculer le montant total dû en versements
                        let totalDueInInstallments = 0;
                        installmentBalances.forEach(balance => {
                            totalDueInInstallments += Number(balance.balance);
                        });
                        console.log('[DEBUG VERSEMENTS] Total dû en versements:', totalDueInInstallments);

                        // Vérifier si le paiement correspond à un versement spécifique
                        let matchedInstallments = [];
                        let remainingAmount = Number(amount);

                        // Trier les versements par date d'échéance (les plus anciens en premier)
                        const sortedBalances = installmentBalances.sort((a, b) => {
                            return new Date(a.due_date) - new Date(b.due_date);
                        });

                        for (const balance of sortedBalances) {
                            if (remainingAmount <= 0) break;

                            const installmentAmount = Math.min(remainingAmount, Number(balance.balance));
                            if (installmentAmount > 0) {
                                matchedInstallments.push({
                                    level_installment_id: balance.level_installment_id,
                                    installment_number: balance.installment_number,
                                    amount_paid: installmentAmount,
                                    original_balance: Number(balance.balance)
                                });
                                remainingAmount -= installmentAmount;
                                console.log('[DEBUG VERSEMENTS] Versement correspondant trouvé:', {
                                    level_installment_id: balance.level_installment_id,
                                    installment_number: balance.installment_number,
                                    amount_paid: installmentAmount,
                                    original_balance: Number(balance.balance)
                                });
                            }
                        }

                        console.log('[DEBUG PAYMENT] Statut affecté:', isAssigned, '| Montant affecté:', enrollment[0] ? enrollment[0].amount : 'N/A', '| Montant non affecté:', enrollment[0] ? enrollment[0].amount_non_assigned : 'N/A', '| Montant utilisé:', tuitionFee);
                        // 2. Récupérer toutes les réductions actives et approuvées pour l'année
                        const [uniqueDiscounts] = await connection.query(`
                    SELECT sd.*, dt.name as discount_type_name, dt.is_percentage
                    FROM student_discounts sd
                    JOIN discount_types dt ON sd.discount_type_id = dt.id
                    WHERE sd.student_id = ? 
                    AND sd.is_active = TRUE 
                    AND sd.approved_by IS NOT NULL
                    AND (sd.school_year IS NULL OR sd.school_year = ?)
                `, [student_id, schoolYearToUse]);
                        console.log('[DEBUG SQL] Reductions SQL (createPayment):', { student_id, schoolYearToUse, uniqueDiscounts });

                        // Calculer le total des réductions disponibles
                        let totalDiscounts = 0;
                        console.log('[DEBUG PAYMENT] Réductions trouvées:', uniqueDiscounts);
                        uniqueDiscounts.forEach(discount => {
                            console.log('[DEBUG PAYMENT] Traitement réduction:', {
                                id: discount.id,
                                amount: discount.amount,
                                percentage: discount.percentage,
                                is_percentage: discount.is_percentage,
                                discount_type_name: discount.discount_type_name
                            });

                            // TOUJOURS utiliser le montant saisi, peu importe le type de réduction
                            totalDiscounts += Number(discount.amount);
                            console.log(`[DEBUG PAYMENT] Ajout réduction: ${discount.amount} FCFA | Total après: ${totalDiscounts}`);
                        });
                        totalDiscounts = Math.round(totalDiscounts * 100) / 100;

                        // Vérifier les réductions déjà appliquées pour cet étudiant cette année
                        const [existingDiscountsCheck] = await connection.query(`
                    SELECT SUM(pd.discount_amount) as total_applied
                    FROM payment_discounts pd
                    JOIN payments p ON pd.payment_id = p.id
                    WHERE p.student_id = ? AND p.school_year = ?
                `, [student_id, schoolYearToUse]);

                        const totalAlreadyAppliedCheck = existingDiscountsCheck[0] && existingDiscountsCheck[0].total_applied ? existingDiscountsCheck[0].total_applied : 0;
                        const remainingDiscountsCheck = Math.max(0, totalDiscounts - totalAlreadyAppliedCheck);

                        console.log('[DEBUG PAYMENT] Total réductions disponibles:', totalDiscounts);
                        console.log('[DEBUG PAYMENT] Total déjà appliqué:', totalAlreadyAppliedCheck);
                        console.log('[DEBUG PAYMENT] Réductions restantes:', remainingDiscountsCheck);
                        console.log('[DEBUG PAYMENT] Total réductions:', totalDiscounts);
                        console.log('[DEBUG PAYMENT] === CALCULS DÉTAILLÉS ===');
                        console.log('[DEBUG PAYMENT] Scolarité totale (tuitionFee):', tuitionFee);
                        console.log('[DEBUG PAYMENT] Total réductions (totalDiscounts):', totalDiscounts);

                        // LOG avant insertion
                        console.log('[DEBUG INSERT] student_id:', student_id, '| amount:', amount, '| schoolYearToUse:', schoolYearToUse);
                        // 6. Enregistre le paiement normalement
                        // original_amount doit être le montant de scolarité de la classe (sans réductions)
                        // amount est le montant réellement payé par l'étudiant
                        console.log('[DEBUG PAYMENT INSERT] Montant à insérer:', {
                            student_id,
                            amount: amount, // Montant réellement payé
                            original_amount: tuitionFee, // Montant de scolarité de la classe
                            discount_amount: totalDiscounts,
                            school_year: schoolYearToUse,
                            class_id: classId
                        });

                        const [paymentResult] = await connection.query(
                            'INSERT INTO payments (student_id, amount, original_amount, discount_amount, payment_date, status, payment_method, school_year, class_id, created_by) VALUES (?, ?, ?, ?, NOW(), ?, ?, ?, ?, ?)', [student_id, amount, tuitionFee, totalDiscounts, 'completed', 'cash', schoolYearToUse, classId, req.user.id]
                        );

                        // 6.5. ENREGISTRER LES PAIEMENTS DE VERSEMENTS SI CORRESPONDANCE
                        if (matchedInstallments.length > 0) {
                            console.log('[DEBUG VERSEMENTS] Enregistrement des paiements de versements:', matchedInstallments);

                            for (const matchedInstallment of matchedInstallments) {
                                console.log('[DEBUG VERSEMENTS] Traitement du versement:', matchedInstallment);

                                // Le montant à payer pour ce versement est déjà calculé correctement
                                const amountDueForThisInstallment = matchedInstallment.amount_paid;

                                console.log('[DEBUG VERSEMENTS] Montant dû pour ce versement:', amountDueForThisInstallment);
                                console.log('[DEBUG VERSEMENTS] Montant payé:', matchedInstallment.amount_paid);

                                // Créer le paiement de versement
                                await connection.query(`
                                    INSERT INTO installment_payments 
                                    (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                                    VALUES (?, ?, ?, 'cash', 'completed', ?, ?, ?)
                                `, [matchedInstallment.level_installment_id, student_id, amountDueForThisInstallment, `Paiement automatique via paiement direct (ID: ${paymentResult.insertId})`, req.user.id, schoolYearToUse]);

                                // Mettre à jour le solde du versement
                                // CORRECTION: Utiliser une approche en deux étapes pour le balance
                                // Étape 1: Mettre à jour amount_paid
                                await connection.query(`
                                    UPDATE student_installment_balances 
                                    SET amount_paid = amount_paid + ?,
                                        last_payment_date = NOW()
                                    WHERE student_id = ? 
                                    AND level_installment_id = ? 
                                    AND school_year = ?
                                `, [amountDueForThisInstallment, student_id, matchedInstallment.level_installment_id, schoolYearToUse]);

                                // Étape 2: Mettre à jour balance en utilisant la nouvelle valeur de amount_paid
                                await connection.query(`
                                    UPDATE student_installment_balances 
                                    SET balance = total_amount - amount_paid
                                    WHERE student_id = ? 
                                    AND level_installment_id = ? 
                                    AND school_year = ?
                                `, [student_id, matchedInstallment.level_installment_id, schoolYearToUse]);

                                console.log('[DEBUG VERSEMENTS] Paiement de versement enregistré avec succès pour le versement:', matchedInstallment.installment_number);
                            }
                        }
                        // LOG après insertion
                        console.log('[DEBUG RECEIPT] ID inséré:', paymentResult.insertId);
                        // Vérifie le paiement inséré
                        const [insertedPayment] = await connection.query('SELECT * FROM payments WHERE id = ?', [paymentResult.insertId]);
                        console.log('[DEBUG PAYMENT ROW]', insertedPayment[0]);

                        // Recalculer le total payé APRES l'insertion du paiement
                        const [allPaymentsList] = await connection.query(
                            "SELECT * FROM payments WHERE student_id = ? AND (status = 'completed' OR status = 'paid') AND school_year = ?", [student_id, schoolYearToUse]
                        );
                        console.log('[DEBUG ALL PAYMENTS]', allPaymentsList);
                        const [allPaymentsAfter] = await connection.query(
                            "SELECT SUM(amount) as total_paid FROM payments WHERE student_id = ? AND (status = 'completed' OR status = 'paid') AND school_year = ?", [student_id, schoolYearToUse]
                        );
                        let total_paid = allPaymentsAfter[0] && allPaymentsAfter[0].total_paid ? allPaymentsAfter[0].total_paid : 0;
                        total_paid = Math.round(total_paid * 100) / 100; // Arrondi à 2 décimales

                        // Calculer le reste à payer de manière cohérente
                        // Montant total dû = scolarité - réductions totales
                        // Reste à payer = montant total dû - total déjà payé
                        let montantTotalDu = Math.max(0, tuitionFee - totalDiscounts);
                        let resteAPayer = Math.max(0, montantTotalDu - total_paid);
                        resteAPayer = Math.round(resteAPayer * 100) / 100;

                        console.log('[DEBUG PAYMENT] Total payé (total_paid):', total_paid);
                        console.log('[DEBUG PAYMENT] Reste à payer calculé:', resteAPayer);

                        console.log('[DEBUG PAYMENT CALCULATION]', {
                            tuitionFee,
                            totalDiscounts,
                            total_paid,
                            resteAPayer
                        });

                        // Récupérer les infos de l'élève, classe, total dû, total payé
                        const [studentRows] = await connection.query(`
                    SELECT s.first_name, s.last_name, s.registration_number, c.name AS classe, l.amount AS total_due
                    FROM students s
                    LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                    LEFT JOIN classes c ON e.class_id = c.id
                    LEFT JOIN levels l ON c.level_id = l.id
                    WHERE s.id = ?
                `, [student_id]);


                        const student = studentRows[0] || {};

                        // Enregistrer l'historique des réductions appliquées
                        // Calculer la proportion de réduction pour ce paiement spécifique
                        const paymentProportion = amount / tuitionFee; // Proportion de ce paiement par rapport à la scolarité totale

                        // Vérifier si des réductions ont déjà été appliquées pour cet étudiant cette année
                        const [existingDiscountsPayment] = await connection.query(`
                    SELECT SUM(pd.discount_amount) as total_applied
                    FROM payment_discounts pd
                    JOIN payments p ON pd.payment_id = p.id
                    WHERE p.student_id = ? AND p.school_year = ?
                `, [student_id, schoolYearToUse]);

                        const totalAlreadyAppliedPayment = existingDiscountsPayment[0] && existingDiscountsPayment[0].total_applied ? existingDiscountsPayment[0].total_applied : 0;
                        const remainingDiscountsPayment = Math.max(0, totalDiscounts - totalAlreadyAppliedPayment);

                        for (const discount of uniqueDiscounts) {
                            let discountAmount = 0;
                            if (discount.is_percentage) {
                                // Appliquer la réduction proportionnellement au montant payé
                                discountAmount = (amount * discount.percentage) / 100;
                            } else {
                                // Pour les réductions fixes, appliquer proportionnellement mais ne pas dépasser le montant restant
                                const discountProportion = Math.min(1, remainingDiscountsPayment / totalDiscounts);
                                discountAmount = (discount.amount * paymentProportion * discountProportion);
                            }

                            // Ne pas appliquer de réduction si elle a déjà été entièrement utilisée
                            if (discountAmount > 0) {
                                await connection.query(`
                            INSERT INTO payment_discounts (payment_id, student_discount_id, discount_amount)
                            VALUES (?, ?, ?)
                        `, [paymentResult.insertId, discount.id, discountAmount]);
                            }
                        }

                        await connection.commit();

                        // Récupérer le reçu complet comme dans generateReceipt
                        const [receiptRows] = await connection.query(`
                    SELECT p.id, p.amount as payment_amount, p.original_amount, p.discount_amount, p.payment_date, p.payment_method, p.status, p.school_year, p.created_by, p.transaction_id, p.class_id, p.student_id,
                           s.first_name, s.last_name, s.registration_number, e.class_id as enrollment_class_id, 
                           c.name as class_name, l.amount as class_amount, l.amount_non_assigned as class_amount_non_assigned
                    FROM payments p
                    JOIN students s ON p.student_id = s.id
                    LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active' AND e.school_year = p.school_year
                    LEFT JOIN classes c ON e.class_id = c.id
                    LEFT JOIN levels l ON c.level_id = l.id
                    WHERE p.id = ?
                `, [paymentResult.insertId]);
                        const paymentReceipt = receiptRows[0];
                        // Utilise TOUJOURS le montant inséré pour le reçu
                        const montant_verse = Number(amount); // On prend la variable du payload, pas paymentReceipt.amount
                        // Récupérer le statut d'affectation depuis student_assignments
                        const [assignmentReceiptRows] = await connection.query(
                            'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [paymentReceipt.student_id, paymentReceipt.school_year]
                        );
                        const isAssignedReceipt = assignmentReceiptRows.length > 0 ? Number(assignmentReceiptRows[0].is_assigned) : 0;
                        // Récupérer le montant de scolarité selon le statut d'affectation de l'étudiant
                        const [enrollmentInfoReceipt] = await connection.query(`
                            SELECT 
                                CASE 
                                    WHEN ? = 1 THEN l.amount 
                                    ELSE l.amount_non_assigned 
                                END as tuition_fee
                            FROM enrollments e
                            JOIN classes c ON e.class_id = c.id
                            JOIN levels l ON c.level_id = l.id
                            WHERE e.student_id = ? AND e.school_year = ?
                        `, [isAssignedReceipt, paymentReceipt.student_id, paymentReceipt.school_year]);

                        let tuitionFeeReceipt;
                        if (enrollmentInfoReceipt.length > 0) {
                            tuitionFeeReceipt = Number(enrollmentInfoReceipt[0].tuition_fee) || 0;
                            console.log('[RECEIPT] Montant de scolarité récupéré selon le statut d\'affectation:', tuitionFeeReceipt, 'isAssigned:', isAssignedReceipt);
                        } else {
                            // Fallback: utiliser original_amount si pas d'inscription trouvée
                            tuitionFeeReceipt = Number(paymentReceipt.original_amount) || 0;
                            console.log('[RECEIPT] Fallback: original_amount utilisé:', tuitionFeeReceipt);
                        }
                        // Utiliser discount_amount du paiement comme total des réductions
                        let totalDiscountsReceipt = Number(paymentReceipt.discount_amount) || 0;

                        // Total déjà versé (TOUS les types de paiements) - EXCLURE le paiement actuel
                        // CORRECTION FINALE: Utiliser seulement school_year pour un filtrage strict

                        // 1. Paiements directs (espèces, virement, chèque, Monnaie Fusion)
                        // Filtrer strictement par school_year seulement
                        const [paymentsReceipt] = await connection.query(
                            "SELECT SUM(amount) as total_paid FROM payments WHERE student_id = ? AND (status = 'completed' OR status = 'paid') AND id != ? AND payment_date < ? AND school_year = ?", [paymentReceipt.student_id, paymentReceipt.id, paymentReceipt.payment_date, paymentReceipt.school_year]
                        );

                        // 2. Paiements par chèque approuvés (seulement ceux qui ne sont PAS dans payments)
                        // Note: Les virements et chèques approuvés sont déjà comptés dans payments, donc on ne les compte pas ici
                        const [checkPaymentsReceipt] = await connection.query(
                            "SELECT 0 as total_paid"
                        );

                        // 3. Paiements par virement approuvés (seulement ceux qui ne sont PAS dans payments)
                        // Note: Les virements et chèques approuvés sont déjà comptés dans payments, donc on ne les compte pas ici
                        const [transferPaymentsReceipt] = await connection.query(
                            "SELECT 0 as total_paid"
                        );

                        // DEBUG: Vérifier si la colonne school_year existe et les valeurs
                        console.log('[DEBUG SCHOOL YEAR] Vérification des données:', {
                            student_id: paymentReceipt.student_id,
                            school_year: paymentReceipt.school_year,
                            payment_id: paymentReceipt.id,
                            payment_date: paymentReceipt.payment_date
                        });

                        // DEBUG: Vérifier tous les paiements de cet étudiant pour comprendre le problème
                        const [allPaymentsDebug] = await connection.query(
                            "SELECT id, amount, school_year, payment_date, status FROM payments WHERE student_id = ? ORDER BY payment_date DESC LIMIT 10", [paymentReceipt.student_id]
                        );
                        console.log('[DEBUG ALL PAYMENTS] Tous les paiements de l\'étudiant:', allPaymentsDebug);

                        const [allCheckPaymentsDebug] = await connection.query(
                            "SELECT id, amount, school_year, created_at, status, payment_type FROM check_payments WHERE student_id = ? ORDER BY created_at DESC LIMIT 10", [paymentReceipt.student_id]
                        );
                        console.log('[DEBUG ALL CHECK PAYMENTS] Tous les paiements par chèque/virement de l\'étudiant:', allCheckPaymentsDebug);

                        // Calculer le total de tous les paiements (SANS les réductions car elles sont déjà incluses dans les paiements)
                        let total_paid_receipt = 0;
                        total_paid_receipt += paymentsReceipt[0] && paymentsReceipt[0].total_paid ? Number(paymentsReceipt[0].total_paid) : 0;
                        total_paid_receipt += checkPaymentsReceipt[0] && checkPaymentsReceipt[0].total_paid ? Number(checkPaymentsReceipt[0].total_paid) : 0;
                        total_paid_receipt += transferPaymentsReceipt[0] && transferPaymentsReceipt[0].total_paid ? Number(transferPaymentsReceipt[0].total_paid) : 0;
                        total_paid_receipt = Math.round(total_paid_receipt * 100) / 100;

                        // DEBUG: Afficher les résultats des requêtes de calcul
                        console.log('[DEBUG CALCULATION RESULTS] Résultats des requêtes:', {
                            payments_directs_result: paymentsReceipt[0],
                            check_payments_result: checkPaymentsReceipt[0],
                            transfer_payments_result: transferPaymentsReceipt[0],
                            total_paid_receipt
                        });

                        console.log('[DEBUG RECEIPT] Calculs détaillés:', {
                            tuitionFeeReceipt,
                            totalDiscountsReceipt,
                            payments_directs: paymentsReceipt[0] && paymentsReceipt[0].total_paid ? Number(paymentsReceipt[0].total_paid) : 0,
                            check_payments: checkPaymentsReceipt[0] && checkPaymentsReceipt[0].total_paid ? Number(checkPaymentsReceipt[0].total_paid) : 0,
                            transfer_payments: transferPaymentsReceipt[0] && transferPaymentsReceipt[0].total_paid ? Number(transferPaymentsReceipt[0].total_paid) : 0,
                            total_paid_receipt,
                            montant_verse,
                            payment_date: paymentReceipt.payment_date,
                            payment_id: paymentReceipt.id
                        });

                        // Calculer le montant total dû (scolarité - réductions)
                        let montantTotalDuReceipt = Math.max(0, tuitionFeeReceipt - totalDiscountsReceipt);

                        // Montant dû avant ce paiement = montant total dû - total déjà versé
                        // Si le total payé dépasse le montant dû, alors il n'y a rien à payer
                        const montant_du_avant_receipt = Math.max(0, montantTotalDuReceipt - total_paid_receipt);

                        // Reste à payer après ce paiement = montant dû avant - montant versé
                        // Si le total payé dépasse le montant dû, le reste est 0 (pas de crédit négatif)
                        let resteAPayerReceipt = Math.max(0, montant_du_avant_receipt - montant_verse);
                        resteAPayerReceipt = Math.round(resteAPayerReceipt * 100) / 100;

                        // Debug pour comprendre le problème
                        console.log('[DEBUG RECEIPT CALCULATION]', {
                            tuitionFeeReceipt,
                            totalDiscountsReceipt,
                            montantTotalDuReceipt,
                            total_paid_receipt,
                            montant_du_avant_receipt,
                            montant_verse,
                            resteAPayerReceipt
                        });

                        // Total déjà versé après ce paiement (pour l'affichage)
                        // CORRECTION: total_paid_receipt ne contient que les paiements précédents à ce paiement
                        // Donc le total après ce paiement = total_paid_receipt + montant_verse
                        const total_deja_verse_apres_paiement = total_paid_receipt + montant_verse;

                        // DEBUG: Vérifier la logique du calcul
                        console.log('[DEBUG TOTAL DEJA VERSE] Calcul détaillé:', {
                            total_paid_receipt: 'Paiements précédents (excluant le paiement actuel)',
                            montant_verse: 'Paiement actuel',
                            total_deja_verse_apres_paiement: 'Total après ce paiement (paiements uniquement)',
                            school_year_filter: paymentReceipt.school_year,
                            payment_date_filter: paymentReceipt.payment_date
                        });

                        // Détecter si il y a un surpaiement
                        const surpaiement = Math.max(0, (total_paid_receipt + montant_verse) - montantTotalDuReceipt);
                        // Log debug
                        console.log('[RECEIPT PATCH] Paiement ID:', paymentReceipt.id, '| is_assigned:', isAssignedReceipt, '| montant utilisé:', tuitionFeeReceipt, '| montant_verse:', montant_verse, '| total_paid:', total_paid_receipt, '| montant_du_avant:', montant_du_avant_receipt);
                        // Log debug pour le reçu
                        console.log('[RECEIPT DEBUG] Données du reçu envoyées:', {
                            montant_total_scolarite: tuitionFeeReceipt,
                            total_reductions: totalDiscountsReceipt,
                            montant_du_avant: montant_du_avant_receipt,
                            montant_verse: montant_verse,
                            total_deja_verse: total_deja_verse_apres_paiement,
                            reste_a_payer: resteAPayerReceipt,
                            is_assigned: isAssignedReceipt
                        });

                        // Générer le reçu en HTML
                        const receiptHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reçu de Paiement - ${paymentReceipt.first_name} ${paymentReceipt.last_name}</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 10px;
            background-color: #f5f5f5;
        }
        .receipt-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #1976d2;
            padding-bottom: 15px;
            margin-bottom: 20px;
        }
        .logo-container {
            margin-bottom: 10px;
        }
        .logo {
            max-width: 100px;
            max-height: 60px;
            object-fit: contain;
        }
        .school-name {
            font-size: 20px;
            font-weight: bold;
            color: #1976d2;
            margin-bottom: 3px;
        }
        .receipt-title {
            font-size: 16px;
            color: #333;
            margin-bottom: 8px;
        }
        .receipt-number {
            font-size: 14px;
            color: #666;
        }
        .student-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin-bottom: 20px;
        }
        .info-section {
            background: #f8f9fa;
            padding: 12px;
            border-radius: 6px;
            border-left: 3px solid #1976d2;
        }
        .info-title {
            font-weight: bold;
            color: #1976d2;
            margin-bottom: 8px;
            font-size: 12px;
            text-transform: uppercase;
        }
        .info-content {
            color: #333;
            font-size: 14px;
            line-height: 1.3;
        }
        .financial-summary {
            background: #e3f2fd;
            padding: 15px;
            border-radius: 6px;
            margin-bottom: 20px;
        }
        .financial-title {
            font-size: 16px;
            font-weight: bold;
            color: #1976d2;
            margin-bottom: 12px;
            text-align: center;
        }
        .financial-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            padding: 6px 0;
            border-bottom: 1px solid #e0e0e0;
            font-size: 14px;
        }
        .financial-row:last-child {
            border-bottom: none;
            font-weight: bold;
            font-size: 16px;
            color: #1976d2;
        }
        .amount {
            font-weight: bold;
        }
        .footer {
            margin-top: 20px;
            text-align: center;
            color: #666;
            font-size: 12px;
        }
        .signature-section {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
        }
        .signature-box {
            text-align: center;
            width: 45%;
        }
        .signature-line {
            border-top: 2px solid #333;
            margin-top: 30px;
            padding-top: 8px;
            font-size: 12px;
        }
        .print-button {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #1976d2;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
        }
        @media print {
            .print-button {
                display: none;
            }
            body {
                background: white;
                padding: 0;
                margin: 0;
            }
            .receipt-container {
                box-shadow: none;
                border: 1px solid #ccc;
                padding: 15px;
                margin: 0;
                max-width: none;
            }
            .header {
                padding-bottom: 10px;
                margin-bottom: 15px;
            }
            .student-info {
                gap: 10px;
                margin-bottom: 15px;
            }
            .info-section {
                padding: 8px;
            }
            .financial-summary {
                padding: 12px;
                margin-bottom: 15px;
            }
            .footer {
                margin-top: 15px;
            }
            .signature-section {
                margin-top: 20px;
            }
        }
    </style>
</head>
<body>
    <button class="print-button" onclick="window.print()">Imprimer</button>
    
    <div class="receipt-container">
        <div class="header">
            <div class="logo-container">
                <img src="http://localhost:3000/2ISE.jpg" alt="Logo de l'établissement" class="logo">
            </div>
            <div class="school-name">ÉTABLISSEMENT SCOLAIRE</div>
            <div class="receipt-title">REÇU DE PAIEMENT</div>
            <div class="receipt-number">N° REC-${paymentReceipt.id} - ${new Date(paymentReceipt.payment_date).toLocaleDateString('fr-FR')}</div>
        </div>

        <div class="student-info">
            <div class="info-section">
                <div class="info-title">Informations de l'Élève</div>
                <div class="info-content">
                    <strong>Nom complet:</strong> ${paymentReceipt.first_name} ${paymentReceipt.last_name}<br>
                    <strong>Matricule:</strong> ${paymentReceipt.registration_number}<br>
                    <strong>Classe:</strong> ${paymentReceipt.class_name || 'Non renseigné'}<br>
                    <strong>Année scolaire:</strong> ${paymentReceipt.school_year}<br>
                    <strong>Statut d'affectation:</strong> ${isAssignedReceipt === 1 ? 'Affecté' : 'Non affecté'}
                </div>
            </div>

            <div class="info-section">
                <div class="info-title">Informations du Paiement</div>
                <div class="info-content">
                    <strong>Date de paiement:</strong> ${new Date(paymentReceipt.payment_date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}<br>
                    <strong>Méthode de paiement:</strong> ${getPaymentMethodLabel(paymentReceipt.payment_method)}<br>
                    <strong>Statut:</strong> ${paymentReceipt.status === 'completed' ? 'Complété' : paymentReceipt.status === 'paid' ? 'Payé' : paymentReceipt.status === 'pending' ? 'En attente' : paymentReceipt.status}<br>
                    ${paymentReceipt.payment_method === 'transfer' && transferInfo ? 
                        `<strong>Numéro de virement:</strong> ${transferInfo.check_number}<br>
                         <strong>Banque:</strong> ${transferInfo.bank_name}<br>` : 
                        paymentReceipt.payment_method === 'check' && checkInfo ? 
                        `<strong>Numéro de chèque:</strong> ${checkInfo.check_number}<br>
                         <strong>Banque:</strong> ${checkInfo.bank_name}<br>
                         <strong>Date d'émission:</strong> ${checkInfo.issue_date ? new Date(checkInfo.issue_date).toLocaleDateString('fr-FR') : 'Non renseigné'}<br>` :
                        `<strong>Numéro de transaction:</strong> ${paymentReceipt.transaction_id || 'Non renseigné'}<br>`
                    }
                </div>
            </div>
        </div>

        <div class="financial-summary">
            <div class="financial-title">RÉSUMÉ FINANCIER</div>
            
            <div class="financial-row">
                <span>Montant de la scolarité:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(tuitionFeeReceipt)} FCFA</span>
            </div>
            
            ${totalDiscountsReceipt > 0 ? `
            <div class="financial-row">
                <span>Total des réductions:</span>
                <span class="amount">- ${new Intl.NumberFormat('fr-FR').format(totalDiscountsReceipt)} FCFA</span>
            </div>
            ` : ''}
            
            <div class="financial-row">
                <span>Montant total dû:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(montantTotalDuReceipt)} FCFA</span>
            </div>
            
            <div class="financial-row">
                <span>Montant dû avant ce paiement:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(montant_du_avant_receipt)} FCFA</span>
            </div>
            
            <div class="financial-row">
                <span>Montant versé:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(montant_verse)} FCFA</span>
            </div>
            
            <div class="financial-row">
                <span>Total déjà versé (après ce paiement):</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(total_deja_verse_apres_paiement)} FCFA</span>
            </div>
            
            <div class="financial-row">
                <span>Reste à payer:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(resteAPayerReceipt)} FCFA</span>
            </div>
        </div>

        <div class="footer">
            <p><strong>Statut du compte:</strong> ${surpaiement > 0 ? 'Surpayé' : resteAPayerReceipt > 0 ? 'Non soldé' : 'Soldé'}</p>
            ${surpaiement > 0 ? `<p><strong>Surpaiement:</strong> ${new Intl.NumberFormat('fr-FR').format(surpaiement)} FCFA</p>` : ''}
            <p><strong>Date de génération:</strong> ${new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
        </div>

        <div class="signature-section">
            <div class="signature-box">
                <div class="signature-line">Signature des Parents</div>
            </div>
            <div class="signature-box">
                <div class="signature-line">Signature du Responsable</div>
            </div>
        </div>
    </div>
</body>
</html>`;

                res.status(201).json({
                    message: 'Paiement en présentiel enregistré avec succès.',
                    receiptData: {
                        success: true,
                        html: receiptHtml,
                        payment: {
                            id: paymentReceipt.id,
                            student_name: `${paymentReceipt.first_name} ${paymentReceipt.last_name}`,
                            class_name: paymentReceipt.class_name,
                            school_year: paymentReceipt.school_year,
                            payment_date: paymentReceipt.payment_date,
                            status: paymentReceipt.status,
                            amount: montant_verse,
                            reste_a_payer: resteAPayerReceipt,
                            montant_total_scolarite: tuitionFeeReceipt,
                            total_reductions: totalDiscountsReceipt,
                            montant_du_avant: montant_du_avant_receipt,
                            montant_verse: montant_verse,
                            total_deja_verse: total_deja_verse_apres_paiement,
                            is_assigned: isAssignedReceipt
                        },
                        installment_info: matchedInstallments.length > 0 ? {
                            installment_number: matchedInstallments[0].installment_number,
                            amount_paid: matchedInstallments[0].amount_paid,
                            original_balance: matchedInstallments[0].original_balance,
                            remaining_balance: matchedInstallments[0].original_balance - matchedInstallments[0].amount_paid,
                            total_installments_paid: matchedInstallments.length
                        } : null
                    }
                });
                // Envoi d'email au parent après paiement
                try {
                    const [parentInfoRows] = await connection.query(
                        'SELECT parent_email, parent_first_name, parent_last_name, parent_phone FROM students WHERE id = ?', [student_id]
                    );
                    const parentInfo = parentInfoRows[0];
                    // Récupérer la classe active de l'année du paiement
                    let classNameForEmail = '';
                    const [activeClassRows] = await connection.query(
                        `SELECT c.name FROM enrollments e JOIN classes c ON e.class_id = c.id WHERE e.student_id = ? AND e.school_year = ? AND e.status = 'active' LIMIT 1`, [student_id, currentSchoolYear]
                    );
                    if (activeClassRows.length > 0) {
                        classNameForEmail = activeClassRows[0].name;
                    }
                    if (parentInfo && parentInfo.parent_email) {
                        const emailResult = await emailService.sendPaymentNotification({
                            to: parentInfo.parent_email,
                            parent_first_name: parentInfo.parent_first_name,
                            parent_last_name: parentInfo.parent_last_name,
                            student_first_name: student.first_name,
                            student_last_name: student.last_name,
                            class_name: classNameForEmail,
                            amount: montant_verse,
                            date: paymentReceipt.payment_date,
                            reste_a_payer: resteAPayerReceipt
                        });
                        if (emailResult.success) {
                            console.log('[EMAIL PAYMENT] Notification envoyée au parent:', parentInfo.parent_email);
                        } else {
                            console.error('[EMAIL PAYMENT] Erreur lors de l\'envoi de l\'email au parent:', emailResult.error);
                        }
                    }
                    // Envoi WhatsApp si numéro renseigné
                    
                } catch (err) {
                    console.error('[EMAIL PAYMENT] Exception lors de l\'envoi de l\'email ou WhatsApp au parent:', err);
                }
                return;
            }
        } catch (error) {
            if (connection) await connection.rollback();
            console.error('[ERROR PAYMENT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        } finally {
            if (connection) connection.release();
        }
    },

    // Mettre à jour le statut d'un paiement
    updatePaymentStatus: async(req, res) => {
        const { status } = req.body;
        try {
            await pool.query(
                'UPDATE payments SET status = ? WHERE id = ?', [status, req.params.id]
            );
            res.json({ message: 'Statut du paiement mis à jour avec succès' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les paiements d'un étudiant
    getStudentPayments: async(req, res) => {
        try {
            let query = `
                SELECT p.*, s.first_name, s.last_name
                FROM payments p
                JOIN students s ON p.student_id = s.id
                WHERE p.student_id = ?
            `;
            const params = [req.params.studentId];
            if (req.query.school_year) {
                query += ' AND p.school_year = ?';
                params.push(req.query.school_year);
            }
            query += ' ORDER BY p.payment_date DESC';
            const [payments] = await pool.query(query, params);
            res.json(payments);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les statistiques des paiements
    getPaymentStats: async(req, res) => {
        try {
            const [stats] = await pool.query(`
                SELECT 
                    payment_type,
                    COUNT(*) as total_payments,
                    SUM(amount) as total_amount,
                    AVG(amount) as average_amount,
                    MIN(amount) as min_amount,
                    MAX(amount) as max_amount
                FROM payments
                WHERE status = 'completed' OR status = 'paid'
                GROUP BY payment_type
            `);
            res.json(stats);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les paiements en attente
    getPendingPayments: async(req, res) => {
        try {
            const [payments] = await pool.query(`
                SELECT p.*, s.first_name, s.last_name, s.registration_number
                FROM payments p
                JOIN students s ON p.student_id = s.id
                WHERE p.status = 'pending'
                ORDER BY p.payment_date ASC
            `);
            res.json(payments);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    },

    // Générer un reçu de paiement
    generateReceipt: async(req, res) => {
        try {
            // Vérification de l'ID du paiement
            if (!req.params.id || isNaN(Number(req.params.id))) {
                console.error('[ERROR RECEIPT] ID de paiement invalide:', req.params.id);
                return res.status(400).json({ message: 'ID de paiement invalide' });
            }

            let payment = null;
            let isFromCheckPayments = false;

            // 1. D'abord essayer de récupérer depuis la table payments
            const [paymentRows] = await pool.query(`
                SELECT p.id, p.amount as payment_amount, p.original_amount, p.discount_amount, p.payment_date, p.payment_method, p.status, p.school_year, p.created_by, p.transaction_id, p.class_id, p.student_id,
                       s.first_name, s.last_name, s.registration_number, e.class_id as enrollment_class_id, 
                       c.name as class_name, l.amount as class_amount, l.amount_non_assigned as class_amount_non_assigned
                FROM payments p
                JOIN students s ON p.student_id = s.id
                LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active' AND e.school_year = p.school_year
                LEFT JOIN classes c ON e.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE p.id = ?
            `, [req.params.id]);

            if (paymentRows.length > 0) {
                payment = paymentRows[0];
            } else {
                // 2. Si pas trouvé dans payments, chercher dans check_payments
                const [checkPaymentRows] = await pool.query(`
                    SELECT cp.id, cp.amount as check_payment_amount, cp.check_number, cp.bank_name, cp.issue_date, cp.created_at as payment_date, cp.status, cp.payment_type as payment_method, cp.student_id,
                           s.first_name, s.last_name, s.registration_number, e.class_id as enrollment_class_id, 
                           c.name as class_name, l.amount as class_amount, l.amount_non_assigned as class_amount_non_assigned
                    FROM check_payments cp
                    JOIN students s ON cp.student_id = s.id
                    LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                    LEFT JOIN classes c ON e.class_id = c.id
                    LEFT JOIN levels l ON c.level_id = l.id
                    WHERE cp.id = ?
                `, [req.params.id]);

                if (checkPaymentRows.length > 0) {
                    payment = checkPaymentRows[0];
                    isFromCheckPayments = true;
                }
            }

            if (!payment) {
                console.error('[ERROR RECEIPT] Aucun paiement trouvé pour ce reçu. ID:', req.params.id);
                return res.status(404).json({ message: 'Paiement non trouvé' });
            }

            const student_id = payment.student_id;
            
            // Déterminer l'année scolaire appropriée
            let school_year;
            if (payment.school_year) {
                school_year = payment.school_year;
            } else if (isFromCheckPayments && payment.created_at) {
                // Pour les chèques, déterminer l'année scolaire basée sur la date de création
                const paymentDate = new Date(payment.created_at);
                const currentYear = paymentDate.getFullYear();
                const currentMonth = paymentDate.getMonth() + 1; // getMonth() retourne 0-11
                
                // Si le paiement est entre septembre et août, c'est l'année scolaire en cours
                if (currentMonth >= 9) {
                    school_year = `${currentYear}-${currentYear + 1}`;
                } else {
                    school_year = `${currentYear - 1}-${currentYear}`;
                }
            } else {
                school_year = getCurrentSchoolYear();
            }
            
            // Récupérer le statut d'affectation depuis student_assignments
            const [assignmentRows] = await pool.query(
                'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [student_id, school_year]
            );
            const isAssigned = assignmentRows.length > 0 ? Number(assignmentRows[0].is_assigned) : 0;

            // Récupérer le montant de scolarité selon le statut d'affectation de l'étudiant
            const [enrollmentInfo] = await pool.query(`
                SELECT 
                    CASE 
                        WHEN ? = 1 THEN l.amount 
                        ELSE l.amount_non_assigned 
                    END as tuition_fee
                FROM enrollments e
                JOIN classes c ON e.class_id = c.id
                JOIN levels l ON c.level_id = l.id
                WHERE e.student_id = ? AND e.school_year = ?
            `, [isAssigned, student_id, school_year]);
            
            let tuitionFee;
            if (enrollmentInfo.length > 0) {
                tuitionFee = Number(enrollmentInfo[0].tuition_fee) || 0;
                console.log('[RECEIPT] Montant de scolarité récupéré selon le statut d\'affectation:', tuitionFee, 'isAssigned:', isAssigned);
            } else {
                // Fallback: utiliser original_amount si pas d'inscription trouvée
                tuitionFee = Number(payment.original_amount) || 0;
                console.log('[RECEIPT] Fallback: original_amount utilisé:', tuitionFee);
            }
            
            // DEBUG: Afficher les valeurs pour comprendre le problème
            console.log('[DEBUG RECEIPT] Valeurs récupérées:', {
                payment_amount: isFromCheckPayments ? payment.check_payment_amount : payment.payment_amount,
                payment_original_amount: payment.original_amount,
                tuition_fee_from_class: tuitionFee,
                is_assigned: isAssigned
            });
            // Utiliser discount_amount du paiement comme total des réductions
            let totalDiscounts = Number(payment.discount_amount) || 0;
            console.log('[DEBUG RECEIPT] discount_amount utilisé:', totalDiscounts);



            // Total déjà versé (TOUS les types de paiements) - EXCLURE le paiement actuel
            // CORRECTION FINALE: Utiliser seulement school_year pour un filtrage strict
            
            // 1. Paiements directs (espèces, virement, chèque, Monnaie Fusion)
            const [payments] = await pool.query(
                "SELECT SUM(amount) as total_paid FROM payments WHERE student_id = ? AND (status = 'completed' OR status = 'paid') AND id != ? AND school_year = ?", 
                [student_id, payment.id, school_year]
            );
            
            // 2. Paiements par chèque approuvés
            // Note: Les virements et chèques approuvés sont déjà comptés dans payments, donc on ne les compte pas ici
            const [checkPayments] = await pool.query(
                "SELECT 0 as total_paid"
            );
            
            // 3. Paiements par virement approuvés
            // Note: Les virements et chèques approuvés sont déjà comptés dans payments, donc on ne les compte pas ici
            const [transferPayments] = await pool.query(
                "SELECT 0 as total_paid"
            );
            
            // Calculer le total de tous les paiements (SANS les réductions car elles sont déjà incluses dans les paiements)
            let total_paid = 0;
            total_paid += payments[0] && payments[0].total_paid ? Number(payments[0].total_paid) : 0;
            total_paid += checkPayments[0] && checkPayments[0].total_paid ? Number(checkPayments[0].total_paid) : 0;
            total_paid += transferPayments[0] && transferPayments[0].total_paid ? Number(transferPayments[0].total_paid) : 0;
            total_paid = Math.round(total_paid * 100) / 100;
            
            // Calculer le montant total dû (scolarité - réductions)
            let montantTotalDu = Math.max(0, tuitionFee - totalDiscounts);
            
            // Montant dû avant ce paiement = montant total dû - total déjà versé
            const montant_du_avant = Math.max(0, montantTotalDu - total_paid);
            
            // Debug pour comprendre le problème
            console.log('[DEBUG GENERATE RECEIPT]', {
                tuitionFee,
                totalDiscounts,
                montantTotalDu,
                total_paid,
                montant_du_avant
            });
            
            // Pour Money Fusion, calculer le montant que l'école reçoit (après frais)
            let montant_verse;
            
            // Debug: Afficher les valeurs pour comprendre le problème
            console.log('[DEBUG RECEIPT] Payment data:', {
                id: payment.id,
                amount: isFromCheckPayments ? payment.check_payment_amount : payment.payment_amount,
                original_amount: payment.original_amount,
                payment_method: payment.payment_method
            });
            
            if (payment.payment_method === 'Monnaie Fusion') {
                // Pour Money Fusion, calculer le montant reçu par l'école (97% du montant payé par le parent)
                const montantPayeParParent = payment.original_amount || (isFromCheckPayments ? payment.check_payment_amount : payment.payment_amount);
                montant_verse = montantPayeParParent * 0.97;
            } else {
                // Pour les paiements en présentiel, le montant réellement payé est dans le champ 'amount'
                // Le champ 'original_amount' contient le montant de la scolarité totale
                // CORRECTION: Utiliser le montant réellement payé (amount) et non original_amount
                montant_verse = Number(isFromCheckPayments ? payment.check_payment_amount : payment.payment_amount);
                
                // DEBUG: Vérifier si le montant semble correct
                console.log('[DEBUG RECEIPT] Montant versé calculé:', {
                    payment_amount: isFromCheckPayments ? payment.check_payment_amount : payment.payment_amount,
                    payment_original_amount: payment.original_amount,
                    montant_verse_calculated: montant_verse,
                    payment_method: payment.payment_method
                });
            }
            
            console.log('[DEBUG RECEIPT] Montant versé calculé:', montant_verse);
            
            // CORRECTION: S'assurer que le montant affiché correspond au montant réellement payé
            // Si le montant en base semble incorrect (trop élevé), utiliser une valeur par défaut
            let montant_verse_final = montant_verse;
            if (montant_verse > 10000 && payment.payment_method === 'cash') {
                console.warn('[WARNING RECEIPT] Montant versé semble incorrect:', montant_verse, 'pour un paiement en espèces');
                // Utiliser le montant dû avant ce paiement comme montant versé si c'est plus logique
                if (montant_du_avant > 0 && montant_du_avant < montant_verse) {
                    montant_verse_final = montant_du_avant;
                    console.log('[CORRECTION RECEIPT] Montant corrigé à:', montant_verse_final);
                }
            }
            
            // Reste à payer après ce paiement = montant dû avant - montant versé
            let resteAPayer = Math.max(0, montant_du_avant - montant_verse_final);
            resteAPayer = Math.round(resteAPayer * 100) / 100;
            
            // Détecter si il y a un surpaiement
            const surpaiement = Math.max(0, (total_paid + montant_verse_final) - montantTotalDu);

            // Récupérer les informations spécifiques aux virements et chèques
            let transferInfo = null;
            let checkInfo = null;
            
            if (payment.payment_method === 'transfer') {
                const [transferRows] = await pool.query(`
                    SELECT check_number, bank_name, created_at
                    FROM check_payments 
                    WHERE student_id = ? AND payment_type = 'transfer' AND status = 'approved'
                    ORDER BY created_at DESC
                    LIMIT 1
                `, [student_id]);
                if (transferRows.length > 0) {
                    transferInfo = transferRows[0];
                }
            } else if (payment.payment_method === 'check' || (isFromCheckPayments && payment.payment_type === 'check')) {
                // Si c'est un chèque, utiliser les informations du paiement actuel
                if (isFromCheckPayments) {
                    // Si le paiement vient de check_payments, les informations sont déjà dans payment
                    checkInfo = {
                        check_number: payment.check_number,
                        bank_name: payment.bank_name,
                        issue_date: payment.issue_date
                    };
                } else {
                    // Si le paiement vient de payments, chercher dans check_payments
                    const [checkRows] = await pool.query(`
                        SELECT check_number, bank_name, issue_date
                        FROM check_payments 
                        WHERE student_id = ? AND payment_type = 'check' AND status = 'approved'
                        ORDER BY created_at DESC
                        LIMIT 1
                    `, [student_id]);
                    if (checkRows.length > 0) {
                        checkInfo = checkRows[0];
                    } else {
                        // Si pas trouvé dans check_payments, chercher dans payments avec les informations du chèque
                        const [paymentWithCheckInfo] = await pool.query(`
                            SELECT check_number, bank_name, issue_date
                            FROM payments 
                            WHERE id = ? AND payment_method = 'check'
                        `, [req.params.id]);
                        if (paymentWithCheckInfo.length > 0) {
                            checkInfo = paymentWithCheckInfo[0];
                        }
                    }
                }
            }

            // Générer le reçu en HTML
            const receiptHtml = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Reçu de Paiement - ${payment.first_name} ${payment.last_name}</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 10px;
            background-color: #f5f5f5;
        }
        .receipt-container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #1976d2;
            padding-bottom: 15px;
            margin-bottom: 20px;
        }
        .logo-container {
            margin-bottom: 10px;
        }
        .logo {
            max-width: 100px;
            max-height: 60px;
            object-fit: contain;
        }
        .school-name {
            font-size: 20px;
            font-weight: bold;
            color: #1976d2;
            margin-bottom: 3px;
        }
        .receipt-title {
            font-size: 16px;
            color: #333;
            margin-bottom: 8px;
        }
        .receipt-number {
            font-size: 14px;
            color: #666;
        }
        .student-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
            margin-bottom: 20px;
        }
        .info-section {
            background: #f8f9fa;
            padding: 12px;
            border-radius: 6px;
            border-left: 3px solid #1976d2;
        }
        .info-title {
            font-weight: bold;
            color: #1976d2;
            margin-bottom: 8px;
            font-size: 12px;
            text-transform: uppercase;
        }
        .info-content {
            color: #333;
            font-size: 14px;
            line-height: 1.3;
        }
        .financial-summary {
            background: #e3f2fd;
            padding: 15px;
            border-radius: 6px;
            margin-bottom: 20px;
        }
        .financial-title {
            font-size: 16px;
            font-weight: bold;
            color: #1976d2;
            margin-bottom: 12px;
            text-align: center;
        }
        .financial-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 8px;
            padding: 6px 0;
            border-bottom: 1px solid #e0e0e0;
            font-size: 14px;
        }
        .financial-row:last-child {
            border-bottom: none;
            font-weight: bold;
            font-size: 16px;
            color: #1976d2;
        }
        .amount {
            font-weight: bold;
        }
        .footer {
            margin-top: 20px;
            text-align: center;
            color: #666;
            font-size: 12px;
        }
        .signature-section {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
        }
        .signature-box {
            text-align: center;
            width: 45%;
        }
        .signature-line {
            border-top: 2px solid #333;
            margin-top: 30px;
            padding-top: 8px;
            font-size: 12px;
        }
        .print-button {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #1976d2;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
        }
        @media print {
            .print-button {
                display: none;
            }
            body {
                background: white;
                padding: 0;
                margin: 0;
            }
            .receipt-container {
                box-shadow: none;
                border: 1px solid #ccc;
                padding: 15px;
                margin: 0;
                max-width: none;
            }
            .header {
                padding-bottom: 10px;
                margin-bottom: 15px;
            }
            .student-info {
                gap: 10px;
                margin-bottom: 15px;
            }
            .info-section {
                padding: 8px;
            }
            .financial-summary {
                padding: 12px;
                margin-bottom: 15px;
            }
            .footer {
                margin-top: 15px;
            }
            .signature-section {
                margin-top: 20px;
            }
        }
    </style>
</head>
<body>
    <button class="print-button" onclick="window.print()">Imprimer</button>
    
    <div class="receipt-container">
        <div class="header">
            <div class="logo-container">
                <img src="http://localhost:3000/2ISE.jpg" alt="Logo de l'établissement" class="logo">
            </div>
            <div class="school-name">ÉTABLISSEMENT SCOLAIRE</div>
            <div class="receipt-title">REÇU DE PAIEMENT</div>
            <div class="receipt-number">N° REC-${payment.id} - ${new Date(payment.payment_date).toLocaleDateString('fr-FR')}</div>
        </div>

        <div class="student-info">
            <div class="info-section">
                <div class="info-title">Informations de l'Élève</div>
                <div class="info-content">
                    <strong>Nom complet:</strong> ${payment.first_name} ${payment.last_name}<br>
                    <strong>Matricule:</strong> ${payment.registration_number}<br>
                    <strong>Classe:</strong> ${payment.class_name || 'Non renseigné'}<br>
                    <strong>Année scolaire:</strong> ${payment.school_year}<br>
                    <strong>Statut d'affectation:</strong> ${isAssigned === 1 ? 'Affecté' : 'Non affecté'}<br>
                    <strong>Statut du compte:</strong> ${resteAPayer > 0 ? 'Non soldé' : 'Soldé'}
                </div>
            </div>

            <div class="info-section">
                <div class="info-title">Informations du Paiement</div>
                <div class="info-content">
                    <strong>Date de paiement:</strong> ${new Date(payment.payment_date).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}<br>
                    <strong>Méthode de paiement:</strong> ${getPaymentMethodLabel(payment.payment_method)}<br>
                    <strong>Statut:</strong> ${payment.status === 'completed' ? 'Complété' : payment.status === 'paid' ? 'Payé' : payment.status === 'pending' ? 'En attente' : payment.status}<br>
                    ${payment.payment_method === 'transfer' && transferInfo ? 
                        `<strong>Numéro de virement:</strong> ${transferInfo.check_number}<br>
                         <strong>Banque:</strong> ${transferInfo.bank_name}<br>` : 
                        payment.payment_method === 'check' && checkInfo ? 
                        `<strong>Numéro de chèque:</strong> ${checkInfo.check_number}<br>
                         <strong>Banque:</strong> ${checkInfo.bank_name}<br>
                         <strong>Date d'émission:</strong> ${checkInfo.issue_date ? new Date(checkInfo.issue_date).toLocaleDateString('fr-FR') : 'Non renseigné'}<br>` :
                        `<strong>Numéro de transaction:</strong> ${payment.transaction_id || 'Non renseigné'}<br>`
                    }
                </div>
            </div>
        </div>

        <div class="financial-summary">
            <div class="financial-title">RÉSUMÉ FINANCIER</div>
            
            <div class="financial-row">
                <span>Montant de la scolarité:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(tuitionFee)} FCFA</span>
            </div>
            
            ${totalDiscounts > 0 ? `
            <div class="financial-row">
                <span>Total des réductions:</span>
                <span class="amount">- ${new Intl.NumberFormat('fr-FR').format(totalDiscounts)} FCFA</span>
            </div>
            ` : ''}
            
            <div class="financial-row">
                <span>Montant total dû:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(montantTotalDu)} FCFA</span>
            </div>
            
            <div class="financial-row">
                <span>Montant dû avant ce paiement:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(montant_du_avant)} FCFA</span>
            </div>
            
            ${payment.payment_method === 'Monnaie Fusion' ? `
            <div class="financial-row">
                <span>Montant payé par le parent:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(payment.original_amount || (isFromCheckPayments ? payment.check_payment_amount : payment.payment_amount))} FCFA</span>
            </div>
            <div class="financial-row">
                <span>Frais Money Fusion (3%):</span>
                <span class="amount">- ${new Intl.NumberFormat('fr-FR').format((payment.original_amount || (isFromCheckPayments ? payment.check_payment_amount : payment.payment_amount)) * 0.03)} FCFA</span>
            </div>
            <div class="financial-row" style="background-color: #e8f5e8; padding: 8px; border-radius: 4px; border: 2px solid #4caf50;">
                <span style="font-weight: bold; color: #2e7d32;">Montant reçu par l'école:</span>
                <span class="amount" style="color: #2e7d32; font-weight: bold;">${new Intl.NumberFormat('fr-FR').format(montant_verse_final)} FCFA</span>
            </div>
            ` : `
            <div class="financial-row">
                <span>Montant versé:</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(montant_verse_final)} FCFA</span>
            </div>
            `}
            
            <div class="financial-row">
                <span>Total déjà versé (après ce paiement):</span>
                <span class="amount">${new Intl.NumberFormat('fr-FR').format(total_paid + montant_verse_final)} FCFA</span>
            </div>
            
            <div class="financial-row" style="background-color: ${surpaiement > 0 ? '#fff3e0' : resteAPayer > 0 ? '#ffebee' : '#e8f5e8'}; padding: 10px; border-radius: 4px; margin-top: 10px; border: 2px solid ${surpaiement > 0 ? '#ff9800' : resteAPayer > 0 ? '#f44336' : '#4caf50'};">
                <span style="font-weight: bold; color: ${surpaiement > 0 ? '#e65100' : resteAPayer > 0 ? '#d32f2f' : '#2e7d32'};">Reste à payer:</span>
                <span class="amount" style="color: ${surpaiement > 0 ? '#e65100' : resteAPayer > 0 ? '#d32f2f' : '#2e7d32'}; font-size: 18px;">${new Intl.NumberFormat('fr-FR').format(resteAPayer)} FCFA</span>
            </div>
            ${surpaiement > 0 ? `
            <div class="financial-row" style="background-color: #fff3e0; padding: 10px; border-radius: 4px; margin-top: 10px; border: 2px solid #ff9800;">
                <span style="font-weight: bold; color: #e65100;">Surpaiement:</span>
                <span class="amount" style="color: #e65100; font-size: 18px;">${new Intl.NumberFormat('fr-FR').format(surpaiement)} FCFA</span>
            </div>
            ` : ''}
        </div>

        <div class="footer">
            <div style="background-color: ${surpaiement > 0 ? '#fff3e0' : resteAPayer > 0 ? '#ffebee' : '#e8f5e8'}; padding: 15px; border-radius: 6px; border: 2px solid ${surpaiement > 0 ? '#ff9800' : resteAPayer > 0 ? '#f44336' : '#4caf50'}; margin-bottom: 15px;">
                <p style="text-align: center; margin: 0; font-size: 16px; font-weight: bold; color: ${surpaiement > 0 ? '#e65100' : resteAPayer > 0 ? '#d32f2f' : '#2e7d32'};">
                    <strong>Statut du compte:</strong> ${surpaiement > 0 ? 'SURPAYÉ' : resteAPayer > 0 ? 'NON SOLDÉ' : 'SOLDÉ'}
                </p>
                <p style="text-align: center; margin: 5px 0 0 0; font-size: 14px; color: ${surpaiement > 0 ? '#e65100' : resteAPayer > 0 ? '#d32f2f' : '#2e7d32'};">
                    ${surpaiement > 0 ? `Surpaiement: ${new Intl.NumberFormat('fr-FR').format(surpaiement)} FCFA` : resteAPayer > 0 ? `Reste à payer: ${new Intl.NumberFormat('fr-FR').format(resteAPayer)} FCFA` : 'Compte entièrement soldé'}
                </p>
            </div>
            <p style="text-align: center; margin: 0; color: #666; font-size: 12px;">
                <strong>Date de génération:</strong> ${new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </p>
        </div>

        <div class="signature-section">
            <div class="signature-box">
                <div class="signature-line">Signature des Parents</div>
            </div>
            <div class="signature-box">
                <div class="signature-line">Signature du Responsable</div>
            </div>
        </div>
    </div>
</body>
</html>`;

            // DEBUG: Vérifier les valeurs avant l'envoi de la réponse
            console.log('[DEBUG RECEIPT RESPONSE] Valeurs finales:', {
                montant_verse: montant_verse_final,
                tuition_fee: tuitionFee,
                total_discounts: totalDiscounts,
                reste_a_payer: resteAPayer,
                payment_amount_from_db: isFromCheckPayments ? payment.check_payment_amount : payment.payment_amount,
                payment_original_amount_from_db: payment.original_amount
            });
            
            res.json({
                success: true,
                html: receiptHtml,
                payment: {
                    id: payment.id,
                    student_name: `${payment.first_name} ${payment.last_name}`,
                    class_name: payment.class_name,
                    school_year: payment.school_year,
                    payment_date: payment.payment_date,
                    status: payment.status,
                    amount: montant_verse_final, // Montant réellement payé (corrigé si nécessaire)
                    reste_a_payer: resteAPayer,
                    montant_total_scolarite: tuitionFee,
                    total_reductions: totalDiscounts,
                    montant_du_avant: montant_du_avant,
                    montant_verse: montant_verse_final,
                    total_deja_verse: total_paid + montant_verse_final,
                    is_assigned: isAssigned
                }
            });
        } catch (error) {
            console.error('[ERROR RECEIPT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Vérifier le statut d'un paiement Monnaie Fusion
    checkFusionStatus: async(req, res) => {
        const token = req.params.token;
        if (!token) return res.status(400).json({ message: 'Token requis.' });
        try {
            // Appel à l'API Monnaie Fusion pour vérifier le statut
            const response = await axios.get(`https://www.pay.moneyfusion.net/paiementNotif/${token}`);
            const data = response.data;
            if (!data || !data.statut) {
                return res.status(400).json({ message: 'Réponse Monnaie Fusion invalide.' });
            }
            // Debug tokens
            let tokenPay = null;
            if (data.data && (data.data.tokenPay || data.data.tokenpay)) {
                tokenPay = data.data.tokenPay || data.data.tokenpay;
            } else if (data.tokenPay || data.tokenpay) {
                tokenPay = data.tokenPay || data.tokenpay;
            }
            const allTokens = [token];
            if (tokenPay && tokenPay !== token) allTokens.push(tokenPay);
            console.log('[DEBUG] Token reçu:', token, '| TokenPay:', tokenPay, '| Tous tokens testés:', allTokens);
            console.log('[DEBUG] data.statut reçu de Monnaie Fusion :', data.statut);
            // Si payé, mettre à jour le statut en base
            let updated = 0;
            if (data.statut === 'paid' || data.statut === true || data.statut === 1) {
                for (const t of allTokens) {
                    const [result] = await pool.query('UPDATE payments SET status = ?, payment_method = ?, payment_date = NOW() WHERE transaction_id = ?', ['completed', 'Monnaie Fusion', t]);
                    updated += result.affectedRows;
                    console.log(`[DEBUG] UPDATE payments WHERE transaction_id = '${t}' => affectedRows:`, result.affectedRows);
                }
                if (updated === 0) {
                    console.warn('[WARN] Aucun paiement trouvé à mettre à jour pour les tokens', allTokens);
                } else {
                    // Envoi d'email et WhatsApp au parent après paiement Monnaie Fusion confirmé
                    try {
                        const [paymentInfoRows] = await pool.query(
                            'SELECT p.student_id, p.amount, p.original_amount, s.first_name, s.last_name, s.parent_email, s.parent_first_name, s.parent_last_name, s.parent_phone FROM payments p JOIN students s ON p.student_id = s.id WHERE p.transaction_id = ?', [token]
                        );
                        
                        if (paymentInfoRows.length > 0) {
                            const paymentInfo = paymentInfoRows[0];
                            
                            // Récupérer la classe active de l'année du paiement
                            let classNameForEmail = '';
                            const [activeClassRows] = await pool.query(
                                `SELECT c.name FROM enrollments e JOIN classes c ON e.class_id = c.id WHERE e.student_id = ? AND e.status = 'active' LIMIT 1`, [paymentInfo.student_id]
                            );
                            if (activeClassRows.length > 0) {
                                classNameForEmail = activeClassRows[0].name;
                            }
                            
                            if (paymentInfo.parent_email) {
                                const emailResult = await emailService.sendPaymentNotification({
                                    to: paymentInfo.parent_email,
                                    parent_first_name: paymentInfo.parent_first_name,
                                    parent_last_name: paymentInfo.parent_last_name,
                                    student_first_name: paymentInfo.first_name,
                                    student_last_name: paymentInfo.last_name,
                                    class_name: classNameForEmail,
                                    amount: paymentInfo.original_amount, // Montant payé par le parent
                                    date: new Date(),
                                    reste_a_payer: 0 // À calculer si nécessaire
                                });
                                if (emailResult.success) {
                                    console.log('[EMAIL PAYMENT] Notification Monnaie Fusion envoyée au parent:', paymentInfo.parent_email);
                                } else {
                                    console.error('[EMAIL PAYMENT] Erreur lors de l\'envoi de l\'email au parent:', emailResult.error);
                                }
                            }
                            
                            
                        }
                    } catch (err) {
                        console.error('[EMAIL PAYMENT] Exception lors de l\'envoi de l\'email ou WhatsApp au parent (Monnaie Fusion):', err);
                    }
                }
            }
            // Log supplémentaire pour debug : afficher tous les transaction_id existants
            const [allTx] = await pool.query('SELECT id, student_id, transaction_id, LENGTH(transaction_id) as len, status FROM payments');
            console.log('[DEBUG] Liste des transaction_id existants :', allTx.map(p => ({ id: p.id, student_id: p.student_id, tx: p.transaction_id, len: p.len, status: p.status })));

            // Ajout : récupérer le montant demandé par l'utilisateur pour ce paiement
            const [paymentRows] = await pool.query(
                'SELECT amount, original_amount FROM payments WHERE transaction_id = ?', [token]
            );
            const payment = paymentRows[0];

            return res.json({
                statut: data.statut,
                message: data.message,
                details: {
                    ...(data.data || {}),
                    amount: payment ? (isFromCheckPayments ? payment.check_payment_amount : payment.payment_amount) : undefined,
                    original_amount: payment ? payment.original_amount : undefined
                }
            });
        } catch (err) {
            return res.status(500).json({ message: (err.response && err.response.data && err.response.data.message) || err.message });
        }
    },

    // Webhook pour notifications Monnaie Fusion
    fusionWebhook: async(req, res) => {
        try {
            const body = req.body;
            // Le token de la transaction
            const token = body.tokenPay || body.token || body.tokenpay;
            const statut = body.statut || (body.data && body.data.statut);
            if (!token || !statut) {
                return res.status(400).json({ message: 'Token ou statut manquant.' });
            }
            // Mettre à jour le statut du paiement
            if (statut === 'paid') {
                const [result] = await pool.query('UPDATE payments SET status = ?, payment_method = ?, payment_date = NOW() WHERE transaction_id = ?', ['completed', 'Monnaie Fusion', token]);
                if (result.affectedRows === 0) {
                    console.warn('Aucun paiement trouvé à mettre à jour pour le token (webhook)', token);
                } else {
                    // Envoi d'email et WhatsApp au parent après paiement Monnaie Fusion confirmé via webhook
                    try {
                        const [paymentInfoRows] = await pool.query(
                            'SELECT p.student_id, p.amount, p.original_amount, s.first_name, s.last_name, s.parent_email, s.parent_first_name, s.parent_last_name, s.parent_phone FROM payments p JOIN students s ON p.student_id = s.id WHERE p.transaction_id = ?', [token]
                        );
                        
                        if (paymentInfoRows.length > 0) {
                            const paymentInfo = paymentInfoRows[0];
                            
                            // Récupérer la classe active de l'année du paiement
                            let classNameForEmail = '';
                            const [activeClassRows] = await pool.query(
                                `SELECT c.name FROM enrollments e JOIN classes c ON e.class_id = c.id WHERE e.student_id = ? AND e.status = 'active' LIMIT 1`, [paymentInfo.student_id]
                            );
                            if (activeClassRows.length > 0) {
                                classNameForEmail = activeClassRows[0].name;
                            }
                            
                            if (paymentInfo.parent_email) {
                                const emailResult = await emailService.sendPaymentNotification({
                                    to: paymentInfo.parent_email,
                                    parent_first_name: paymentInfo.parent_first_name,
                                    parent_last_name: paymentInfo.parent_last_name,
                                    student_first_name: paymentInfo.first_name,
                                    student_last_name: paymentInfo.last_name,
                                    class_name: classNameForEmail,
                                    amount: paymentInfo.original_amount, // Montant payé par le parent
                                    date: new Date(),
                                    reste_a_payer: 0 // À calculer si nécessaire
                                });
                                if (emailResult.success) {
                                    console.log('[EMAIL PAYMENT] Notification Monnaie Fusion (webhook) envoyée au parent:', paymentInfo.parent_email);
                                } else {
                                    console.error('[EMAIL PAYMENT] Erreur lors de l\'envoi de l\'email au parent:', emailResult.error);
                                }
                            }
                            
                        }
                    } catch (err) {
                        console.error('[EMAIL PAYMENT] Exception lors de l\'envoi de l\'email ou WhatsApp au parent (Monnaie Fusion webhook):', err);
                    }
                }
            } else {
                await pool.query('UPDATE payments SET status = ?, payment_method = ? WHERE transaction_id = ?', [statut, 'Monnaie Fusion', token]);
            }
            res.status(200).json({ message: 'Statut du paiement mis à jour.' });
        } catch (err) {
            res.status(500).json({ message: err.message });
        }
    },

    // Initier un paiement Monnaie Fusion (sans demander de compte)
    fusionInit: async(req, res) => {
        // Vérifier que l'utilisateur est authentifié
        if (!req.user || !req.user.id) {
            return res.status(401).json({ message: 'Utilisateur non authentifié' });
        }

        const { student_id, amount, numeroSend } = req.body;
        if (!student_id || !amount || !numeroSend) {
            return res.status(400).json({ message: 'ID étudiant, montant et numéro de téléphone requis.' });
        }
        try {
            // Récupérer les infos de l'étudiant
            const [studentRows] = await pool.query('SELECT first_name, last_name FROM students WHERE id = ?', [student_id]);
            if (!studentRows.length) {
                return res.status(404).json({ message: 'Étudiant non trouvé.' });
            }
            const nomclient = `${studentRows[0].first_name} ${studentRows[0].last_name}`;
            const paymentData = {
                totalPrice: Number(amount),
                article: [{ scolarite: Number(amount) }],
                numeroSend: numeroSend,
                nomclient,
                personal_Info: [{ studentId: student_id }],
                return_url: "http://localhost:3000/student/payment-return",
                webhook_url: "http://localhost:5000/api/payments/fusion-webhook"
            };
            const apiUrl = "https://www.pay.moneyfusion.net/MON_Ecommerce/f8ebd53a28ac7ce0/pay/";
            const mfResponse = await axios.post(apiUrl, paymentData, {
                headers: { 'Content-Type': 'application/json' }
            });
            const mfData = mfResponse.data;
            if (!mfData.statut || !mfData.token || !mfData.url) {
                return res.status(400).json({ message: 'Paiement Monnaie Fusion non initié : ' + (mfData.message || 'Erreur inconnue') });
            }
            // Calculer le montant que l'école recevra (97% du montant payé par le parent)
            const amountPaidByParent = Number(amount);
            const fusionFees = amountPaidByParent * 0.03; // 3% de frais
            const amountReceivedBySchool = amountPaidByParent - fusionFees;
            
            console.log('[DEBUG MONEY FUSION] Montant payé par parent:', amountPaidByParent);
            console.log('[DEBUG MONEY FUSION] Frais Money Fusion (3%):', fusionFees);
            console.log('[DEBUG MONEY FUSION] Montant reçu par l\'école:', amountReceivedBySchool);
            
            // Enregistrer la transaction en base avec le montant que l'école recevra
            const currentSchoolYear = getCurrentSchoolYear();
            await pool.query(
                'INSERT INTO payments (student_id, amount, original_amount, status, transaction_id, payment_method, school_year, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [student_id, amountReceivedBySchool, amountPaidByParent, 'pending', mfData.token, 'Monnaie Fusion', currentSchoolYear, req.user.id]
            );
            res.status(201).json({ redirect_url: mfData.url, token: mfData.token });
        } catch (error) {
            res.status(500).json({ message: "Erreur lors de la connexion à Monnaie Fusion : " + error.message });
        }
    },

    // Obtenir les paiements effectués par un utilisateur spécifique
    getPaymentsByUser: async(req, res) => {
        try {
            const userId = req.params.userId;
            const schoolYear = req.query.school_year || getCurrentSchoolYear();

            const [payments] = await pool.query(`
                SELECT p.*, s.first_name, s.last_name,
                       CONCAT(s.first_name, ' ', s.last_name) as student_name
                FROM payments p
                JOIN students s ON p.student_id = s.id
                WHERE p.created_by = ? AND p.school_year = ?
                ORDER BY p.payment_date DESC
            `, [userId, schoolYear]);

            res.json(payments);
        } catch (error) {
            console.error('[ERROR] getPaymentsByUser:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Résumé des paiements : total global, par classe, par niveau
    getPaymentsSummary: async(req, res) => {
        try {
            const schoolYear = req.query.school_year || getCurrentSchoolYear();

            // Total global strict : somme des paiements 'completed' pour l'année
            const [totalRows] = await pool.query(
                `SELECT SUM(amount) as total_paid
                 FROM payments
                 WHERE status = 'completed'
                   AND school_year = ?`, [schoolYear]
            );
            let total_paid = 0;
            if (Array.isArray(totalRows) && totalRows.length > 0 && totalRows[0] && totalRows[0].total_paid) {
                total_paid = totalRows[0].total_paid;
            }

            // Par classe
            const [byClass] = await pool.query(
                `SELECT
                    c.id as class_id,
                    c.name as class_name,
                    SUM(p.amount) as total_paid
                 FROM payments p
                 LEFT JOIN classes c ON p.class_id = c.id
                 WHERE p.status = 'completed'
                   AND p.school_year = ?
                 GROUP BY c.id, c.name`, [schoolYear]
            );

            // Par niveau
            const [byLevel] = await pool.query(
                `SELECT
                    l.name as level_name,
                    SUM(p.amount) as total_paid
                 FROM payments p
                 LEFT JOIN classes c ON p.class_id = c.id
                 LEFT JOIN levels l ON c.level_id = l.id
                 WHERE p.status = 'completed'
                   AND p.school_year = ?
                 GROUP BY l.name`, [schoolYear]
            );

            // Montant payé par les affectés
            const [paidAssignedRows] = await pool.query(
                `SELECT SUM(p.amount) as paid_assigned
                 FROM payments p
                 JOIN student_assignments sa ON p.student_id = sa.student_id AND sa.school_year = p.school_year
                 WHERE p.status = 'completed'
                   AND p.school_year = ?
                   AND sa.is_assigned = 1`, [schoolYear]
            );
            const paid_assigned = (paidAssignedRows[0] && paidAssignedRows[0].paid_assigned) ? paidAssignedRows[0].paid_assigned : 0;

            // Montant payé par les non affectés (somme des montants réellement payés)
            const [paidUnassignedRows] = await pool.query(
                `SELECT SUM(p.amount) as paid_unassigned
                 FROM payments p
                 JOIN student_assignments sa ON p.student_id = sa.student_id AND sa.school_year = p.school_year
                 WHERE p.status = 'completed'
                   AND p.school_year = ?
                   AND sa.is_assigned = 0`, [schoolYear]
            );
            const paid_unassigned = (paidUnassignedRows[0] && paidUnassignedRows[0].paid_unassigned) ? paidUnassignedRows[0].paid_unassigned : 0;

            // Montant attendu pour les affectés (somme des montants de niveau pour chaque élève unique inscrit activement cette année)
            const [expectedAssignedRows] = await pool.query(
                `SELECT SUM(l.amount) as expected_assigned
                 FROM enrollments e
                 LEFT JOIN classes c ON e.class_id = c.id
                 LEFT JOIN levels l ON c.level_id = l.id
                 JOIN student_assignments sa ON e.student_id = sa.student_id AND sa.school_year = e.school_year
                 WHERE e.status = 'active'
                   AND e.school_year = ?
                   AND sa.is_assigned = 1`, [schoolYear]
            );
            const expected_assigned = (expectedAssignedRows[0] && expectedAssignedRows[0].expected_assigned) ? expectedAssignedRows[0].expected_assigned : 0;

            // Montant attendu pour les non affectés (somme des montants non affectés de niveau pour chaque élève unique inscrit activement cette année)
            const [expectedUnassignedRows] = await pool.query(
                `SELECT SUM(l.amount_non_assigned) as expected_unassigned
                 FROM enrollments e
                 LEFT JOIN classes c ON e.class_id = c.id
                 LEFT JOIN levels l ON c.level_id = l.id
                 JOIN student_assignments sa ON e.student_id = sa.student_id AND sa.school_year = e.school_year
                 WHERE e.status = 'active'
                   AND e.school_year = ?
                   AND sa.is_assigned = 0`, [schoolYear]
            );
            const expected_unassigned = (expectedUnassignedRows[0] && expectedUnassignedRows[0].expected_unassigned) ? expectedUnassignedRows[0].expected_unassigned : 0;

            // Reste à payer (jamais négatif)
            const remaining_assigned = Math.max(0, expected_assigned - paid_assigned);
            const remaining_unassigned = Math.max(0, expected_unassigned - paid_unassigned);

            // Montant payé par bon (somme des bons actifs et approuvés pour l'année)
            const [bonRows] = await pool.query(
                `SELECT SUM(amount) as total_bon
                 FROM student_discounts
                 WHERE is_active = TRUE
                   AND approved_by IS NOT NULL
                   AND (school_year IS NULL OR school_year = ?)`, [schoolYear]
            );
            const total_bon = (bonRows[0] && bonRows[0].total_bon) ? bonRows[0].total_bon : 0;

            return res.json({
                school_year: schoolYear,
                total_paid,
                byClass,
                byLevel,
                paid_assigned,
                paid_unassigned,
                expected_assigned,
                expected_unassigned,
                remaining_assigned,
                remaining_unassigned,
                total_bon // <-- nouveau champ
            });
        } catch (err) {
            console.error(err);
            return res.status(500).json({ message: 'Erreur lors du calcul du résumé des paiements' });
        }
    },

    // Récupérer l'historique des reçus d'un élève
    getStudentReceiptHistory: async(req, res) => {
        try {
            const { studentId } = req.params;
            const { school_year } = req.query;

            if (!studentId || isNaN(Number(studentId))) {
                return res.status(400).json({ message: 'ID étudiant invalide' });
            }

            // Récupérer tous les paiements de l'élève avec les informations de reçu
            const [payments] = await pool.query(`
                SELECT 
                    p.id,
                    p.amount as payment_amount,
                    p.original_amount,
                    p.discount_amount,
                    p.payment_date,
                    p.payment_method,
                    p.status,
                    p.school_year,
                    p.created_by,
                    s.first_name,
                    s.last_name,
                    s.registration_number,
                    c.name as class_name,
                    COALESCE(l.amount, 0) as class_amount,
                    COALESCE(l.amount_non_assigned, 0) as class_amount_non_assigned,
                    u.first_name as user_first_name,
                    u.last_name as user_last_name,
                    'payment' as source_type
                FROM payments p
                JOIN students s ON p.student_id = s.id
                LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active' AND e.school_year = p.school_year
                LEFT JOIN classes c ON e.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                LEFT JOIN users u ON p.created_by = u.id
                WHERE p.student_id = ?
                ${school_year ? 'AND p.school_year = ?' : ''}
            `, school_year ? [studentId, school_year] : [studentId]);

            // Récupérer tous les chèques et virements de l'élève (seulement ceux qui ne sont PAS dans payments)
            const [checkPayments] = await pool.query(`
                SELECT 
                    cp.id,
                    cp.amount as check_payment_amount,
                    cp.created_at as payment_date,
                    CASE 
                        WHEN cp.payment_type = 'check' THEN 'check'
                        WHEN cp.payment_type = 'transfer' THEN 'transfer'
                        ELSE 'check'
                    END as payment_method,
                    cp.status,
                    ? as school_year,
                    NULL as created_by,
                    s.first_name,
                    s.last_name,
                    s.registration_number,
                    c.name as class_name,
                    COALESCE(l.amount, 0) as class_amount,
                    COALESCE(l.amount_non_assigned, 0) as class_amount_non_assigned,
                    NULL as user_first_name,
                    NULL as user_last_name,
                    'check_payment' as source_type,
                    cp.payment_type,
                    cp.check_number,
                    cp.bank_name,
                    cp.issue_date
                FROM check_payments cp
                JOIN students s ON cp.student_id = s.id
                LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active' AND e.school_year = ?
                LEFT JOIN classes c ON e.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE cp.student_id = ?
                ${school_year ? 'AND cp.created_at >= ?' : ''}
                AND cp.status != 'approved'  -- Exclure les chèques approuvés car ils sont déjà dans payments
                AND NOT (cp.payment_type = 'transfer' AND cp.status = 'approved')  -- Exclure les virements approuvés car ils sont déjà dans payments
            `, school_year ? [school_year, school_year, studentId, `${school_year}-01-01`] : [getCurrentSchoolYear(), getCurrentSchoolYear(), studentId]);

            // Combiner les paiements et les chèques/virements
            const allPayments = [...payments, ...checkPayments];

            // Récupérer toutes les inscriptions de l'élève
            const [enrollments] = await pool.query(`
                SELECT 
                    e.id,
                    e.enrollment_date,
                    e.status,
                    e.school_year,
                    e.created_by,
                    c.name as class_name,
                    u.first_name as user_first_name,
                    u.last_name as user_last_name
                FROM enrollments e
                JOIN classes c ON e.class_id = c.id
                LEFT JOIN users u ON e.created_by = u.id
                WHERE e.student_id = ?
                ${school_year ? 'AND e.school_year = ?' : ''}
                ORDER BY e.enrollment_date DESC
            `, school_year ? [studentId, school_year] : [studentId]);

            // Calculer les statistiques pour chaque paiement
            const receiptsWithStats = await Promise.all(allPayments.map(async(payment) => {
                // Récupérer les informations du chèque si c'est un paiement par chèque qui vient de payments
                let checkInfo = null;
                if (payment.source_type === 'payment' && payment.payment_method === 'check') {
                    const [checkRows] = await pool.query(`
                        SELECT check_number, bank_name, issue_date
                        FROM check_payments 
                        WHERE student_id = ? AND payment_type = 'check' AND status = 'approved'
                        ORDER BY created_at DESC
                        LIMIT 1
                    `, [studentId]);
                    if (checkRows.length > 0) {
                        checkInfo = checkRows[0];
                    }
                }
                const student_id = payment.student_id || studentId;
                const payment_school_year = payment.school_year;
                
                // Récupérer le statut d'affectation depuis student_assignments
                const [assignmentRows] = await pool.query(
                    'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [student_id, payment_school_year]
                );
                const isAssigned = assignmentRows.length > 0 ? Number(assignmentRows[0].is_assigned) : 0;

                // Pour les paiements de la table payments, utiliser les montants réels enregistrés
                if (payment.source_type === 'payment') {
                    // Debug pour voir les données du paiement
                    console.log('[DEBUG RECEIPT HISTORY] Données du paiement:', {
                        id: payment.id,
                        amount: payment.payment_amount,
                        original_amount: payment.original_amount,
                        discount_amount: payment.discount_amount,
                        payment_method: payment.payment_method,
                        payment_date: payment.payment_date
                    });
                    
                    // Utiliser directement les données du paiement sans requête supplémentaire
                    const originalAmount = Number(payment.original_amount) || 0;
                    const discountAmount = Number(payment.discount_amount) || 0;
                    const montantVerse = Number(payment.payment_amount) || 0; // Montant réellement payé
                    
                    // Calculer le montant total dû (scolarité - réductions)
                    const montantTotalDu = Math.max(0, originalAmount - discountAmount);
                    
                    // Calculer le total payé avant ce paiement
                    const [previousPayments] = await pool.query(
                        "SELECT SUM(amount) as total_paid FROM payments WHERE student_id = ? AND (status = 'completed' OR status = 'paid') AND school_year = ? AND payment_date < ?", 
                        [student_id, payment_school_year, payment.payment_date]
                    );
                    const total_paid_before = previousPayments[0] && previousPayments[0].total_paid ? Number(previousPayments[0].total_paid) : 0;
                    
                    // Calculer le montant dû avant ce paiement
                    const montant_du_avant = Math.max(0, montantTotalDu - total_paid_before);
                    
                    // Calculer le total payé jusqu'à ce paiement (incluant ce paiement)
                    const total_paid_including_this = total_paid_before + montantVerse;
                    
                    // Calculer le reste à payer après ce paiement
                    // Si le montant versé dépasse le montant dû, le reste est 0
                    const reste_a_payer = Math.max(0, montant_du_avant - montantVerse);

                    return {
                        ...payment,
                        receipt_number: `REC-${payment.id}`,
                        tuition_fee: originalAmount,
                        montant_verse: montantVerse, // Montant réellement versé (depuis payment.amount)
                        total_discounts: discountAmount,
                        total_paid_before: total_paid_before,
                        montant_total_du: montantTotalDu,
                        montant_du_avant: montant_du_avant,
                        reste_a_payer: reste_a_payer,
                        is_assigned: isAssigned,
                        payment_method: payment.payment_method,
                        // Ajouter les informations du chèque si elles existent
                        check_number: payment.check_number || (checkInfo ? checkInfo.check_number : null),
                        bank_name: payment.bank_name || (checkInfo ? checkInfo.bank_name : null),
                        issue_date: payment.issue_date || (checkInfo ? checkInfo.issue_date : null)
                    };
                }

                // Pour les chèques/virements non approuvés, utiliser les montants de la classe
                let tuitionFee = 0;
                if (payment.class_amount || payment.class_amount_non_assigned) {
                    if (isAssigned === 1) {
                        tuitionFee = Number(payment.class_amount) || 0;
                    } else {
                        tuitionFee = Number(payment.class_amount_non_assigned) || 0;
                    }
                } else {
                    // Si pas de montant de classe, utiliser le montant du paiement comme référence
                    tuitionFee = Number(payment.check_payment_amount) || 0;
                }

                // Pour les chèques/virements, pas de réductions appliquées
                let totalDiscounts = 0;

                // Total déjà versé avant ce paiement
                const [previousPayments] = await pool.query(
                    "SELECT SUM(amount) as total_paid FROM payments WHERE student_id = ? AND (status = 'completed' OR status = 'paid') AND school_year = ? AND payment_date <= ?", [student_id, payment_school_year, payment.payment_date]
                );
                let total_paid_before = previousPayments[0] && previousPayments[0].total_paid ? Number(previousPayments[0].total_paid) : 0;
                total_paid_before = Math.round(total_paid_before * 100) / 100;

                // Calculer le reste à payer
                let montantTotalDu = Math.max(0, tuitionFee - totalDiscounts);
                let resteAPayer = Math.max(0, montantTotalDu - total_paid_before);
                resteAPayer = Math.round(resteAPayer * 100) / 100;

                // S'assurer que tous les montants sont des nombres valides
                tuitionFee = Number(tuitionFee) || 0;
                totalDiscounts = Number(totalDiscounts) || 0;
                total_paid_before = Number(total_paid_before) || 0;
                montantTotalDu = Number(montantTotalDu) || 0;
                resteAPayer = Number(resteAPayer) || 0;

                // Déterminer la méthode de paiement correcte
                let displayPaymentMethod = payment.payment_method;
                if (payment.source_type === 'check_payment') {
                    if (payment.payment_type === 'transfer') {
                        displayPaymentMethod = 'transfer';
                    } else {
                        displayPaymentMethod = 'check';
                    }
                }

                return {
                    ...payment,
                    receipt_number: `REC-${payment.id}`,
                    tuition_fee: tuitionFee,
                    montant_verse: Number(payment.check_payment_amount), // Montant réellement versé (depuis check_payments)
                    total_discounts: totalDiscounts,
                    total_paid_before: total_paid_before,
                    montant_total_du: montantTotalDu,
                    reste_a_payer: resteAPayer,
                    is_assigned: isAssigned,
                    payment_method: displayPaymentMethod,
                    // Ajouter les informations du chèque si elles existent
                    check_number: payment.check_number || (checkInfo ? checkInfo.check_number : null),
                    bank_name: payment.bank_name || (checkInfo ? checkInfo.bank_name : null),
                    issue_date: payment.issue_date || (checkInfo ? checkInfo.issue_date : null)
                };
            }));

            // Trier par date de paiement (du plus récent au plus ancien)
            receiptsWithStats.sort((a, b) => new Date(b.payment_date) - new Date(a.payment_date));

            // Calculer le reste à payer actuel global
            let currentResteAPayer = 0;
            if (receiptsWithStats.length > 0) {
                // Prendre les informations du paiement le plus récent pour les calculs globaux
                const latestPayment = receiptsWithStats[0];
                
                // Récupérer la scolarité actuelle de l'étudiant
                const [currentEnrollment] = await pool.query(`
                    SELECT l.amount, l.amount_non_assigned
                    FROM enrollments e
                    JOIN classes c ON e.class_id = c.id
                    JOIN levels l ON c.level_id = l.id
                    WHERE e.student_id = ? AND e.status = 'active' AND e.school_year = ?
                `, [studentId, school_year || getCurrentSchoolYear()]);

                if (currentEnrollment.length > 0) {
                    const enrollment = currentEnrollment[0];
                    
                    // Récupérer le statut d'affectation depuis student_assignments
                    const [assignmentRows] = await pool.query(
                        'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', 
                        [studentId, school_year || getCurrentSchoolYear()]
                    );
                    const isAssigned = assignmentRows.length > 0 ? Number(assignmentRows[0].is_assigned) : 0;
                    const tuitionFee = isAssigned === 1 ? Number(enrollment.amount) : Number(enrollment.amount_non_assigned);

                    // Récupérer les réductions actives (montants fixes et pourcentages)
                    const [currentDiscounts] = await pool.query(`
                        SELECT sd.*, dt.name as discount_type_name, dt.is_percentage
                        FROM student_discounts sd
                        JOIN discount_types dt ON sd.discount_type_id = dt.id
                        WHERE sd.student_id = ? AND sd.is_active = TRUE AND sd.approved_by IS NOT NULL
                        AND (sd.school_year IS NULL OR sd.school_year = ?)
                    `, [studentId, school_year || getCurrentSchoolYear()]);

                    let totalDiscounts = 0;
                    currentDiscounts.forEach(discount => {
                        // TOUJOURS utiliser le montant saisi, peu importe le type de réduction
                        totalDiscounts += Number(discount.amount) || 0;
                    });
                    totalDiscounts = Math.round(totalDiscounts * 100) / 100;

                    // Récupérer le total payé (montants versés)
                    const [totalPaid] = await pool.query(`
                        SELECT SUM(amount) as total_paid
                        FROM payments
                        WHERE student_id = ? AND (status = 'completed' OR status = 'paid')
                        AND school_year = ?
                    `, [studentId, school_year || getCurrentSchoolYear()]);

                    const totalPaidAmount = totalPaid[0]?.total_paid || 0;

                    // Calculer le reste à payer actuel
                    // Montant total dû = Scolarité - Réductions
                    // Reste à payer = Montant total dû - Total payé
                    const montantTotalDu = Math.max(0, tuitionFee - totalDiscounts);
                    currentResteAPayer = Math.max(0, montantTotalDu - totalPaidAmount);
                }
            }

            const studentData = payments.length > 0 ? {
                id: payments[0].student_id,
                first_name: payments[0].first_name,
                last_name: payments[0].last_name,
                registration_number: payments[0].registration_number
            } : {
                id: null,
                first_name: '',
                last_name: '',
                registration_number: ''
            };

            res.json({
                student: studentData,
                payments: receiptsWithStats,
                enrollments: enrollments,
                current_reste_a_payer: currentResteAPayer
            });

        } catch (error) {
            console.error('Erreur lors de la récupération de l\'historique des reçus:', error);
            res.status(500).json({ message: 'Erreur lors de la récupération de l\'historique des reçus' });
        }
    }
};

module.exports = paymentController;