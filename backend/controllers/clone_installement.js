const pool = require('../config/database');
const { getCurrentSchoolYear } = require('../config/schoolYear');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
    }
});

const installmentController = {
    // Créer les versements par défaut pour une classe
    createDefaultInstallments: async(req, res) => {
        const { class_id, payment_type } = req.body;

        if (!class_id || !payment_type) {
            return res.status(400).json({
                message: 'class_id et payment_type sont requis'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Vérifier si la classe existe
            const [classExists] = await connection.query(
                'SELECT c.id, c.name, c.level_id, l.amount, l.amount_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [class_id]
            );

            if (classExists.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Classe non trouvée' });
            }

            const classInfo = classExists[0];
            const levelId = classInfo.level_id;
            const classAmount = payment_type === 'assigned' ? classInfo.amount : classInfo.amount_non_assigned;

            if (!classAmount || classAmount <= 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Montant non défini pour le type de paiement ${payment_type}`
                });
            }

            // Vérifier si des versements existent déjà pour cette classe et type
            const [existingInstallments] = await connection.query(
                'SELECT li.id FROM level_installments li JOIN classes c ON li.level_id = c.level_id WHERE c.id = ? AND li.payment_type = ?', [class_id, payment_type]
            );

            if (existingInstallments.length > 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: 'Des versements existent déjà pour cette classe et ce type de paiement'
                });
            }

            // Créer les versements par défaut (3 versements)
            const installments = [{
                    installment_number: 1,
                    percentage: 40.00,
                    amount: Math.round((classAmount * 40) / 100),
                    due_date: new Date(new Date().getFullYear(), 9, 15) // 15 octobre
                },
                {
                    installment_number: 2,
                    percentage: 30.00,
                    amount: Math.round((classAmount * 30) / 100),
                    due_date: new Date(new Date().getFullYear() + 1, 0, 15) // 15 janvier
                },
                {
                    installment_number: 3,
                    percentage: 30.00,
                    amount: Math.round((classAmount * 30) / 100),
                    due_date: new Date(new Date().getFullYear() + 1, 3, 15) // 15 avril
                }
            ];

            // Ajuster le dernier versement pour s'assurer que le total est exact
            const totalCalculated = installments.reduce((sum, inst) => sum + inst.amount, 0);
            if (totalCalculated !== classAmount) {
                installments[2].amount = classAmount - installments[0].amount - installments[1].amount;
                installments[2].percentage = ((installments[2].amount / classAmount) * 100).toFixed(2);
            }

            for (const installment of installments) {
                await connection.query(
                    `INSERT INTO level_installments 
                    (level_id, payment_type, installment_number, amount, due_date, percentage) 
                    VALUES (?, ?, ?, ?, ?, ?)`, [
                        levelId,
                        payment_type,
                        installment.installment_number,
                        installment.amount,
                        installment.due_date.toISOString().split('T')[0],
                        installment.percentage
                    ]
                );
            }

            await connection.commit();

            res.status(201).json({
                message: 'Versements créés avec succès',
                class_name: classInfo.name,
                payment_type: payment_type,
                total_amount: classAmount,
                installments_created: installments.length,
                installments: installments
            });

        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors de la création des versements:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Obtenir les versements d'une classe
    getClassInstallments: async(req, res) => {
        const { class_id } = req.params;
        const { payment_type, school_year } = req.query;

        try {
            let query = `
                SELECT li.*, c.name as class_name
                FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                WHERE c.id = ?
            `;
            const params = [class_id];

            if (payment_type) {
                query += ' AND li.payment_type = ?';
                params.push(payment_type);
            }

            query += ' ORDER BY li.installment_number';

            const [installments] = await pool.query(query, params);

            // Si aucun versement trouvé, proposer de créer les versements par défaut
            if (installments.length === 0) {
                const [classInfo] = await pool.query(
                    'SELECT c.name, l.amount, l.amount_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [class_id]
                );

                if (classInfo.length > 0) {
                    return res.json({
                        installments: [],
                        class_info: classInfo[0],
                        message: 'Aucun versement trouvé. Vous pouvez créer les versements par défaut.',
                        can_create_default: true
                    });
                }
            }

            res.json({
                installments: installments,
                total_installments: installments.length
            });

        } catch (error) {
            console.error('Erreur lors de la récupération des versements:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les versements d'un étudiant
    getStudentInstallments: async(req, res) => {
        const { student_id } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer la classe de l'étudiant
            const [enrollment] = await pool.query(
                `SELECT e.class_id, c.name as class_name, sa.is_assigned
                FROM enrollments e
                JOIN classes c ON e.class_id = c.id
                LEFT JOIN student_assignments sa ON e.student_id = sa.student_id AND sa.school_year = e.school_year
                WHERE e.student_id = ? AND e.status = 'active' AND e.school_year = ?`, [student_id, selectedSchoolYear]
            );

            if (enrollment.length === 0) {
                return res.status(404).json({
                    message: 'Étudiant non inscrit dans une classe pour cette année scolaire'
                });
            }

            const classId = enrollment[0].class_id;
            const isAssigned = enrollment[0].is_assigned || 0;
            const paymentType = isAssigned ? 'assigned' : 'non_assigned';

            // Récupérer les versements avec les soldes
            const [installments] = await pool.query(
                `SELECT 
                    i.*,
                    sib.total_amount,
                    sib.amount_paid,
                    sib.balance,
                    sib.is_overdue,
                    sib.last_payment_date,
                    CASE 
                        WHEN sib.balance = 0 THEN 'paid'
                        WHEN sib.is_overdue = 1 THEN 'overdue'
                        WHEN i.due_date < CURDATE() THEN 'overdue'
                        ELSE 'pending'
                    END as status
                FROM level_installments li
                LEFT JOIN student_installment_balances sib ON li.id = sib.level_installment_id 
                    AND sib.student_id = ? AND sib.school_year = ?
                JOIN classes c ON li.level_id = c.level_id
                WHERE c.id = ? AND li.payment_type = ?
                ORDER BY li.installment_number`, [student_id, selectedSchoolYear, classId, paymentType]
            );

            // Si aucun solde trouvé, créer les soldes
            if (installments.length > 0 && !installments[0].total_amount) {
                await pool.query(
                    'CALL CreateStudentInstallmentBalances(?, ?, ?)', [student_id, classId, selectedSchoolYear]
                );

                // Récupérer à nouveau avec les soldes créés
                const [updatedInstallments] = await pool.query(
                    `SELECT 
                        i.*,
                        sib.total_amount,
                        sib.amount_paid,
                        sib.balance,
                        sib.is_overdue,
                        sib.last_payment_date,
                        CASE 
                            WHEN sib.balance = 0 THEN 'paid'
                            WHEN sib.is_overdue = 1 THEN 'overdue'
                            WHEN i.due_date < CURDATE() THEN 'overdue'
                            ELSE 'pending'
                        END as status
                    FROM level_installments li
                    LEFT JOIN student_installment_balances sib ON li.id = sib.level_installment_id 
                        AND sib.student_id = ? AND sib.school_year = ?
                    JOIN classes c ON li.level_id = c.level_id
                    WHERE c.id = ? AND li.payment_type = ?
                    ORDER BY li.installment_number`, [student_id, selectedSchoolYear, classId, paymentType]
                );

                return res.json({
                    installments: updatedInstallments,
                    class_name: enrollment[0].class_name,
                    payment_type: paymentType,
                    school_year: selectedSchoolYear
                });
            }

            res.json({
                installments: installments,
                class_name: enrollment[0].class_name,
                payment_type: paymentType,
                school_year: selectedSchoolYear
            });

        } catch (error) {
            console.error('Erreur lors de la récupération des versements de l\'étudiant:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Effectuer un paiement de versement avec report automatique
    makeInstallmentPayment: async(req, res) => {
        const { installment_id, student_id, amount_paid, payment_method, description } = req.body;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        if (!installment_id || !student_id || !amount_paid || !payment_method) {
            return res.status(400).json({
                message: 'installment_id, student_id, amount_paid et payment_method sont requis'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Vérifier que le versement existe
            const [installment] = await connection.query(
                'SELECT * FROM level_installments WHERE id = ?', [installment_id]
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
                WHERE s.id = ? AND e.status = 'active' AND e.school_year = ?`, [student_id, selectedSchoolYear]
            );

            if (student.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Étudiant non trouvé ou non inscrit' });
            }

            // Récupérer tous les versements de la classe pour ce type de paiement
            const [allInstallments] = await connection.query(
                `SELECT li.* FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                WHERE c.id = ? AND li.payment_type = ? 
                ORDER BY li.installment_number`, [student[0].class_id, installment[0].payment_type]
            );

            // Trouver l'index du versement actuel
            const currentIndex = allInstallments.findIndex(i => i.id === parseInt(installment_id));
            if (currentIndex === -1) {
                await connection.rollback();
                return res.status(404).json({ message: 'Versement non trouvé dans la classe' });
            }

            // Calculer le montant dû pour ce versement (incluant les montants reportés)
            let amountDueForThisInstallment = installment[0].amount;
            let carriedOverAmount = 0;

            // Ajouter les montants reportés des versements précédents
            for (let i = 0; i < currentIndex; i++) {
                const prevInstallment = allInstallments[i];

                // Récupérer le total payé pour le versement précédent
                const [prevPayments] = await connection.query(
                    `SELECT SUM(ip.amount_paid) as total_paid
                    FROM installment_payments ip
                    WHERE ip.installment_id = ? AND ip.student_id = ? AND ip.school_year = ?`, [prevInstallment.id, student_id, selectedSchoolYear]
                );

                const totalPaidForPrev = prevPayments[0] ? prevPayments[0].total_paid : 0;
                const remainingForPrev = Math.max(0, prevInstallment.amount - totalPaidForPrev);

                // Si le versement précédent est en retard, reporter le montant
                if (new Date(prevInstallment.due_date) < new Date() && remainingForPrev > 0) {
                    carriedOverAmount += remainingForPrev;
                }
            }

            amountDueForThisInstallment += carriedOverAmount;

            // Vérifier le solde actuel du versement
            const [currentPayments] = await connection.query(
                `SELECT SUM(ip.amount_paid) as total_paid
                FROM installment_payments ip
                WHERE ip.installment_id = ? AND ip.student_id = ? AND ip.school_year = ?`, [installment_id, student_id, selectedSchoolYear]
            );

            const currentTotalPaid = currentPayments[0] ? currentPayments[0].total_paid : 0;
            const currentRemaining = Math.max(0, amountDueForThisInstallment - currentTotalPaid);

            if (currentRemaining <= 0) {
                await connection.rollback();
                return res.status(400).json({ message: 'Ce versement est déjà entièrement payé' });
            }

            // Créer le paiement principal
            const [paymentResult] = await connection.query(
                `INSERT INTO payments 
                (student_id, amount, payment_date, status, payment_method, school_year, class_id, created_by, description)
                VALUES (?, ?, NOW(), 'completed', ?, ?, ?, ?, ?)`, [student_id, amount_paid, payment_method, selectedSchoolYear, student[0].class_id, req.user.id, description]
            );

            // Créer l'enregistrement de paiement de versement
            await connection.query(
                `INSERT INTO installment_payments 
                (installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                VALUES (?, ?, ?, ?, 'completed', ?, ?, ?)`, [installment_id, student_id, amount_paid, payment_method, description, req.user.id, selectedSchoolYear]
            );

            // Gérer le report automatique du surplus
            let surplusAmount = 0;
            if (amount_paid > currentRemaining) {
                surplusAmount = amount_paid - currentRemaining;

                // Trouver le prochain versement
                if (currentIndex + 1 < allInstallments.length) {
                    const nextInstallment = allInstallments[currentIndex + 1];

                    // Créer un paiement pour le versement suivant avec le surplus
                    await connection.query(
                        `INSERT INTO installment_payments 
                        (installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                        VALUES (?, ?, ?, ?, 'completed', ?, ?, ?)`, [
                            nextInstallment.id,
                            student_id,
                            surplusAmount,
                            payment_method,
                            `Report automatique du surplus du versement ${installment[0].installment_number}`,
                            req.user.id,
                            selectedSchoolYear
                        ]
                    );
                }
            }

            // Mettre à jour les soldes
            await connection.query(
                'CALL UpdateInstallmentBalance(?, ?, ?, ?)', [installment_id, student_id, amount_paid, selectedSchoolYear]
            );

            // Si il y a un surplus, mettre à jour le solde du versement suivant
            if (surplusAmount > 0 && currentIndex + 1 < allInstallments.length) {
                const nextInstallment = allInstallments[currentIndex + 1];
                await connection.query(
                    'CALL UpdateInstallmentBalance(?, ?, ?, ?)', [nextInstallment.id, student_id, surplusAmount, selectedSchoolYear]
                );
            }

            // Marquer les versements en retard
            await connection.query(
                'CALL MarkOverdueInstallments(?)', [selectedSchoolYear]
            );

            await connection.commit();

            // Récupérer les informations mises à jour
            const [updatedBalance] = await connection.query(
                `SELECT sib.*, i.installment_number, i.due_date
                FROM student_installment_balances sib
                JOIN installments i ON sib.installment_id = i.id
                WHERE sib.installment_id = ? AND sib.student_id = ? AND sib.school_year = ?`, [installment_id, student_id, selectedSchoolYear]
            );

            res.status(201).json({
                message: 'Paiement de versement enregistré avec succès',
                payment_id: paymentResult.insertId,
                installment_number: installment[0].installment_number,
                amount_paid: amount_paid,
                amount_due_for_installment: amountDueForThisInstallment,
                carried_over_amount: carriedOverAmount,
                surplus_amount: surplusAmount,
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

    // Obtenir l'historique des paiements d'un versement
    getInstallmentPaymentHistory: async(req, res) => {
        const { installment_id, student_id } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            const [payments] = await pool.query(
                `SELECT 
                    ip.*,
                    ip.payment_date,
                    ip.payment_method,
                    ip.description,
                    i.installment_number,
                    CONCAT(u.first_name, ' ', u.last_name) as created_by_name
                FROM installment_payments ip
                JOIN installments i ON ip.installment_id = i.id
                LEFT JOIN users u ON ip.created_by = u.id
                WHERE ip.installment_id = ? AND ip.student_id = ? AND ip.school_year = ?
                ORDER BY ip.payment_date DESC`, [installment_id, student_id, selectedSchoolYear]
            );

            res.json({
                payments: payments,
                total_payments: payments.length,
                total_amount_paid: payments.reduce((sum, p) => sum + Number(p.amount_paid), 0)
            });

        } catch (error) {
            console.error('Erreur lors de la récupération de l\'historique des paiements:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir le résumé des versements d'un étudiant
    getStudentInstallmentSummary: async(req, res) => {
        const { student_id } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer le résumé des versements
            const [summary] = await pool.query(
                `SELECT 
                    li.*,
                    sib.total_amount,
                    sib.amount_paid,
                    sib.balance,
                    sib.is_overdue,
                    c.name as class_name,
                    li.payment_type
                FROM level_installments li
                JOIN student_installment_balances sib ON li.id = sib.level_installment_id
                JOIN classes c ON li.level_id = c.level_id
                WHERE sib.student_id = ? AND sib.school_year = ?
                ORDER BY li.installment_number`, [student_id, selectedSchoolYear]
            );

            if (summary.length === 0) {
                return res.json({
                    summary: [],
                    totals: {
                        total_amount: 0,
                        total_paid: 0,
                        total_balance: 0,
                        overdue_amount: 0
                    }
                });
            }

            const totals = {
                total_amount: summary.reduce((sum, s) => sum + Number(s.total_amount), 0),
                total_paid: summary.reduce((sum, s) => sum + Number(s.amount_paid), 0),
                total_balance: summary.reduce((sum, s) => sum + Number(s.balance), 0),
                overdue_amount: summary
                    .filter(s => s.is_overdue)
                    .reduce((sum, s) => sum + Number(s.balance), 0)
            };

            res.json({
                summary: summary,
                totals: totals,
                class_name: summary[0] ? summary[0].class_name : null,
                payment_type: summary[0] ? summary[0].payment_type : null
            });

        } catch (error) {
            console.error('Erreur lors de la récupération du résumé des versements:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Envoyer des rappels de paiement par email
    sendPaymentReminders: async(req, res) => {
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer les versements en retard
            const [overdueInstallments] = await pool.query(
                `SELECT 
                    sib.*,
                    i.installment_number,
                    i.due_date,
                    i.amount as installment_amount,
                    c.name as class_name,
                    s.first_name,
                    s.last_name,
                    s.parent_email,
                    s.parent_first_name,
                    s.parent_last_name
                FROM student_installment_balances sib
                JOIN level_installments li ON sib.level_installment_id = li.id
                JOIN classes c ON li.level_id = c.level_id
                JOIN students s ON sib.student_id = s.id
                WHERE sib.school_year = ? 
                AND sib.balance > 0 
                AND i.due_date < CURDATE()
                AND s.parent_email IS NOT NULL
                AND s.parent_email != ''`, [selectedSchoolYear]
            );

            let emailsSent = 0;
            let emailsFailed = 0;

            for (const installment of overdueInstallments) {
                try {
                    const mailOptions = {
                        from: `${process.env.SCHOOL_NAME || 'École'} <${process.env.MAIL_USER}>`,
                        to: installment.parent_email,
                        subject: `Rappel de paiement - Versement ${installment.installment_number}`,
                        html: `
                            <h2>Rappel de paiement</h2>
                            <p>Bonjour ${installment.parent_first_name || 'Parent'},</p>
                            <p>Nous vous rappelons que le versement ${installment.installment_number} 
                            pour votre enfant <strong>${installment.first_name} ${installment.last_name}</strong> 
                            (classe ${installment.class_name}) est en retard.</p>
                            <p><strong>Détails du versement :</strong></p>
                            <ul>
                                <li>Montant dû : ${installment.balance.toLocaleString('fr-FR')} F CFA</li>
                                <li>Date d'échéance : ${new Date(installment.due_date).toLocaleDateString('fr-FR')}</li>
                                <li>Jours de retard : ${Math.floor((new Date() - new Date(installment.due_date)) / (1000 * 60 * 60 * 24))}</li>
                            </ul>
                            <p>Merci de régulariser cette situation dans les plus brefs délais.</p>
                            <p>Cordialement,<br>L'équipe administrative</p>
                        `
                    };

                    await transporter.sendMail(mailOptions);
                    emailsSent++;
                } catch (emailError) {
                    console.error(`Erreur lors de l'envoi de l'email à ${installment.parent_email}:`, emailError);
                    emailsFailed++;
                }
            }

            res.json({
                message: 'Rappels de paiement envoyés',
                total_overdue: overdueInstallments.length,
                emails_sent: emailsSent,
                emails_failed: emailsFailed
            });

        } catch (error) {
            console.error('Erreur lors de l\'envoi des rappels:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Mettre à jour un versement
    updateInstallment: async(req, res) => {
        const { installment_id } = req.params;
        const { amount, due_date, percentage } = req.body;

        try {
            const [result] = await pool.query(
                `UPDATE installments 
                SET amount = ?, due_date = ?, percentage = ?, updated_at = NOW()
                WHERE id = ?`, [amount, due_date, percentage, installment_id]
            );

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Versement non trouvé' });
            }

            // Mettre à jour les soldes des étudiants
            await pool.query(
                `UPDATE student_installment_balances sib
                JOIN installments i ON sib.installment_id = i.id
                SET sib.total_amount = i.amount,
                    sib.balance = i.amount - sib.amount_paid
                WHERE i.id = ?`, [installment_id]
            );

            res.json({ message: 'Versement mis à jour avec succès' });

        } catch (error) {
            console.error('Erreur lors de la mise à jour du versement:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Supprimer un versement
    deleteInstallment: async(req, res) => {
        const { installment_id } = req.params;

        try {
            // Vérifier s'il y a des paiements pour ce versement
            const [payments] = await pool.query(
                'SELECT COUNT(*) as count FROM installment_payments WHERE installment_id = ?', [installment_id]
            );

            if (payments[0].count > 0) {
                return res.status(400).json({
                    message: 'Impossible de supprimer ce versement car il y a des paiements associés'
                });
            }

            const [result] = await pool.query(
                'DELETE FROM level_installments WHERE id = ?', [installment_id]
            );

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Versement non trouvé' });
            }

            res.json({ message: 'Versement supprimé avec succès' });

        } catch (error) {
            console.error('Erreur lors de la suppression du versement:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les modalités de paiement d'une classe avec les paiements des étudiants
    getClassPaymentModalities: async(req, res) => {
        const { class_id } = req.params;
        const { school_year } = req.query;
        const selectedSchoolYear = school_year || getCurrentSchoolYear();

        try {
            // Récupérer les informations de la classe
            const [classInfo] = await pool.query(`
                SELECT c.*, 
                       l.amount as assigned_amount, 
                       l.amount_non_assigned as non_assigned_amount
                FROM classes c
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE c.id = ?
            `, [class_id]);

            if (classInfo.length === 0) {
                return res.status(404).json({
                    message: 'Classe non trouvée'
                });
            }

            const classData = classInfo[0];

            // Récupérer les modalités de paiement de la classe
            const [installments] = await pool.query(`
                SELECT li.*, c.name as class_name
                FROM level_installments li
                JOIN classes c ON li.level_id = c.level_id
                WHERE c.id = ?
                ORDER BY li.payment_type, li.installment_number
            `, [class_id]);

            // Récupérer tous les étudiants de la classe
            const [students] = await pool.query(`
                SELECT s.*, sa.is_assigned,
                       CONCAT(s.first_name, ' ', s.last_name) as full_name
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                LEFT JOIN student_assignments sa ON s.id = sa.student_id AND sa.school_year = e.school_year
                WHERE e.class_id = ? AND e.status = 'active' AND e.school_year = ?
                ORDER BY s.last_name, s.first_name
            `, [class_id, selectedSchoolYear]);

            // Pour chaque étudiant, calculer les paiements par versement
            const studentsWithPayments = await Promise.all(students.map(async(student) => {
                const paymentType = student.is_assigned ? 'assigned' : 'non_assigned';
                const totalAmountDue = student.is_assigned ? classData.assigned_amount : classData.non_assigned_amount;

                // Récupérer les versements correspondants au type de paiement de l'étudiant
                const studentInstallments = installments.filter(i => i.payment_type === paymentType);

                // Calculer les paiements pour chaque versement
                const installmentsWithPayments = await Promise.all(studentInstallments.map(async(installment) => {
                    // Récupérer tous les paiements pour ce versement
                    const [payments] = await pool.query(`
                        SELECT ip.*, ip.payment_date, ip.payment_method
                        FROM installment_payments ip
                        WHERE ip.installment_id = ? AND ip.student_id = ? AND ip.school_year = ?
                        ORDER BY ip.payment_date
                    `, [installment.id, student.id, selectedSchoolYear]);

                    // Calculer le total payé pour ce versement
                    const totalPaid = payments.reduce((sum, payment) => sum + Number(payment.amount_paid), 0);

                    // Calculer le reste à payer
                    const remainingAmount = Math.max(0, installment.amount - totalPaid);

                    // Vérifier si le versement est en retard
                    const isOverdue = new Date(installment.due_date) < new Date() && remainingAmount > 0;

                    return {
                        ...installment,
                        payments: payments,
                        total_paid: totalPaid,
                        remaining_amount: remainingAmount,
                        is_overdue: isOverdue,
                        carried_over_amount: 0, // Sera calculé dans la boucle suivante
                        is_paid: totalPaid >= installment.amount,
                        amount_with_carried_over: installment.amount, // Sera mis à jour dans la boucle suivante
                        remaining_with_carried_over: remainingAmount // Sera mis à jour dans la boucle suivante
                    };
                }));

                // Calculer le total des montants reportés
                let totalCarriedOver = 0;
                for (let i = 0; i < installmentsWithPayments.length; i++) {
                    const installment = installmentsWithPayments[i];

                    // Calculer le montant dû pour ce versement (incluant les montants reportés)
                    const amountDueForThisInstallment = installment.amount + totalCarriedOver;

                    // Calculer le reste à payer pour ce versement
                    const remainingForThisInstallment = Math.max(0, amountDueForThisInstallment - installment.total_paid);

                    // Mettre à jour les propriétés du versement
                    installment.amount_with_carried_over = Math.round(amountDueForThisInstallment);
                    installment.remaining_with_carried_over = Math.round(remainingForThisInstallment);

                    // Calculer le montant qui sera reporté au versement suivant
                    if (installment.is_overdue && remainingForThisInstallment > 0) {
                        totalCarriedOver = Math.round(remainingForThisInstallment);
                    } else {
                        totalCarriedOver = 0;
                    }

                    // Mettre à jour le montant reporté affiché (pour le versement actuel)
                    installment.carried_over_amount = totalCarriedOver;
                }

                return {
                    ...student,
                    payment_type: paymentType,
                    installments: installmentsWithPayments,
                    total_amount_due: Math.round(totalAmountDue),
                    total_amount_paid: Math.round(installmentsWithPayments.reduce((sum, i) => sum + i.total_paid, 0)),
                    total_remaining: Math.round(installmentsWithPayments.reduce((sum, i) => sum + i.remaining_with_carried_over, 0))
                };
            }));

            res.json({
                class_id: class_id,
                class_name: classData.name,
                school_year: selectedSchoolYear,
                assigned_amount: classData.assigned_amount,
                non_assigned_amount: classData.non_assigned_amount,
                installments: installments,
                students: studentsWithPayments,
                summary: {
                    total_students: studentsWithPayments.length,
                    assigned_students: studentsWithPayments.filter(s => s.payment_type === 'assigned').length,
                    non_assigned_students: studentsWithPayments.filter(s => s.payment_type === 'non_assigned').length,
                    total_amount_due: Math.round(studentsWithPayments.reduce((sum, s) => sum + s.total_amount_due, 0)),
                    total_amount_paid: Math.round(studentsWithPayments.reduce((sum, s) => sum + s.total_amount_paid, 0)),
                    total_remaining: Math.round(studentsWithPayments.reduce((sum, s) => sum + s.total_remaining, 0))
                }
            });

        } catch (error) {
            console.error('Erreur lors de la récupération des modalités de paiement:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Recalculer les pourcentages des versements d'une classe
    recalculateInstallmentPercentages: async(req, res) => {
        const { class_id, payment_type } = req.params;

        if (!class_id || !payment_type) {
            return res.status(400).json({
                message: 'class_id et payment_type sont requis'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Récupérer les informations de la classe
            const [classInfo] = await connection.query(
                'SELECT c.id, c.name, l.amount, l.amount_non_assigned FROM classes c LEFT JOIN levels l ON c.level_id = l.id WHERE c.id = ?', [class_id]
            );

            if (classInfo.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Classe non trouvée' });
            }

            const classAmount = payment_type === 'assigned' ? classInfo[0].amount : classInfo[0].amount_non_assigned;

            if (!classAmount || classAmount <= 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Montant non défini pour le type de paiement ${payment_type}`
                });
            }

            // Récupérer les versements existants
            const [installments] = await connection.query(
                'SELECT li.* FROM level_installments li JOIN classes c ON li.level_id = c.level_id WHERE c.id = ? AND li.payment_type = ? ORDER BY li.installment_number', [class_id, payment_type]
            );

            if (installments.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Aucun versement trouvé pour cette classe et ce type' });
            }

            // Recalculer les pourcentages
            for (const installment of installments) {
                const newPercentage = ((installment.amount / classAmount) * 100).toFixed(2);

                await connection.query(
                    'UPDATE level_installments SET percentage = ? WHERE id = ?', [newPercentage, installment.id]
                );
            }

            await connection.commit();

            res.json({
                message: 'Pourcentages recalculés avec succès',
                class_name: classInfo[0].name,
                payment_type: payment_type,
                total_amount: classAmount,
                installments_updated: installments.length
            });

        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors du recalcul des pourcentages:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    }
};

module.exports = installmentController;