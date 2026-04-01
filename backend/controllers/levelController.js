const pool = require('../config/database');

const levelController = {
    // Obtenir tous les niveaux
    getAllLevels: async(req, res) => {
        try {
            const [levels] = await pool.query(`
                SELECT l.*, 
                       COUNT(DISTINCT c.id) as classes_count,
                       COUNT(DISTINCT e.student_id) as students_count
                FROM levels l
                LEFT JOIN classes c ON l.id = c.level_id
                LEFT JOIN enrollments e ON c.id = e.class_id AND e.status = 'active'
                GROUP BY l.id
                ORDER BY l.order_index
            `);

            res.json(levels);
        } catch (error) {
            console.error('Erreur lors de la récupération des niveaux:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir un niveau par ID
    getLevelById: async(req, res) => {
        try {
            const [level] = await pool.query(`
                SELECT l.*, 
                       COUNT(DISTINCT c.id) as classes_count,
                       COUNT(DISTINCT e.student_id) as students_count
                FROM levels l
                LEFT JOIN classes c ON l.id = c.level_id
                LEFT JOIN enrollments e ON c.id = e.class_id AND e.status = 'active'
                WHERE l.id = ?
                GROUP BY l.id
            `, [req.params.id]);

            if (level.length === 0) {
                return res.status(404).json({ message: 'Niveau non trouvé' });
            }

            res.json(level[0]);
        } catch (error) {
            console.error('Erreur lors de la récupération du niveau:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les classes d'un niveau
    getLevelClasses: async(req, res) => {
        try {
            const { id } = req.params;
            // Ne plus filtrer les classes par année scolaire
            // Les classes sont toujours visibles, seuls les élèves sont filtrés

            const query = `
                SELECT 
                    c.id,
                    c.name,
                    c.level_id,
                    c.academic_year,
                    l.name as level_name,
                    l.display_name as level_display_name
                FROM classes c
                LEFT JOIN levels l ON c.level_id = l.id
                WHERE c.level_id = ?
                ORDER BY c.name
            `;

            const [classes] = await pool.query(query, [id]);

            res.json(classes);
        } catch (error) {
            console.error('Erreur lors de la récupération des classes du niveau:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Créer un niveau
    createLevel: async(req, res) => {
        const { name, display_name, order_index, amount, amount_non_assigned, registration_fee_assigned, registration_fee_non_assigned } = req.body;

        if (!name || !display_name) {
            return res.status(400).json({ message: 'Le code (name) et le nom d\'affichage (display_name) sont obligatoires.' });
        }

        try {
            const [result] = await pool.query(
                `INSERT INTO levels 
                (name, display_name, order_index, amount, amount_non_assigned, registration_fee_assigned, registration_fee_non_assigned) 
                VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [
                    name.trim(),
                    display_name.trim(),
                    order_index != null ? parseInt(order_index, 10) : 0,
                    amount != null && amount !== '' ? amount : null,
                    amount_non_assigned != null && amount_non_assigned !== '' ? amount_non_assigned : null,
                    registration_fee_assigned != null && registration_fee_assigned !== '' ? registration_fee_assigned : null,
                    registration_fee_non_assigned != null && registration_fee_non_assigned !== '' ? registration_fee_non_assigned : null
                ]
            );

            res.status(201).json({
                message: 'Niveau créé avec succès',
                id: result.insertId
            });
        } catch (error) {
            console.error('Erreur lors de la création du niveau:', error);
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ message: 'Un niveau avec ce code existe déjà.' });
            }
            res.status(500).json({ message: error.message });
        }
    },

    // Mettre à jour un niveau
    updateLevel: async(req, res) => {
        const { name, display_name, order_index, amount, amount_non_assigned, registration_fee_assigned, registration_fee_non_assigned } = req.body;
        const levelId = req.params.id;

        try {
            await pool.query(`
                UPDATE levels 
                SET name = ?, display_name = ?, order_index = ?, amount = ?, amount_non_assigned = ?, 
                    registration_fee_assigned = ?, registration_fee_non_assigned = ?
                WHERE id = ?
            `, [name, display_name, order_index, amount, amount_non_assigned, registration_fee_assigned, registration_fee_non_assigned, levelId]);

            res.json({ message: 'Niveau mis à jour avec succès' });
        } catch (error) {
            console.error('Erreur lors de la mise à jour du niveau:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Supprimer un niveau
    deleteLevel: async(req, res) => {
        const levelId = req.params.id;

        try {
            const [levelExists] = await pool.query('SELECT id, display_name FROM levels WHERE id = ?', [levelId]);
            if (levelExists.length === 0) {
                return res.status(404).json({ message: 'Niveau non trouvé' });
            }

            await pool.query('DELETE FROM levels WHERE id = ?', [levelId]);
            res.json({ message: 'Niveau supprimé avec succès' });
        } catch (error) {
            console.error('Erreur lors de la suppression du niveau:', error);
            if (error.code === 'ER_ROW_IS_REFERENCED_2' || error.code === 'ER_NO_REFERENCED_ROW_2') {
                return res.status(409).json({
                    message: 'Impossible de supprimer ce niveau : des classes ou des données y sont encore liées.'
                });
            }
            res.status(500).json({ message: error.message });
        }
    },

    // Obtenir les versements d'un niveau
    getLevelInstallments: async(req, res) => {
        try {
            const { level_id } = req.params;
            const { payment_type } = req.query;

            let query = `
                SELECT li.*, l.display_name as level_name
                FROM level_installments li
                JOIN levels l ON li.level_id = l.id
                WHERE li.level_id = ?
            `;
            const params = [level_id];

            if (payment_type) {
                query += ' AND li.payment_type = ?';
                params.push(payment_type);
            }

            query += ' ORDER BY li.payment_type, li.installment_number';

            const [installments] = await pool.query(query, params);

            res.json({
                installments: installments,
                total_installments: installments.length
            });

        } catch (error) {
            console.error('Erreur lors de la récupération des versements du niveau:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Créer un versement individuel pour un niveau
    createLevelInstallment: async(req, res) => {
        const { level_id } = req.params;
        const { payment_type, installment_number, amount, due_date, percentage } = req.body;

        if (!payment_type || !installment_number || !amount || !due_date || !percentage) {
            return res.status(400).json({
                message: 'Tous les champs sont requis: payment_type, installment_number, amount, due_date, percentage'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Vérifier si le niveau existe
            const [levelExists] = await connection.query(
                'SELECT id, display_name, amount, amount_non_assigned, registration_fee_assigned, registration_fee_non_assigned FROM levels WHERE id = ?', [level_id]
            );

            if (levelExists.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Niveau non trouvé' });
            }

            const levelInfo = levelExists[0];
            const levelAmount = payment_type === 'assigned' ? levelInfo.amount : levelInfo.amount_non_assigned;
            const registrationFee = payment_type === 'assigned' ? levelInfo.registration_fee_assigned : levelInfo.registration_fee_non_assigned;
            const amountForInstallments = levelAmount - (registrationFee || 0);

            if (!levelAmount || levelAmount <= 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Montant non défini pour le type de paiement ${payment_type}`
                });
            }

            if (amountForInstallments <= 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Le montant des versements doit être supérieur aux frais d'inscription. Montant total: ${levelAmount}, Frais d'inscription: ${registrationFee || 0}`
                });
            }

            // Vérifier si un versement avec le même numéro existe déjà
            const [existingInstallment] = await connection.query(
                'SELECT id FROM level_installments WHERE level_id = ? AND payment_type = ? AND installment_number = ?', [level_id, payment_type, installment_number]
            );

            if (existingInstallment.length > 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Un versement avec le numéro ${installment_number} existe déjà pour ce niveau et ce type de paiement`
                });
            }

            // Vérifier si le pourcentage total ne dépasse pas 100%
            const [existingInstallments] = await connection.query(
                'SELECT percentage FROM level_installments WHERE level_id = ? AND payment_type = ?', [level_id, payment_type]
            );

            const totalPercentage = existingInstallments.reduce((sum, inst) => sum + parseFloat(inst.percentage), 0) + parseFloat(percentage);

            // Tolérance pour les erreurs d'arrondi (0.01%)
            if (totalPercentage > 100.01) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Le pourcentage total ne peut pas dépasser 100%. Actuellement: ${totalPercentage.toFixed(2)}%`
                });
            }

            // Créer le versement
            const [result] = await connection.query(
                `INSERT INTO level_installments 
                (level_id, payment_type, installment_number, amount, due_date, percentage) 
                VALUES (?, ?, ?, ?, ?, ?)`, [
                    level_id,
                    payment_type,
                    installment_number,
                    amount,
                    due_date,
                    percentage
                ]
            );

            await connection.commit();

            res.status(201).json({
                message: 'Versement créé avec succès',
                level_name: levelInfo.display_name,
                payment_type: payment_type,
                installment_id: result.insertId,
                installment: {
                    id: result.insertId,
                    level_id: parseInt(level_id),
                    payment_type,
                    installment_number,
                    amount,
                    due_date,
                    percentage
                }
            });

        } catch (error) {
            await connection.rollback();
            console.error('Erreur lors de la création du versement:', error);
            res.status(500).json({ message: error.message });
        } finally {
            connection.release();
        }
    },

    // Créer des versements par défaut pour un niveau
    createDefaultLevelInstallments: async(req, res) => {
        const { level_id, payment_type } = req.body;

        if (!level_id || !payment_type) {
            return res.status(400).json({
                message: 'level_id et payment_type sont requis'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Vérifier si le niveau existe
            const [levelExists] = await connection.query(
                'SELECT id, display_name, amount, amount_non_assigned, registration_fee_assigned, registration_fee_non_assigned FROM levels WHERE id = ?', [level_id]
            );

            if (levelExists.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Niveau non trouvé' });
            }

            const levelInfo = levelExists[0];
            const levelAmount = payment_type === 'assigned' ? levelInfo.amount : levelInfo.amount_non_assigned;
            const registrationFee = payment_type === 'assigned' ? levelInfo.registration_fee_assigned : levelInfo.registration_fee_non_assigned;
            const amountForInstallments = levelAmount - (registrationFee || 0);

            if (!levelAmount || levelAmount <= 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Montant non défini pour le type de paiement ${payment_type}`
                });
            }

            if (amountForInstallments <= 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Le montant des versements doit être supérieur aux frais d'inscription. Montant total: ${levelAmount}, Frais d'inscription: ${registrationFee || 0}`
                });
            }

            // Vérifier si des versements existent déjà pour ce niveau et type
            const [existingInstallments] = await connection.query(
                'SELECT id FROM level_installments WHERE level_id = ? AND payment_type = ?', [level_id, payment_type]
            );

            if (existingInstallments.length > 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: 'Des versements existent déjà pour ce niveau et ce type de paiement'
                });
            }

            // Créer les versements par défaut (3 versements) sur le montant restant après frais d'inscription
            const installments = [{
                    installment_number: 1,
                    percentage: 40.00,
                    amount: Math.round((amountForInstallments * 40) / 100),
                    due_date: new Date(new Date().getFullYear(), 9, 15) // 15 octobre
                },
                {
                    installment_number: 2,
                    percentage: 30.00,
                    amount: Math.round((amountForInstallments * 30) / 100),
                    due_date: new Date(new Date().getFullYear() + 1, 0, 15) // 15 janvier
                },
                {
                    installment_number: 3,
                    percentage: 30.00,
                    amount: Math.round((amountForInstallments * 30) / 100),
                    due_date: new Date(new Date().getFullYear() + 1, 3, 15) // 15 avril
                }
            ];

            // Ajuster le dernier versement pour s'assurer que le total est exact
            const totalCalculated = installments.reduce((sum, inst) => sum + inst.amount, 0);
            if (totalCalculated !== amountForInstallments) {
                installments[2].amount = amountForInstallments - installments[0].amount - installments[1].amount;
                installments[2].percentage = ((installments[2].amount / amountForInstallments) * 100).toFixed(2);
            }

            for (const installment of installments) {
                await connection.query(
                    `INSERT INTO level_installments 
                    (level_id, payment_type, installment_number, amount, due_date, percentage) 
                    VALUES (?, ?, ?, ?, ?, ?)`, [
                        level_id,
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
                level_name: levelInfo.display_name,
                payment_type: payment_type,
                total_amount: levelAmount,
                registration_fee: registrationFee || 0,
                amount_for_installments: amountForInstallments,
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

    // Mettre à jour un versement de niveau
    updateLevelInstallment: async(req, res) => {
        const { installment_id } = req.params;
        const { amount, due_date, percentage } = req.body;

        try {
            const [result] = await pool.query(
                `UPDATE level_installments 
                SET amount = ?, due_date = ?, percentage = ?, updated_at = NOW()
                WHERE id = ?`, [amount, due_date, percentage, installment_id]
            );

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: 'Versement non trouvé' });
            }

            res.json({ message: 'Versement mis à jour avec succès' });

        } catch (error) {
            console.error('Erreur lors de la mise à jour du versement:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Supprimer un versement de niveau
    deleteLevelInstallment: async(req, res) => {
        const { installment_id } = req.params;

        try {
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

    // Obtenir les modalités de paiement par défaut pour un niveau
    getDefaultPaymentModalitiesForLevel: async(req, res) => {
        const { level_id } = req.params;

        try {
            // Récupérer les informations du niveau
            const [levelInfo] = await pool.query(
                'SELECT * FROM levels WHERE id = ?', [level_id]
            );

            if (levelInfo.length === 0) {
                return res.status(404).json({
                    message: 'Niveau non trouvé'
                });
            }

            const levelData = levelInfo[0];

            // Récupérer les modalités de paiement du niveau
            const [installments] = await pool.query(`
                SELECT li.*, l.display_name as level_name
                FROM level_installments li
                JOIN levels l ON li.level_id = l.id
                WHERE li.level_id = ?
                ORDER BY li.payment_type, li.installment_number
            `, [level_id]);

            res.json({
                level_id: level_id,
                level_name: levelData.display_name,
                level_code: levelData.name,
                amount: levelData.amount,
                amount_non_assigned: levelData.amount_non_assigned,
                registration_fee_assigned: levelData.registration_fee_assigned,
                registration_fee_non_assigned: levelData.registration_fee_non_assigned,
                installments: installments,
                summary: {
                    total_installments: installments.length,
                    assigned_installments: installments.filter(i => i.payment_type === 'assigned').length,
                    non_assigned_installments: installments.filter(i => i.payment_type === 'non_assigned').length
                }
            });

        } catch (error) {
            console.error('Erreur lors de la récupération des modalités de paiement:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Recalculer les pourcentages des versements d'un niveau
    recalculateLevelInstallmentPercentages: async(req, res) => {
        const { level_id, payment_type } = req.params;

        if (!level_id || !payment_type) {
            return res.status(400).json({
                message: 'level_id et payment_type sont requis'
            });
        }

        const connection = await pool.getConnection();
        try {
            await connection.beginTransaction();

            // Récupérer les informations du niveau
            const [levelInfo] = await connection.query(
                'SELECT id, display_name, amount, amount_non_assigned, registration_fee_assigned, registration_fee_non_assigned FROM levels WHERE id = ?', [level_id]
            );

            if (levelInfo.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Niveau non trouvé' });
            }

            const levelAmount = payment_type === 'assigned' ? levelInfo[0].amount : levelInfo[0].amount_non_assigned;
            const registrationFee = payment_type === 'assigned' ? levelInfo[0].registration_fee_assigned : levelInfo[0].registration_fee_non_assigned;
            const amountForInstallments = levelAmount - (registrationFee || 0);

            if (!levelAmount || levelAmount <= 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Montant non défini pour le type de paiement ${payment_type}`
                });
            }

            if (amountForInstallments <= 0) {
                await connection.rollback();
                return res.status(400).json({
                    message: `Le montant des versements doit être supérieur aux frais d'inscription. Montant total: ${levelAmount}, Frais d'inscription: ${registrationFee || 0}`
                });
            }

            // Récupérer les versements existants
            const [installments] = await connection.query(
                'SELECT * FROM level_installments WHERE level_id = ? AND payment_type = ? ORDER BY installment_number', [level_id, payment_type]
            );

            if (installments.length === 0) {
                await connection.rollback();
                return res.status(404).json({ message: 'Aucun versement trouvé pour ce niveau et ce type' });
            }

            // Recalculer les pourcentages sur le montant restant après frais d'inscription
            for (const installment of installments) {
                const newPercentage = ((installment.amount / amountForInstallments) * 100).toFixed(2);

                await connection.query(
                    'UPDATE level_installments SET percentage = ? WHERE id = ?', [newPercentage, installment.id]
                );
            }

            await connection.commit();

            res.json({
                message: 'Pourcentages recalculés avec succès',
                level_name: levelInfo[0].display_name,
                payment_type: payment_type,
                total_amount: levelAmount,
                registration_fee: registrationFee || 0,
                amount_for_installments: amountForInstallments,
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

module.exports = levelController;