const pool = require('../config/database');
const emailService = require('../services/emailService');

// Récupérer tous les chèques
const getAllChecks = async(req, res) => {
    try {
        const schoolYear = req.query.school_year || '2024-2025'; // Valeur par défaut

        const query = `
      SELECT 
        c.id,
        c.student_id,
        CONCAT(s.first_name, ' ', s.last_name) as student_name,
        c.amount,
        c.check_number,
        c.bank_name,
        c.issue_date,
        c.payment_type,
        c.status,
        c.notes,
        c.created_at
      FROM check_payments c
      JOIN students s ON c.student_id = s.id
      WHERE c.school_year = ?
      ORDER BY c.created_at DESC
    `;

        const [rows] = await pool.query(query, [schoolYear]);
        res.json(rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des chèques:', error);
        res.status(500).json({ message: 'Erreur lors de la récupération des chèques' });
    }
};

// Approuver un chèque
const approveCheck = async(req, res) => {
    try {
        const { id } = req.params;
        const { notes } = req.body;

        // Récupérer les informations du chèque
        const [checkRows] = await pool.query(
            'SELECT * FROM check_payments WHERE id = ?', [id]
        );

        if (checkRows.length === 0) {
            return res.status(404).json({ message: 'Chèque non trouvé' });
        }

        const check = checkRows[0];

        // Mettre à jour le statut du chèque
        await pool.query(
            'UPDATE check_payments SET status = ?, notes = ?, updated_at = NOW() WHERE id = ?', ['approved', notes, id]
        );

        // Récupérer la classe active de l'étudiant pour l'année scolaire courante
        const { getCurrentSchoolYear } = require('../config/schoolYear');
        const currentSchoolYear = getCurrentSchoolYear();

        // Récupérer la classe active de l'étudiant
        const [enrollmentRows] = await pool.query(
            'SELECT class_id FROM enrollments WHERE student_id = ? AND status = "active" AND school_year = ?', [check.student_id, currentSchoolYear]
        );

        const classId = enrollmentRows.length > 0 ? enrollmentRows[0].class_id : null;

        // Récupérer les versements actifs pour cette classe
        const [installments] = await pool.query(
            'SELECT * FROM level_installments li JOIN classes c ON li.level_id = c.level_id WHERE c.id = ? ORDER BY li.installment_number', [classId]
        );

        // Récupérer les soldes des versements pour cet étudiant
        let [installmentBalances] = await pool.query(
            `SELECT sib.*, li.installment_number, li.due_date, li.percentage
             FROM student_installment_balances sib
             JOIN level_installments li ON sib.level_installment_id = li.id
             WHERE sib.student_id = ? AND sib.school_year = ? AND sib.balance > 0
             ORDER BY li.installment_number`, [check.student_id, currentSchoolYear]
        );

        // Si aucun solde trouvé, créer les soldes automatiquement
        if (installmentBalances.length === 0 && installments.length > 0) {
            // Récupérer le statut d'affectation de l'étudiant
            const [assignmentRows] = await pool.query(
                'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [check.student_id, currentSchoolYear]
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
                await pool.query(`
                    INSERT INTO student_installment_balances 
                    (student_id, level_installment_id, total_amount, amount_paid, balance, school_year, created_at, updated_at)
                    VALUES (?, ?, ?, 0, ?, ?, NOW(), NOW())
                    ON DUPLICATE KEY UPDATE 
                    updated_at = NOW()
                `, [check.student_id, installment.id, installmentAmount, installmentAmount, currentSchoolYear]);
            }

            // Récupérer à nouveau les soldes après création
            [installmentBalances] = await pool.query(
                `SELECT sib.*, li.installment_number, li.due_date, li.percentage
                 FROM student_installment_balances sib
                 JOIN level_installments li ON sib.level_installment_id = li.id
                 WHERE sib.student_id = ? AND sib.school_year = ? AND sib.balance > 0
                 ORDER BY li.installment_number`, [check.student_id, currentSchoolYear]
            );
        }

        // Vérifier si le paiement correspond à un versement spécifique
        let matchedInstallments = [];
        let remainingAmount = Number(check.amount);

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
        const [paymentResult] = await pool.query(
            'INSERT INTO payments (student_id, amount, original_amount, payment_date, status, payment_method, school_year, class_id, created_by) VALUES (?, ?, ?, NOW(), ?, ?, ?, ?, ?)', [check.student_id, check.amount, check.amount, 'completed', 'check', currentSchoolYear, classId, req.user.id]
        );

        // ENREGISTRER LES PAIEMENTS DE VERSEMENTS SI CORRESPONDANCE
        if (matchedInstallments.length > 0) {
            for (const matchedInstallment of matchedInstallments) {
                // Créer le paiement de versement
                await pool.query(`
                    INSERT INTO installment_payments 
                    (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                    VALUES (?, ?, ?, 'check', 'completed', ?, ?, ?)
                `, [matchedInstallment.level_installment_id, check.student_id, matchedInstallment.amount_paid, `Paiement automatique via chèque approuvé (ID: ${paymentResult.insertId})`, req.user.id, currentSchoolYear]);

                // Mettre à jour le solde du versement
                // CORRECTION: Utiliser une approche en deux étapes pour le balance
                // Étape 1: Mettre à jour amount_paid
                await pool.query(`
                    UPDATE student_installment_balances 
                    SET amount_paid = amount_paid + ?,
                        last_payment_date = NOW()
                    WHERE student_id = ? 
                    AND level_installment_id = ? 
                    AND school_year = ?
                `, [matchedInstallment.amount_paid, check.student_id, matchedInstallment.level_installment_id, currentSchoolYear]);

                // Étape 2: Mettre à jour balance en utilisant la nouvelle valeur de amount_paid
                await pool.query(`
                    UPDATE student_installment_balances 
                    SET balance = total_amount - amount_paid
                    WHERE student_id = ? 
                    AND level_installment_id = ? 
                    AND school_year = ?
                `, [check.student_id, matchedInstallment.level_installment_id, currentSchoolYear]);
            }
        }

        // Envoi d'email et WhatsApp au parent après approbation du chèque
        try {
            const [parentInfoRows] = await pool.query(
                'SELECT parent_email, parent_first_name, parent_last_name, parent_phone FROM students WHERE id = ?', [check.student_id]
            );
            const parentInfo = parentInfoRows[0];

            // Récupérer les informations de l'étudiant
            const [studentRows] = await pool.query(
                'SELECT first_name, last_name FROM students WHERE id = ?', [check.student_id]
            );
            const student = studentRows[0];

            // Récupérer la classe active de l'année du paiement
            let classNameForEmail = '';
            const [activeClassRows] = await pool.query(
                `SELECT c.name FROM enrollments e JOIN classes c ON e.class_id = c.id WHERE e.student_id = ? AND e.school_year = ? AND e.status = 'active' LIMIT 1`, [check.student_id, currentSchoolYear]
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
                    amount: check.amount,
                    date: new Date(),
                    reste_a_payer: 0 // À calculer si nécessaire
                });
                if (emailResult.success) {
                    console.log('[EMAIL PAYMENT] Notification chèque approuvé envoyée au parent:', parentInfo.parent_email);
                } else {
                    console.error('[EMAIL PAYMENT] Erreur lors de l\'envoi de l\'email au parent:', emailResult.error);
                }
            }

        } catch (err) {
            console.error('[EMAIL PAYMENT] Exception lors de l\'envoi de l\'email ou WhatsApp au parent:', err);
        }

        res.json({
            message: 'Chèque approuvé avec succès et paiement créé',
            payment_id: paymentResult.insertId
        });
    } catch (error) {
        console.error('Erreur lors de l\'approbation du chèque:', error);
        res.status(500).json({ message: 'Erreur lors de l\'approbation du chèque' });
    }
};

// Rejeter un chèque
const rejectCheck = async(req, res) => {
    try {
        const { id } = req.params;
        const { notes } = req.body;

        const query = `
      UPDATE check_payments 
      SET status = 'rejected', notes = ?, updated_at = NOW()
      WHERE id = ?
    `;

        const [result] = await pool.query(query, [notes, id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Chèque non trouvé' });
        }

        res.json({ message: 'Chèque rejeté avec succès' });
    } catch (error) {
        console.error('Erreur lors du rejet du chèque:', error);
        res.status(500).json({ message: 'Erreur lors du rejet du chèque' });
    }
};

// Créer un nouveau chèque (pour les étudiants)
const createCheck = async(req, res) => {
    try {
        const { student_id, amount, check_number, bank_name, issue_date } = req.body;

        const query = `
      INSERT INTO check_payments (student_id, amount, check_number, bank_name, issue_date, status, created_at)
      VALUES (?, ?, ?, ?, ?, 'pending', NOW())
    `;

        const [result] = await pool.query(query, [student_id, amount, check_number, bank_name, issue_date]);

        res.status(201).json({
            message: 'Chèque soumis avec succès',
            id: result.insertId
        });
    } catch (error) {
        console.error('Erreur lors de la création du chèque:', error);
        res.status(500).json({ message: 'Erreur lors de la création du chèque' });
    }
};

// Récupérer les chèques par utilisateur (basé sur les paiements créés par l'utilisateur)
const getChecksByUser = async(req, res) => {
    try {
        const { userId } = req.params;

        // Récupérer les chèques qui ont été approuvés et transformés en paiements par cet utilisateur
        const query = `
            SELECT 
                c.id,
                c.student_id,
                CONCAT(s.first_name, ' ', s.last_name) as student_name,
                c.amount,
                c.check_number,
                c.bank_name,
                c.issue_date,
                c.payment_type,
                c.status,
                c.notes,
                c.created_at,
                p.created_by as approved_by_user_id
            FROM check_payments c
            JOIN students s ON c.student_id = s.id
            LEFT JOIN payments p ON p.student_id = c.student_id 
                AND p.amount = c.amount 
                AND p.payment_method = 'check'
                AND p.created_by = ?
            WHERE c.status = 'approved' AND p.created_by = ?
            ORDER BY c.created_at DESC
        `;

        const [rows] = await pool.query(query, [userId, userId]);
        res.json(rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des chèques par utilisateur:', error);
        res.status(500).json({ message: 'Erreur lors de la récupération des chèques par utilisateur' });
    }
};

module.exports = {
    getAllChecks,
    approveCheck,
    rejectCheck,
    createCheck,
    getChecksByUser
};