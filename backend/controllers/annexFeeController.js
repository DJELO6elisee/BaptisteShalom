const db = require('../config/database');

// Récupérer tous les types de frais annexes
const getAnnexFeeTypes = async(req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM annex_fee_types WHERE is_active = 1 ORDER BY name ASC'
        );
        res.json(rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des types de frais annexes:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Récupérer les montants des frais par niveau
const getFeeTypeLevelAmounts = async(req, res) => {
    try {
        const { feeTypeId } = req.params;

        const [rows] = await db.execute(`
            SELECT 
                afla.*,
                l.name as level_name
            FROM annex_fee_level_amounts afla
            JOIN levels l ON afla.level_id = l.id
            WHERE afla.fee_type_id = ?
            ORDER BY l.name ASC
        `, [feeTypeId]);

        res.json(rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des montants par niveau:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Créer ou mettre à jour les montants des frais par niveau
const updateFeeTypeLevelAmounts = async(req, res) => {
    try {
        const { feeTypeId } = req.params;
        const { levelAmounts } = req.body; // Array of {level_id, amount}

        // Vérifier que le type de frais existe
        const [feeType] = await db.execute(
            'SELECT id FROM annex_fee_types WHERE id = ?', [feeTypeId]
        );

        if (feeType.length === 0) {
            return res.status(404).json({ message: 'Type de frais non trouvé' });
        }

        // Supprimer les anciens montants
        await db.execute(
            'DELETE FROM annex_fee_level_amounts WHERE fee_type_id = ?', [feeTypeId]
        );

        // Insérer les nouveaux montants
        for (const levelAmount of levelAmounts) {
            if (levelAmount.level_id && levelAmount.amount !== undefined) {
                await db.execute(
                    'INSERT INTO annex_fee_level_amounts (fee_type_id, level_id, amount) VALUES (?, ?, ?)', [feeTypeId, levelAmount.level_id, levelAmount.amount]
                );
            }
        }

        res.json({ message: 'Montants par niveau mis à jour avec succès' });
    } catch (error) {
        console.error('Erreur lors de la mise à jour des montants par niveau:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Créer un nouveau type de frais annexe
const createAnnexFeeType = async(req, res) => {
    try {
        const { name, description, amount, is_installment, installment_period, total_installments, is_level_based } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Le nom est requis' });
        }

        // Validation : si ce n'est pas basé sur le niveau, un montant fixe est requis
        if (!is_level_based && (!amount || amount <= 0)) {
            return res.status(400).json({
                message: 'Un montant fixe est requis pour les frais non basés sur le niveau'
            });
        }

        const [result] = await db.execute(
            'INSERT INTO annex_fee_types (name, description, amount, is_installment, installment_period, total_installments, is_level_based) VALUES (?, ?, ?, ?, ?, ?, ?)', [name, description, amount || 0, is_installment || false, installment_period || 'monthly', total_installments || 1, is_level_based || false]
        );

        res.status(201).json({
            message: 'Type de frais annexe créé avec succès',
            id: result.insertId
        });
    } catch (error) {
        console.error('Erreur lors de la création du type de frais annexe:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Mettre à jour un type de frais annexe
const updateAnnexFeeType = async(req, res) => {
    try {
        const { id } = req.params;
        const { name, description, amount, is_installment, installment_period, total_installments, is_level_based, is_active } = req.body;

        // Validation : si ce n'est pas basé sur le niveau, un montant fixe est requis
        if (!is_level_based && (!amount || amount <= 0)) {
            return res.status(400).json({
                message: 'Un montant fixe est requis pour les frais non basés sur le niveau'
            });
        }

        const [result] = await db.execute(
            'UPDATE annex_fee_types SET name = ?, description = ?, amount = ?, is_installment = ?, installment_period = ?, total_installments = ?, is_level_based = ?, is_active = ? WHERE id = ?', [name, description, amount || 0, is_installment, installment_period, total_installments, is_level_based, is_active, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Type de frais annexe non trouvé' });
        }

        res.json({ message: 'Type de frais annexe mis à jour avec succès' });
    } catch (error) {
        console.error('Erreur lors de la mise à jour du type de frais annexe:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Supprimer un type de frais annexe
const deleteAnnexFeeType = async(req, res) => {
    try {
        const { id } = req.params;

        // Vérifier s'il y a des paiements associés
        const [payments] = await db.execute(
            'SELECT COUNT(*) as count FROM annex_fee_payments WHERE fee_type_id = ?', [id]
        );

        if (payments[0].count > 0) {
            return res.status(400).json({
                message: 'Impossible de supprimer ce type de frais car il y a des paiements associés'
            });
        }

        const [result] = await db.execute(
            'DELETE FROM annex_fee_types WHERE id = ?', [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Type de frais annexe non trouvé' });
        }

        res.json({ message: 'Type de frais annexe supprimé avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression du type de frais annexe:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Récupérer tous les paiements de frais annexes
const getAnnexFeePayments = async(req, res) => {
    try {
        const {
            page = 1,
                limit = 10,
                student_id,
                fee_type_id,
                status,
                school_year,
                start_date,
                end_date
        } = req.query;

        let query = `
      SELECT 
        afp.*,
        s.first_name,
        s.last_name,
        s.registration_number,
        c.name as class_name,
        aft.name as fee_type_name,
        u.first_name as created_by_first_name,
        u.last_name as created_by_last_name
      FROM annex_fee_payments afp
      LEFT JOIN students s ON afp.student_id = s.id
      LEFT JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
      LEFT JOIN classes c ON e.class_id = c.id
      LEFT JOIN annex_fee_types aft ON afp.fee_type_id = aft.id
      LEFT JOIN users u ON afp.created_by = u.id
      WHERE 1=1
    `;

        const queryParams = [];

        if (student_id) {
            query += ' AND afp.student_id = ?';
            queryParams.push(student_id);
        }

        if (fee_type_id) {
            query += ' AND afp.fee_type_id = ?';
            queryParams.push(fee_type_id);
        }

        if (status) {
            query += ' AND afp.status = ?';
            queryParams.push(status);
        }

        if (school_year) {
            query += ' AND afp.school_year = ?';
            queryParams.push(school_year);
        }

        if (start_date) {
            query += ' AND afp.payment_date >= ?';
            queryParams.push(start_date);
        }

        if (end_date) {
            query += ' AND afp.payment_date <= ?';
            queryParams.push(end_date);
        }

        query += ' ORDER BY afp.payment_date DESC, afp.created_at DESC';

        // Pagination
        const offset = (page - 1) * limit;
        query += ' LIMIT ? OFFSET ?';
        queryParams.push(parseInt(limit), offset);

        const [rows] = await db.execute(query, queryParams);

        // Compter le total pour la pagination
        let countQuery = `
      SELECT COUNT(*) as total
      FROM annex_fee_payments afp
      WHERE 1=1
    `;
        const countParams = [];

        if (student_id) {
            countQuery += ' AND afp.student_id = ?';
            countParams.push(student_id);
        }

        if (fee_type_id) {
            countQuery += ' AND afp.fee_type_id = ?';
            countParams.push(fee_type_id);
        }

        if (status) {
            countQuery += ' AND afp.status = ?';
            countParams.push(status);
        }

        if (school_year) {
            countQuery += ' AND afp.school_year = ?';
            countParams.push(school_year);
        }

        if (start_date) {
            countQuery += ' AND afp.payment_date >= ?';
            countParams.push(start_date);
        }

        if (end_date) {
            countQuery += ' AND afp.payment_date <= ?';
            countParams.push(end_date);
        }

        const [countResult] = await db.execute(countQuery, countParams);
        const total = countResult[0].total;

        res.json({
            payments: rows,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Erreur lors de la récupération des paiements:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Créer un nouveau paiement de frais annexe
const createAnnexFeePayment = async(req, res) => {
    try {
        const {
            student_id,
            fee_type_id,
            amount,
            payment_date,
            payment_method,
            reference_number,
            description,
            school_year,
            trimester,
            installment_number,
            installment_period,
            due_date
        } = req.body;

        if (!student_id || !fee_type_id || !amount || !payment_date || !school_year) {
            return res.status(400).json({
                message: 'Les champs student_id, fee_type_id, amount, payment_date et school_year sont requis'
            });
        }

        // Vérifier que l'étudiant existe
        const [student] = await db.execute(
            'SELECT id FROM students WHERE id = ?', [student_id]
        );

        if (student.length === 0) {
            return res.status(404).json({ message: 'Étudiant non trouvé' });
        }

        // Vérifier que le type de frais existe et récupérer ses informations
        const [feeType] = await db.execute(
            'SELECT * FROM annex_fee_types WHERE id = ? AND is_active = 1', [fee_type_id]
        );

        if (feeType.length === 0) {
            return res.status(404).json({ message: 'Type de frais annexe non trouvé' });
        }

        const feeTypeData = feeType[0];

        // Si le montant n'est pas fourni, récupérer le montant approprié
        let finalAmount = amount;
        if (!amount) {
            if (feeTypeData.is_level_based) {
                // Récupérer le niveau de l'étudiant
                const [studentInfo] = await db.execute(`
                SELECT e.class_id, c.level_id 
                FROM students s 
                JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                JOIN classes c ON e.class_id = c.id 
                WHERE s.id = ?
            `, [student_id]);

                if (studentInfo.length > 0) {
                    const levelId = studentInfo[0].level_id;

                    // Récupérer le montant pour ce niveau
                    const [levelAmount] = await db.execute(
                        'SELECT amount FROM annex_fee_level_amounts WHERE fee_type_id = ? AND level_id = ?', [fee_type_id, levelId]
                    );

                    if (levelAmount.length > 0) {
                        finalAmount = levelAmount[0].amount;
                    } else {
                        return res.status(400).json({
                            message: 'Aucun montant défini pour ce niveau. Veuillez configurer les montants par niveau.'
                        });
                    }
                } else {
                    return res.status(400).json({
                        message: 'Impossible de déterminer le niveau de l\'étudiant.'
                    });
                }
            } else {
                // Utiliser le montant fixe du type de frais
                if (feeTypeData.amount && feeTypeData.amount > 0) {
                    finalAmount = feeTypeData.amount;
                } else {
                    return res.status(400).json({
                        message: 'Aucun montant défini pour ce type de frais.'
                    });
                }
            }
        }

        // Validation du montant pour les paiements uniques
        if (!feeTypeData.is_installment) {
            if (finalAmount !== amount) {
                return res.status(400).json({
                    message: `Le montant payé (${amount} FCFA) doit être exactement égal au montant du frais (${finalAmount} FCFA) pour les paiements uniques`
                });
            }
        }

        // Si c'est un paiement par tranches, vérifier les données
        if (feeTypeData.is_installment) {
            if (!installment_number || !installment_period) {
                return res.status(400).json({
                    message: 'Pour les frais par tranches, les champs installment_number et installment_period sont requis'
                });
            }

            // Vérifier si cette tranche n'a pas déjà été payée
            const [existingPayment] = await db.execute(
                `SELECT id FROM annex_fee_payments 
                 WHERE student_id = ? AND fee_type_id = ? AND installment_number = ? AND school_year = ?`, [student_id, fee_type_id, installment_number, school_year]
            );

            if (existingPayment.length > 0) {
                return res.status(400).json({
                    message: `La tranche ${installment_number} pour ce type de frais a déjà été payée pour cet étudiant`
                });
            }
        }

        // Déterminer le statut par défaut
        // Pour les paiements uniques, le statut est automatiquement "paid" car le montant est exact
        const defaultStatus = feeTypeData.is_installment ? 'pending' : 'paid';

        const [result] = await db.execute(
            `INSERT INTO annex_fee_payments 
       (student_id, fee_type_id, amount, payment_date, payment_method, reference_number, description, school_year, trimester, installment_number, installment_period, due_date, status, created_by) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
                student_id,
                fee_type_id,
                finalAmount,
                payment_date,
                payment_method || 'cash',
                reference_number,
                description,
                school_year,
                trimester,
                installment_number || 1,
                installment_period,
                due_date,
                defaultStatus,
                req.user ? req.user.id : null
            ]
        );

        res.status(201).json({
            message: 'Paiement créé avec succès',
            id: result.insertId
        });
    } catch (error) {
        console.error('Erreur lors de la création du paiement:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Mettre à jour un paiement de frais annexe
const updateAnnexFeePayment = async(req, res) => {
    try {
        const { id } = req.params;
        const {
            amount,
            payment_date,
            payment_method,
            reference_number,
            description,
            status
        } = req.body;

        // Récupérer les informations du paiement et du type de frais pour validation
        const [paymentInfo] = await db.execute(`
            SELECT afp.*, aft.is_installment, aft.is_level_based, aft.amount as fee_amount
            FROM annex_fee_payments afp
            JOIN annex_fee_types aft ON afp.fee_type_id = aft.id
            WHERE afp.id = ?
        `, [id]);

        if (paymentInfo.length === 0) {
            return res.status(404).json({ message: 'Paiement non trouvé' });
        }

        const payment = paymentInfo[0];

        // Validation du montant pour les paiements uniques
        if (!payment.is_installment) {
            let expectedAmount = payment.fee_amount;

            // Si c'est basé sur le niveau, récupérer le montant du niveau
            if (payment.is_level_based) {
                const [studentInfo] = await db.execute(`
                    SELECT e.class_id, c.level_id 
                    FROM students s 
                    JOIN enrollments e ON s.id = e.student_id AND e.status = 'active'
                    JOIN classes c ON e.class_id = c.id
                    WHERE s.id = ?
                `, [payment.student_id]);

                if (studentInfo.length > 0) {
                    const [levelAmount] = await db.execute(
                        'SELECT amount FROM annex_fee_level_amounts WHERE fee_type_id = ? AND level_id = ?', [payment.fee_type_id, studentInfo[0].level_id]
                    );
                    if (levelAmount.length > 0) {
                        expectedAmount = levelAmount[0].amount;
                    }
                }
            }

            if (expectedAmount !== amount) {
                return res.status(400).json({
                    message: `Le montant payé (${amount} FCFA) doit être exactement égal au montant du frais (${expectedAmount} FCFA) pour les paiements uniques`
                });
            }
        }

        const [result] = await db.execute(
            `UPDATE annex_fee_payments 
       SET amount = ?, payment_date = ?, payment_method = ?, reference_number = ?, description = ?, status = ?
       WHERE id = ?`, [amount, payment_date, payment_method, reference_number, description, status, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Paiement non trouvé' });
        }

        res.json({ message: 'Paiement mis à jour avec succès' });
    } catch (error) {
        console.error('Erreur lors de la mise à jour du paiement:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Supprimer un paiement de frais annexe
const deleteAnnexFeePayment = async(req, res) => {
    try {
        const { id } = req.params;

        const [result] = await db.execute(
            'DELETE FROM annex_fee_payments WHERE id = ?', [id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Paiement non trouvé' });
        }

        res.json({ message: 'Paiement supprimé avec succès' });
    } catch (error) {
        console.error('Erreur lors de la suppression du paiement:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Récupérer les statistiques des paiements
const getPaymentStatistics = async(req, res) => {
    try {
        const { school_year, start_date, end_date } = req.query;

        let whereClause = 'WHERE 1=1';
        const params = [];

        if (school_year) {
            whereClause += ' AND school_year = ?';
            params.push(school_year);
        }

        if (start_date) {
            whereClause += ' AND payment_date >= ?';
            params.push(start_date);
        }

        if (end_date) {
            whereClause += ' AND payment_date <= ?';
            params.push(end_date);
        }

        // Statistiques générales
        const [stats] = await db.execute(`
      SELECT 
        COUNT(*) as total_payments,
        SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) as total_paid,
        SUM(CASE WHEN status = 'pending' THEN amount ELSE 0 END) as total_pending,
        AVG(amount) as average_payment
      FROM annex_fee_payments 
      ${whereClause}
    `, params);

        // Statistiques par type de frais
        const [feeTypeStats] = await db.execute(`
      SELECT 
        aft.name as fee_type_name,
        COUNT(afp.id) as payment_count,
        SUM(afp.amount) as total_amount
      FROM annex_fee_payments afp
      JOIN annex_fee_types aft ON afp.fee_type_id = aft.id
      ${whereClause}
      GROUP BY aft.id, aft.name
      ORDER BY total_amount DESC
    `, params);

        // Statistiques par méthode de paiement
        const [paymentMethodStats] = await db.execute(`
      SELECT 
        payment_method,
        COUNT(*) as count,
        SUM(amount) as total_amount
      FROM annex_fee_payments 
      ${whereClause}
      GROUP BY payment_method
      ORDER BY total_amount DESC
    `, params);

        res.json({
            general: stats[0],
            byFeeType: feeTypeStats,
            byPaymentMethod: paymentMethodStats
        });
    } catch (error) {
        console.error('Erreur lors de la récupération des statistiques:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Récupérer les paiements d'un étudiant
const getStudentPayments = async(req, res) => {
    try {
        const { studentId } = req.params;
        const { school_year } = req.query;

        let query = `
      SELECT 
        afp.*,
        aft.name as fee_type_name,
        aft.description as fee_type_description,
        aft.is_installment,
        aft.installment_period,
        aft.total_installments
      FROM annex_fee_payments afp
      JOIN annex_fee_types aft ON afp.fee_type_id = aft.id
      WHERE afp.student_id = ?
    `;

        const params = [studentId];

        if (school_year) {
            query += ' AND afp.school_year = ?';
            params.push(school_year);
        }

        query += ' ORDER BY afp.payment_date DESC';

        const [rows] = await db.execute(query, params);
        res.json(rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des paiements de l\'étudiant:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Récupérer tous les niveaux
const getLevels = async(req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM levels ORDER BY name ASC'
        );
        res.json(rows);
    } catch (error) {
        console.error('Erreur lors de la récupération des niveaux:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Récupérer les paiements par tranches d'un étudiant pour un type de frais
const getStudentInstallmentPayments = async(req, res) => {
    try {
        const { studentId, feeTypeId } = req.params;
        const { school_year } = req.query;

        // Récupérer les informations du type de frais
        const [feeType] = await db.execute(
            'SELECT * FROM annex_fee_types WHERE id = ?', [feeTypeId]
        );

        if (feeType.length === 0) {
            return res.status(404).json({ message: 'Type de frais non trouvé' });
        }

        const feeTypeData = feeType[0];

        // Récupérer les paiements existants
        let query = `
            SELECT 
                afp.*,
                aft.name as fee_type_name
            FROM annex_fee_payments afp
            JOIN annex_fee_types aft ON afp.fee_type_id = aft.id
            WHERE afp.student_id = ? AND afp.fee_type_id = ?
        `;

        const params = [studentId, feeTypeId];

        if (school_year) {
            query += ' AND afp.school_year = ?';
            params.push(school_year);
        }

        query += ' ORDER BY afp.installment_number ASC';

        const [payments] = await db.execute(query, params);

        // Si c'est un paiement par tranches, générer la liste complète des tranches
        if (feeTypeData.is_installment) {
            const installmentList = [];
            const paidInstallments = payments.map(p => p.installment_number);

            for (let i = 1; i <= feeTypeData.total_installments; i++) {
                const existingPayment = payments.find(p => p.installment_number === i);

                installmentList.push({
                    installment_number: i,
                    installment_period: generateInstallmentPeriod(i, feeTypeData.installment_period, school_year),
                    amount: feeTypeData.amount,
                    due_date: generateDueDate(i, feeTypeData.installment_period, school_year),
                    status: existingPayment ? existingPayment.status : 'pending',
                    payment_date: existingPayment ? existingPayment.payment_date : null,
                    payment_method: existingPayment ? existingPayment.payment_method : null,
                    reference_number: existingPayment ? existingPayment.reference_number : null,
                    payment_id: existingPayment ? existingPayment.id : null
                });
            }

            res.json({
                fee_type: feeTypeData,
                installments: installmentList,
                summary: {
                    total_installments: feeTypeData.total_installments,
                    paid_installments: paidInstallments.length,
                    pending_installments: feeTypeData.total_installments - paidInstallments.length,
                    total_paid: payments.reduce((sum, p) => sum + (p.status === 'paid' ? p.amount : 0), 0),
                    total_pending: (feeTypeData.total_installments - paidInstallments.length) * feeTypeData.amount
                }
            });
        } else {
            // Pour les frais non par tranches, retourner les paiements normaux
            res.json({
                fee_type: feeTypeData,
                payments: payments,
                summary: {
                    total_paid: payments.reduce((sum, p) => sum + (p.status === 'paid' ? p.amount : 0), 0),
                    total_pending: payments.reduce((sum, p) => sum + (p.status === 'pending' ? p.amount : 0), 0)
                }
            });
        }
    } catch (error) {
        console.error('Erreur lors de la récupération des paiements par tranches:', error);
        res.status(500).json({ message: 'Erreur serveur' });
    }
};

// Fonction utilitaire pour générer la période d'une tranche
const generateInstallmentPeriod = (installmentNumber, period, schoolYear) => {
    const year = schoolYear ? schoolYear.split('-')[0] : new Date().getFullYear();

    switch (period) {
        case 'monthly':
            const months = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
                'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
            ];
            const monthIndex = (installmentNumber - 1) % 12;
            return `${months[monthIndex]} ${year}`;
        case 'weekly':
            return `Semaine ${installmentNumber}`;
        case 'daily':
            return `Jour ${installmentNumber}`;
        default:
            return `Période ${installmentNumber}`;
    }
};

// Fonction utilitaire pour générer la date d'échéance
const generateDueDate = (installmentNumber, period, schoolYear) => {
    const year = schoolYear ? parseInt(schoolYear.split('-')[0]) : new Date().getFullYear();
    const baseDate = new Date(year, 8, 1); // 1er septembre

    switch (period) {
        case 'monthly':
            const dueDate = new Date(baseDate);
            dueDate.setMonth(dueDate.getMonth() + installmentNumber - 1);
            return dueDate.toISOString().split('T')[0];
        case 'weekly':
            const weekDate = new Date(baseDate);
            weekDate.setDate(weekDate.getDate() + (installmentNumber - 1) * 7);
            return weekDate.toISOString().split('T')[0];
        case 'daily':
            const dayDate = new Date(baseDate);
            dayDate.setDate(dayDate.getDate() + installmentNumber - 1);
            return dayDate.toISOString().split('T')[0];
        default:
            return baseDate.toISOString().split('T')[0];
    }
};

module.exports = {
    getAnnexFeeTypes,
    createAnnexFeeType,
    updateAnnexFeeType,
    deleteAnnexFeeType,
    getAnnexFeePayments,
    createAnnexFeePayment,
    updateAnnexFeePayment,
    deleteAnnexFeePayment,
    getPaymentStatistics,
    getStudentPayments,
    getStudentInstallmentPayments,
    getFeeTypeLevelAmounts,
    updateFeeTypeLevelAmounts,
    getLevels
};