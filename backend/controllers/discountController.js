const pool = require('../config/database');
const { getCurrentSchoolYear } = require('../config/schoolYear');
const emailService = require('../services/emailService');

const discountController = {
    // Obtenir tous les types de réductions
    getAllDiscountTypes: async(req, res) => {
        try {
            const [discountTypes] = await pool.query(`
                SELECT * FROM discount_types 
                WHERE is_active = TRUE 
                ORDER BY name
            `);
            res.json(discountTypes);
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Créer un nouveau type de réduction
    createDiscountType: async(req, res) => {
        const { name, description, percentage, fixed_amount, is_percentage } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Le nom du type de réduction est requis.' });
        }

        try {
            const [result] = await pool.query(`
                INSERT INTO discount_types (name, description, percentage, fixed_amount, is_percentage)
                VALUES (?, ?, ?, ?, ?)
            `, [name, description, percentage || 0, fixed_amount || 0, is_percentage !== false]);

            res.status(201).json({
                message: 'Type de réduction créé avec succès',
                id: result.insertId
            });
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir tous les bons/prises en charge des étudiants
    getAllStudentDiscounts: async(req, res) => {
        console.log('Param school_year reçu:', req.query.school_year);
        try {
            let query = `
                SELECT sd.*, s.first_name, s.last_name, s.registration_number AS student_registration_number,
                       dt.name as discount_type_name, dt.percentage as type_percentage,
                       u.first_name as approver_first_name, u.last_name as approver_last_name
                FROM student_discounts sd
                JOIN students s ON sd.student_id = s.id
                JOIN discount_types dt ON sd.discount_type_id = dt.id
                LEFT JOIN users u ON sd.approved_by = u.id
            `;
            const whereClauses = [];
            const params = [];
            if (req.query.school_year) {
                whereClauses.push('sd.school_year = ?');
                params.push(req.query.school_year);
            }
            // Ajoute ici d'autres filtres si besoin

            if (whereClauses.length > 0) {
                query += ' WHERE ' + whereClauses.join(' AND ');
            }
            query += ' ORDER BY sd.created_at DESC';

            const [discounts] = await pool.query(query, params);
            res.json(discounts);
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les bons/prises en charge d'un étudiant spécifique
    getStudentDiscounts: async(req, res) => {
        try {
            const [discounts] = await pool.query(`
                SELECT sd.*, s.first_name, s.last_name, s.registration_number AS student_registration_number,
                       dt.name as discount_type_name, dt.percentage as type_percentage,
                       u.first_name as approver_first_name, u.last_name as approver_last_name
                FROM student_discounts sd
                JOIN students s ON sd.student_id = s.id
                JOIN discount_types dt ON sd.discount_type_id = dt.id
                LEFT JOIN users u ON sd.approved_by = u.id
                WHERE sd.student_id = ?
                AND sd.is_active = TRUE
                ORDER BY sd.created_at DESC
            `, [req.params.studentId]);
            res.json(discounts);
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les informations d'un étudiant avec sa classe et scolarité selon le statut d'affectation
    getStudentInfo: async(req, res) => {
        try {
            const [studentInfo] = await pool.query(`
                SELECT s.*, c.name as class_name, l.amount, l.amount_non_assigned, e.status as enrollment_status
                FROM students s
                LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                LEFT JOIN classes c ON e.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE s.id = ?
            `, [req.params.studentId]);

            if (studentInfo.length === 0) {
                return res.status(404).json({ message: 'Étudiant non trouvé' });
            }

            const studentData = studentInfo[0];
            const isAssigned = studentData.is_assigned === 1;

            // Déterminer le montant de scolarité selon le statut d'affectation
            let tuitionFee = 0;
            if (isAssigned) {
                tuitionFee = studentData.amount || 0; // Montant pour les affectés
            } else {
                tuitionFee = studentData.amount_non_assigned || 0; // Montant pour les non affectés
            }

            // Ajouter les informations calculées à la réponse
            const response = {
                ...studentData,
                tuition_fee: tuitionFee,
                is_assigned: isAssigned,
                tuition_fee_assigned: studentData.amount || 0,
                tuition_fee_non_assigned: studentData.amount_non_assigned || 0
            };

            res.json(response);
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Créer un nouveau bon/prise en charge pour un étudiant
    createStudentDiscount: async(req, res) => {
        console.log('[DEBUG] createStudentDiscount - Body reçu:', req.body);

        const {
            student_id,
            discount_type_id,
            amount,
            percentage,
            reason,
            start_date,
            end_date,
            school_year // <-- ajouter ce champ
        } = req.body;

        // Toujours renseigner l'année scolaire
        const schoolYearValue = school_year || getCurrentSchoolYear();

        console.log('[DEBUG] createStudentDiscount - Valeurs extraites:', {
            student_id,
            discount_type_id,
            amount,
            percentage,
            reason,
            start_date,
            end_date,
            school_year,
            schoolYearValue
        });

        if (!student_id || !discount_type_id || !amount) {
            console.log('[DEBUG] createStudentDiscount - Validation échouée:', {
                hasStudentId: !!student_id,
                hasDiscountTypeId: !!discount_type_id,
                hasAmount: !!amount
            });
            return res.status(400).json({
                message: 'L\'ID étudiant, le type de réduction et le montant sont requis.',
                debug: {
                    hasStudentId: !!student_id,
                    hasDiscountTypeId: !!discount_type_id,
                    hasAmount: !!amount,
                    receivedData: req.body
                }
            });
        }

        let connection;
        try {
            connection = await pool.getConnection();
            await connection.beginTransaction();

            // Vérifier que l'étudiant existe
            const [student] = await connection.query(
                'SELECT id FROM students WHERE id = ?', [student_id]
            );
            if (student.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Étudiant non trouvé.' });
            }

            // Vérifier que le type de réduction existe
            const [discountType] = await connection.query(
                'SELECT id FROM discount_types WHERE id = ? AND is_active = TRUE', [discount_type_id]
            );
            if (discountType.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Type de réduction non trouvé.' });
            }

            // Récupérer les informations de l'étudiant et de sa classe avec les montants selon le statut d'affectation
            const [studentInfo] = await connection.query(`
                SELECT s.*, c.name as class_name, l.amount, l.amount_non_assigned, e.status as enrollment_status
                FROM students s
                LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                LEFT JOIN classes c ON e.class_id = c.id
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE s.id = ?
            `, [student_id]);

            const [discountTypeInfo] = await connection.query(`
                SELECT * FROM discount_types WHERE id = ?
            `, [discount_type_id]);

            // Calculer le montant de scolarité selon le statut d'affectation
            const studentData = studentInfo[0];

            // Récupérer le statut d'affectation depuis student_assignments
            const [assignmentRows] = await connection.query(
                'SELECT is_assigned FROM student_assignments WHERE student_id = ? AND school_year = ?', [student_id, schoolYearValue]
            );
            const isAssigned = assignmentRows.length > 0 ? assignmentRows[0].is_assigned === 1 : false;

            let tuitionFee = 0;

            if (isAssigned) {
                tuitionFee = studentData.amount || 0; // Montant pour les affectés
            } else {
                tuitionFee = studentData.amount_non_assigned || 0; // Montant pour les non affectés
            }

            // Calculer le montant total déjà payé par l'étudiant
            const [payments] = await connection.query(`
                SELECT COALESCE(SUM(amount), 0) as total_paid
                FROM payments 
                WHERE student_id = ? AND school_year = ? AND (status = 'completed' OR status = 'paid')
            `, [student_id, schoolYearValue]);

            const totalPaid = payments[0].total_paid || 0;

            // Calculer le montant total des réductions déjà appliquées
            const [existingDiscounts] = await connection.query(`
                SELECT COALESCE(SUM(amount), 0) as total_discounts
                FROM student_discounts 
                WHERE student_id = ? AND school_year = ? AND is_active = TRUE AND approved_by IS NOT NULL
            `, [student_id, schoolYearValue]);

            const totalExistingDiscounts = existingDiscounts[0].total_discounts || 0;

            // Calculer le montant que l'étudiant doit réellement
            const montantDu = Math.max(0, tuitionFee - totalPaid - totalExistingDiscounts);

            // Vérifier que le montant de la réduction ne dépasse pas ce que l'étudiant doit
            const discountAmount = parseFloat(amount);
            if (discountAmount > montantDu) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Le montant de la réduction (${discountAmount.toLocaleString('fr-FR')} FCFA) ne peut pas dépasser le montant dû (${montantDu.toLocaleString('fr-FR')} FCFA). L'étudiant ne doit que ${montantDu.toLocaleString('fr-FR')} FCFA.`,
                    montantDu: montantDu,
                    discountAmount: discountAmount
                });
            }

            // Créer le bon/prise en charge
            const [result] = await connection.query(`
                INSERT INTO student_discounts 
                (student_id, discount_type_id, amount, percentage, reason, start_date, end_date, school_year)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `, [student_id, discount_type_id, amount, percentage || 0, reason, start_date, end_date, schoolYearValue]);

            await connection.commit();

            const discountTypeData = discountTypeInfo[0] || {};
            const discountPercentage = percentage || 0; // Pourcentage saisi dans le formulaire
            const finalAmount = Math.max(0, montantDu - discountAmount);

            res.status(201).json({
                message: 'Bon/prise en charge créé avec succès',
                id: result.insertId,
                receipt: {
                    student: studentInfo[0],
                    discountType: discountTypeData,
                    discount: {
                        amount: discountAmount,
                        percentage: discountPercentage,
                        reason: reason,
                        startDate: start_date,
                        endDate: end_date
                    },
                    financial: {
                        tuitionFee: tuitionFee,
                        totalPaid: totalPaid,
                        totalExistingDiscounts: totalExistingDiscounts,
                        montantDu: montantDu,
                        discountAmount: discountAmount,
                        finalAmount: finalAmount
                    }
                }
            });
        } catch (error) {
            if (connection) await connection.rollback();
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        } finally {
            if (connection) connection.release();
        }
    },

    // Approuver un bon/prise en charge
    approveStudentDiscount: async(req, res) => {
        const { approved_by } = req.body;
        const discountId = req.params.id;

        if (!approved_by) {
            return res.status(400).json({ message: 'L\'ID de l\'approbateur est requis.' });
        }

        try {
            // Récupérer les informations de la réduction avant mise à jour
            const [discountRows] = await pool.query(`
                SELECT sd.*, s.first_name, s.last_name, s.parent_email, s.parent_first_name, s.parent_last_name, s.parent_phone,
                       dt.name as discount_type_name
                FROM student_discounts sd
                JOIN students s ON sd.student_id = s.id
                JOIN discount_types dt ON sd.discount_type_id = dt.id
                WHERE sd.id = ?
            `, [discountId]);

            if (discountRows.length === 0) {
                return res.status(404).json({ message: 'Réduction non trouvée' });
            }

            const discount = discountRows[0];

            // Mettre à jour le statut de la réduction
            await pool.query(`
                UPDATE student_discounts 
                SET approved_by = ?, approved_at = NOW(), is_active = TRUE
                WHERE id = ?
            `, [approved_by, discountId]);

            // Récupérer la classe active de l'étudiant
            const [enrollmentRows] = await pool.query(
                'SELECT class_id FROM enrollments WHERE student_id = ? AND status = "active" AND school_year = ?', [discount.student_id, discount.school_year]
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
                 ORDER BY li.installment_number`, [discount.student_id, discount.school_year]
            );

            // Si aucun solde trouvé, créer les soldes automatiquement
            if (installmentBalances.length === 0 && installments.length > 0) {
                try {
                    await pool.query(
                        'CALL CreateStudentInstallmentBalances(?, ?, ?)', [discount.student_id, classId, discount.school_year]
                    );
                    console.log('[DEBUG DISCOUNT] Soldes créés automatiquement pour l\'étudiant:', discount.student_id);

                    // Récupérer à nouveau les soldes après création
                    [installmentBalances] = await pool.query(
                        `SELECT sib.*, li.installment_number, li.due_date, li.percentage
                         FROM student_installment_balances sib
                         JOIN level_installments li ON sib.level_installment_id = li.id
                         WHERE sib.student_id = ? AND sib.school_year = ? AND sib.balance > 0
                         ORDER BY li.installment_number`, [discount.student_id, discount.school_year]
                    );

                    console.log('[DEBUG DISCOUNT] Nombre de soldes trouvés après création:', installmentBalances.length);
                } catch (error) {
                    console.error('[ERROR DISCOUNT] Erreur lors de la création automatique des soldes:', error);
                    // Continuer sans les soldes si la création échoue
                }
            }

            // Vérifier si le paiement correspond à un versement spécifique
            let matchedInstallments = [];
            let remainingAmount = Number(discount.amount);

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

            // Créer les paiements de versements et mettre à jour les soldes
            if (matchedInstallments.length > 0) {
                console.log('[DEBUG DISCOUNT] Création de', matchedInstallments.length, 'paiements de versements');

                for (const matchedInstallment of matchedInstallments) {
                    console.log('[DEBUG DISCOUNT] Traitement du versement:', matchedInstallment.level_installment_id, 'Montant:', matchedInstallment.amount_paid);

                    // Créer le paiement de versement
                    await pool.query(`
                        INSERT INTO installment_payments 
                        (level_installment_id, student_id, amount_paid, payment_method, status, description, created_by, school_year)
                        VALUES (?, ?, ?, 'bon_reduction', 'completed', ?, ?, ?)
                    `, [matchedInstallment.level_installment_id, discount.student_id, matchedInstallment.amount_paid, `Paiement automatique via bon/prise en charge approuvé (ID: ${discountId})`, req.user.id, discount.school_year]);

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
                    `, [matchedInstallment.amount_paid, discount.student_id, matchedInstallment.level_installment_id, discount.school_year]);

                    // Étape 2: Mettre à jour balance en utilisant la nouvelle valeur de amount_paid
                    await pool.query(`
                        UPDATE student_installment_balances 
                        SET balance = total_amount - amount_paid
                        WHERE student_id = ? 
                        AND level_installment_id = ? 
                        AND school_year = ?
                    `, [discount.student_id, matchedInstallment.level_installment_id, discount.school_year]);

                    console.log('[DEBUG DISCOUNT] Versement', matchedInstallment.level_installment_id, 'traité avec succès');
                }

                console.log('[DEBUG DISCOUNT] Tous les paiements de versements créés avec succès');
                console.log('[DEBUG DISCOUNT] Soldes des versements mis à jour dans student_installment_balances');
            } else {
                console.log('[DEBUG DISCOUNT] Aucun versement correspondant trouvé pour ce bon');
                console.log('[DEBUG DISCOUNT] Montant du bon:', discount.amount, 'FCFA');
                console.log('[DEBUG DISCOUNT] Nombre de soldes disponibles:', installmentBalances.length);
            }

            // Envoi d'email et WhatsApp au parent après approbation de la réduction
            try {
                if (discount.parent_email) {
                    const emailResult = await emailService.sendDiscountNotification({
                        to: discount.parent_email,
                        parent_first_name: discount.parent_first_name,
                        parent_last_name: discount.parent_last_name,
                        student_first_name: discount.first_name,
                        student_last_name: discount.last_name,
                        discount_type: discount.discount_type_name,
                        amount: discount.amount,
                        reason: discount.reason,
                        date: new Date()
                    });
                    if (emailResult.success) {
                        console.log('[EMAIL DISCOUNT] Notification réduction approuvée envoyée au parent:', discount.parent_email);
                    } else {
                        console.error('[EMAIL DISCOUNT] Erreur lors de l\'envoi de l\'email au parent:', emailResult.error);
                    }
                }

            } catch (err) {
                console.error('[EMAIL DISCOUNT] Exception lors de l\'envoi de l\'email ou WhatsApp au parent:', err);
            }

            res.json({ message: 'Bon/prise en charge approuvé avec succès' });
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Désactiver un bon/prise en charge
    deactivateStudentDiscount: async(req, res) => {
        try {
            await pool.query(`
                UPDATE student_discounts 
                SET is_active = FALSE 
                WHERE id = ?
            `, [req.params.id]);

            res.json({ message: 'Bon/prise en charge désactivé avec succès' });
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Calculer le montant total des réductions actives pour un étudiant
    calculateStudentDiscounts: async(req, res) => {
        try {
            const studentId = req.params.studentId;
            const currentDate = new Date().toISOString().split('T')[0];

            const [discounts] = await pool.query(`
                SELECT sd.*, dt.name as discount_type_name, dt.is_percentage
                FROM student_discounts sd
                JOIN discount_types dt ON sd.discount_type_id = dt.id
                WHERE sd.student_id = ? 
                AND sd.is_active = TRUE 
                AND sd.approved_by IS NOT NULL
                AND (sd.start_date IS NULL OR sd.start_date <= ?)
                AND (sd.end_date IS NULL OR sd.end_date >= ?)
            `, [studentId, currentDate, currentDate]);

            let totalDiscountAmount = 0;
            let totalDiscountPercentage = 0;

            discounts.forEach(discount => {
                if (discount.is_percentage) {
                    totalDiscountPercentage += discount.percentage;
                } else {
                    totalDiscountAmount += discount.amount;
                }
            });

            // Limiter le pourcentage total à 100%
            if (totalDiscountPercentage > 100) {
                totalDiscountPercentage = 100;
            }

            res.json({
                discounts,
                totalDiscountAmount,
                totalDiscountPercentage,
                summary: {
                    activeDiscounts: discounts.length,
                    totalFixedDiscount: totalDiscountAmount,
                    totalPercentageDiscount: totalDiscountPercentage
                }
            });
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Appliquer les réductions à un paiement
    applyDiscountsToPayment: async(req, res) => {
        const { payment_id, student_id } = req.body;

        if (!payment_id || !student_id) {
            return res.status(400).json({
                message: 'L\'ID du paiement et l\'ID de l\'étudiant sont requis.'
            });
        }

        let connection;
        try {
            connection = await pool.getConnection();
            await connection.beginTransaction();

            // Récupérer le paiement
            const [payment] = await connection.query(
                'SELECT * FROM payments WHERE id = ?', [payment_id]
            );
            if (payment.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Paiement non trouvé.' });
            }

            // Récupérer les réductions actives de l'étudiant
            const currentDate = new Date().toISOString().split('T')[0];
            const [discounts] = await connection.query(`
                SELECT sd.*, dt.name as discount_type_name, dt.is_percentage
                FROM student_discounts sd
                JOIN discount_types dt ON sd.discount_type_id = dt.id
                WHERE sd.student_id = ? 
                AND sd.is_active = TRUE 
                AND sd.approved_by IS NOT NULL
                AND (sd.start_date IS NULL OR sd.start_date <= ?)
                AND (sd.end_date IS NULL OR sd.end_date >= ?)
            `, [student_id, currentDate, currentDate]);

            let totalDiscountAmount = 0;
            let totalDiscountPercentage = 0;

            // Calculer les réductions
            discounts.forEach(discount => {
                // Prioriser le montant fixe s'il est défini et supérieur à 0
                if (discount.amount > 0) {
                    totalDiscountAmount += Number(discount.amount);
                } else if (discount.is_percentage && discount.percentage > 0) {
                    // Sinon, utiliser le pourcentage
                    totalDiscountPercentage += discount.percentage;
                }
            });

            // Limiter le pourcentage total à 100%
            if (totalDiscountPercentage > 100) {
                totalDiscountPercentage = 100;
            }

            const originalAmount = payment[0].original_amount || payment[0].amount;
            const percentageDiscountAmount = (originalAmount * totalDiscountPercentage) / 100;
            const finalDiscountAmount = percentageDiscountAmount + totalDiscountAmount;
            const finalAmount = Math.max(0, originalAmount - finalDiscountAmount);

            // Mettre à jour le paiement
            await connection.query(`
                UPDATE payments 
                SET original_amount = ?, amount = ?, discount_amount = ?
                WHERE id = ?
            `, [originalAmount, finalAmount, finalDiscountAmount, payment_id]);

            // Enregistrer l'historique des réductions appliquées
            // Vérifier si des réductions ont déjà été appliquées pour cet étudiant cette année
            const [existingDiscounts] = await connection.query(`
                SELECT SUM(pd.discount_amount) as total_applied
                FROM payment_discounts pd
                JOIN payments p ON pd.payment_id = p.id
                WHERE p.student_id = ? AND p.school_year = ?
            `, [student_id, payment[0].school_year]);

            const totalAlreadyApplied = existingDiscounts[0] && existingDiscounts[0].total_applied ? existingDiscounts[0].total_applied : 0;
            const remainingDiscounts = Math.max(0, finalDiscountAmount - totalAlreadyApplied);

            for (const discount of discounts) {
                let discountAmount = 0;
                if (discount.is_percentage) {
                    // Appliquer la réduction proportionnellement au montant payé
                    discountAmount = (originalAmount * discount.percentage) / 100;
                } else {
                    // Pour les réductions fixes, appliquer proportionnellement mais ne pas dépasser le montant restant
                    const discountProportion = Math.min(1, remainingDiscounts / finalDiscountAmount);
                    discountAmount = (discount.amount * discountProportion);
                }

                // Ne pas appliquer de réduction si elle a déjà été entièrement utilisée
                if (discountAmount > 0) {
                    await connection.query(`
                        INSERT INTO payment_discounts (payment_id, student_discount_id, discount_amount)
                        VALUES (?, ?, ?)
                    `, [payment_id, discount.id, discountAmount]);
                }
            }

            await connection.commit();

            res.json({
                message: 'Réductions appliquées avec succès',
                originalAmount,
                finalAmount,
                totalDiscountAmount: finalDiscountAmount,
                appliedDiscounts: discounts.length
            });
        } catch (error) {
            if (connection) await connection.rollback();
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        } finally {
            if (connection) connection.release();
        }
    },

    // Obtenir l'historique des réductions appliquées à un paiement
    getPaymentDiscountHistory: async(req, res) => {
        try {
            const [discounts] = await pool.query(`
                SELECT pd.*, sd.reason, dt.name as discount_type_name
                FROM payment_discounts pd
                JOIN student_discounts sd ON pd.student_discount_id = sd.id
                JOIN discount_types dt ON sd.discount_type_id = dt.id
                WHERE pd.payment_id = ?
                ORDER BY pd.applied_at DESC
            `, [req.params.paymentId]);
            res.json(discounts);
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les statistiques des réductions
    getDiscountStats: async(req, res) => {
        try {
            const [stats] = await pool.query(`
                SELECT 
                    dt.name as discount_type,
                    COUNT(sd.id) as total_discounts,
                    SUM(sd.amount) as total_amount,
                    AVG(sd.amount) as average_amount,
                    COUNT(CASE WHEN sd.is_active = TRUE THEN 1 END) as active_discounts
                FROM discount_types dt
                LEFT JOIN student_discounts sd ON dt.id = sd.discount_type_id
                GROUP BY dt.id, dt.name
                ORDER BY total_discounts DESC
            `);
            res.json(stats);
        } catch (error) {
            console.error('[ERROR DISCOUNT] Exception attrapée:', error);
            res.status(500).json({ message: error.message });
        }
    }
};

module.exports = discountController;