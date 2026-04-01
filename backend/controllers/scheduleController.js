const pool = require('../config/database');

const scheduleController = {
    // Obtenir un cours par son ID
    getScheduleById: async(req, res) => {
        const { id } = req.params;

        try {
            const [schedules] = await pool.query(`
                SELECT 
                    s.id,
                    s.class_id,
                    s.subject_id,
                    s.teacher_id,
                    s.room_id,
                    s.day_of_week,
                    s.start_time,
                    s.end_time,
                    s.school_year,
                    COALESCE(cs.coefficient, 1) as coefficient,
                    sub.name as subject_name,
                    t.first_name as teacher_first_name,
                    t.last_name as teacher_last_name,
                    r.name as room_name
                FROM schedules s
                LEFT JOIN subjects sub ON s.subject_id = sub.id
                LEFT JOIN teachers t ON s.teacher_id = t.id
                LEFT JOIN rooms r ON s.room_id = r.id
                LEFT JOIN class_subjects cs ON s.class_id = cs.class_id AND s.subject_id = cs.subject_id
                WHERE s.id = ?
            `, [id]);

            if (schedules.length === 0) {
                return res.status(404).json({ message: "Cours non trouvé." });
            }

            res.json(schedules[0]);
        } catch (error) {
            console.error('Erreur lors de la récupération du cours:', error);
            res.status(500).json({ message: "Erreur lors de la récupération du cours." });
        }
    },

    // Obtenir tous les emplois du temps
    getAllSchedules: async(req, res) => {
        try {
            const [schedules] = await pool.query(`
                SELECT 
                    s.id, s.day_of_week, s.start_time, s.end_time,
                    cl.name as class_name,
                    sub.name as subject_name, 
                    t.first_name as teacher_first_name, 
                    t.last_name as teacher_last_name
                FROM schedules s
                JOIN classes cl ON s.class_id = cl.id
                JOIN subjects sub ON s.subject_id = sub.id
                JOIN teachers t ON s.teacher_id = t.id
                ORDER BY s.day_of_week, s.start_time
            `);
            res.json(schedules);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la récupération des emplois du temps." });
        }
    },

    // Obtenir l'emploi du temps d'une classe
    getClassSchedule: async(req, res) => {
        try {
            const schoolYear = req.query.school_year || '2024-2025';
            const [schedules] = await pool.query(`
                SELECT 
                    s.id, s.day_of_week, s.start_time, s.end_time,
                    s.subject_id, s.teacher_id, s.room_id,
                    COALESCE(cs.coefficient, 1) as coefficient,
                    sub.name as subject_name, 
                    t.first_name as teacher_first_name, 
                    t.last_name as teacher_last_name,
                    r.name as room_name,
                    s.school_year
                FROM schedules s
                JOIN subjects sub ON s.subject_id = sub.id
                JOIN teachers t ON s.teacher_id = t.id
                LEFT JOIN rooms r ON s.room_id = r.id
                LEFT JOIN class_subjects cs ON s.class_id = cs.class_id AND s.subject_id = cs.subject_id
                WHERE s.class_id = ? AND s.school_year = ?
                ORDER BY s.day_of_week, s.start_time
            `, [req.params.classId, schoolYear]);
            res.json(schedules);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la récupération de l'emploi du temps." });
        }
    },

    // Obtenir l'emploi du temps d'un enseignant
    getTeacherSchedule: async(req, res) => {
        try {
            const schoolYear = req.query.school_year || '2024-2025';
            const [schedules] = await pool.query(`
                SELECT 
                    s.id, s.day_of_week, s.start_time, s.end_time,
                    cl.name as class_name,
                    sub.name as subject_name,
                    r.name as room_name
                FROM schedules s
                JOIN classes cl ON s.class_id = cl.id
                JOIN subjects sub ON s.subject_id = sub.id
                LEFT JOIN rooms r ON s.room_id = r.id
                WHERE s.teacher_id = ? AND s.school_year = ?
                ORDER BY s.day_of_week, s.start_time
            `, [req.params.teacherId, schoolYear]);
            res.json(schedules);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la récupération de l'emploi du temps de l'enseignant." });
        }
    },

    // Créer une nouvelle entrée dans l'emploi du temps
    createSchedule: async(req, res) => {
        const { class_id, subject_id, teacher_id, room_id, day_of_week, start_time, end_time, school_year, coefficient } = req.body;

        console.log('--- CREATE SCHEDULE REQUEST BODY ---');
        console.log(req.body);
        console.log('------------------------------------');

        try {
            // Vérifier les conflits d'horaire pour la classe, le professeur et la salle (même année scolaire uniquement)
            const [conflicts] = await pool.query(`
                SELECT 
                    (SELECT COUNT(*) FROM schedules WHERE class_id = ? AND day_of_week = ? AND start_time < ? AND end_time > ? AND school_year = ?) as class_conflict,
                    (SELECT COUNT(*) FROM schedules WHERE teacher_id = ? AND day_of_week = ? AND start_time < ? AND end_time > ? AND school_year = ?) as teacher_conflict,
                    (SELECT COUNT(*) FROM schedules WHERE room_id = ? AND day_of_week = ? AND start_time < ? AND end_time > ? AND school_year = ?) as room_conflict
            `, [
                class_id, day_of_week, end_time, start_time, school_year || '2024-2025',
                teacher_id, day_of_week, end_time, start_time, school_year || '2024-2025',
                room_id, day_of_week, end_time, start_time, school_year || '2024-2025'
            ]);

            const { class_conflict, teacher_conflict, room_conflict } = conflicts[0];

            if (class_conflict > 0) return res.status(409).json({ message: "Conflit d'horaire : La classe a déjà un cours sur ce créneau." });
            if (teacher_conflict > 0) return res.status(409).json({ message: "Conflit d'horaire : Le professeur est déjà occupé sur ce créneau." });
            if (room_conflict > 0) return res.status(409).json({ message: "Conflit d'horaire : La salle est déjà occupée sur ce créneau." });

            // Insérer la nouvelle entrée (sans coefficient : la table schedules n'a pas cette colonne)
            const [result] = await pool.query(
                'INSERT INTO schedules (class_id, subject_id, teacher_id, room_id, day_of_week, start_time, end_time, school_year) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', [class_id, subject_id, teacher_id, room_id, day_of_week, start_time, end_time, school_year || '2024-2025']
            );

            // Enregistrer le coefficient uniquement dans class_subjects (pas dans subjects ni schedules)
            const coefficientValue = coefficient !== undefined && coefficient !== null ? Number(coefficient) : 1;
            const [existing] = await pool.query(
                'SELECT * FROM class_subjects WHERE class_id = ? AND subject_id = ?', [class_id, subject_id]
            );

            if (existing.length === 0) {
                await pool.query(
                    'INSERT INTO class_subjects (class_id, subject_id, coefficient) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE coefficient = VALUES(coefficient)', [class_id, subject_id, coefficientValue]
                );
            } else {
                await pool.query(
                    'UPDATE class_subjects SET coefficient = ? WHERE class_id = ? AND subject_id = ?', [coefficientValue, class_id, subject_id]
                );
            }

            res.status(201).json({ id: result.insertId, message: 'Cours ajouté avec succès à l\'emploi du temps.' });
        } catch (error) {
            console.error('Erreur createSchedule:', error.message, error.sqlMessage || '');
            res.status(500).json({ message: "Erreur lors de la création de l'entrée dans l'emploi du temps.", error: process.env.NODE_ENV === 'development' ? error.message : undefined });
        }
    },

    // Mettre à jour une entrée de l'emploi du temps
    updateSchedule: async(req, res) => {
        const { class_id, subject_id, teacher_id, room_id, day_of_week, start_time, end_time, school_year, coefficient } = req.body;
        const { id } = req.params;

        console.log(`--- UPDATE SCHEDULE REQUEST BODY (ID: ${id}) ---`);
        console.log(req.body);
        console.log('-------------------------------------------');

        try {
            // Récupérer les informations actuelles du cours pour vérifier s'il y a réellement des changements
            const [currentSchedule] = await pool.query(
                'SELECT class_id, subject_id, teacher_id, room_id, day_of_week, start_time, end_time FROM schedules WHERE id = ?', [id]
            );

            if (currentSchedule.length === 0) {
                return res.status(404).json({ message: "Cours non trouvé." });
            }

            const current = currentSchedule[0];

            // Normaliser les jours de la semaine pour la comparaison
            const dayMapping = {
                "Lundi": "Monday",
                "Mardi": "Tuesday",
                "Mercredi": "Wednesday",
                "Jeudi": "Thursday",
                "Vendredi": "Friday"
            };

            const normalizedDay = dayMapping[day_of_week] || day_of_week;
            const normalizedCurrentDay = dayMapping[current.day_of_week] || current.day_of_week;

            // Vérifier si c'est une modification du même créneau (même classe, même jour, même heure)
            const isSameSlot = current.class_id === class_id &&
                normalizedCurrentDay === normalizedDay &&
                current.start_time === start_time &&
                current.end_time === end_time;

            // Si c'est le même créneau, on permet la modification sans vérifier les conflits
            if (isSameSlot) {
                console.log('Modification du même créneau - pas de vérification de conflit nécessaire');
            } else {
                // Vérification des conflits seulement si le créneau change
                console.log('Créneau modifié - vérification des conflits');
                const [conflicts] = await pool.query(`
                     SELECT 
                        (SELECT COUNT(*) FROM schedules WHERE id != ? AND class_id = ? AND day_of_week = ? AND start_time < ? AND end_time > ? AND school_year = ?) as class_conflict,
                        (SELECT COUNT(*) FROM schedules WHERE id != ? AND teacher_id = ? AND day_of_week = ? AND start_time < ? AND end_time > ? AND school_year = ?) as teacher_conflict,
                        (SELECT COUNT(*) FROM schedules WHERE id != ? AND room_id = ? AND day_of_week = ? AND start_time < ? AND end_time > ? AND school_year = ?) as room_conflict
                `, [
                    id, class_id, normalizedDay, end_time, start_time, school_year || '2024-2025',
                    id, teacher_id, normalizedDay, end_time, start_time, school_year || '2024-2025',
                    id, room_id, normalizedDay, end_time, start_time, school_year || '2024-2025'
                ]);

                const { class_conflict, teacher_conflict, room_conflict } = conflicts[0];

                if (class_conflict > 0) return res.status(409).json({ message: "Conflit d'horaire : La classe a déjà un cours sur ce créneau." });
                if (teacher_conflict > 0) return res.status(409).json({ message: "Conflit d'horaire : Le professeur est déjà occupé sur ce créneau." });
                if (room_conflict > 0) return res.status(409).json({ message: "Conflit d'horaire : La salle est déjà occupée sur ce créneau." });
            }

            // Mettre à jour l'entrée
            console.log('🔄 Mise à jour avec les paramètres:', {
                id,
                class_id,
                subject_id,
                teacher_id,
                room_id,
                normalizedDay,
                start_time,
                end_time,
                school_year,
                coefficient
            });

            await pool.query(
                'UPDATE schedules SET class_id = ?, subject_id = ?, teacher_id = ?, room_id = ?, day_of_week = ?, start_time = ?, end_time = ?, school_year = ? WHERE id = ?', [class_id, subject_id, teacher_id, room_id, normalizedDay, start_time, end_time, school_year || '2024-2025', id]
            );

            console.log('✅ Mise à jour réussie pour le cours ID:', id);
            // Enregistrer le coefficient uniquement dans class_subjects (pas dans subjects ni schedules)
            const coefficientValue = coefficient !== undefined && coefficient !== null ? Number(coefficient) : undefined;
            if (coefficientValue !== undefined) {
                const [existing] = await pool.query(
                    'SELECT * FROM class_subjects WHERE class_id = ? AND subject_id = ?', [class_id, subject_id]
                );
                if (existing.length === 0) {
                    await pool.query(
                        'INSERT INTO class_subjects (class_id, subject_id, coefficient) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE coefficient = VALUES(coefficient)', [class_id, subject_id, coefficientValue]
                    );
                } else {
                    await pool.query(
                        'UPDATE class_subjects SET coefficient = ? WHERE class_id = ? AND subject_id = ?', [coefficientValue, class_id, subject_id]
                    );
                }
            }
            res.json({ message: 'Emploi du temps mis à jour avec succès.' });
        } catch (error) {
            console.error('❌ Erreur détaillée lors de la mise à jour de l\'emploi du temps:', error);
            console.error('❌ Stack trace:', error.stack);
            console.error('❌ Paramètres reçus:', { id, class_id, subject_id, teacher_id, room_id, day_of_week, start_time, end_time, school_year, coefficient });
            res.status(500).json({ message: "Erreur lors de la mise à jour de l'emploi du temps." });
        }
    },

    // Supprimer une entrée de l'emploi du temps
    deleteSchedule: async(req, res) => {
        try {
            await pool.query('DELETE FROM schedules WHERE id = ?', [req.params.id]);
            res.json({ message: 'Cours supprimé avec succès de l\'emploi du temps.' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la suppression de l'entrée." });
        }
    },

    // Récupérer le coefficient d'une matière pour une classe du même niveau
    getLevelCoefficient: async(req, res) => {
        try {
            const { classId, subjectId } = req.params;

            console.log('🔍 Backend: Vérification coefficient pour:', { classId, subjectId });

            // Récupérer le coefficient existant pour cette matière dans une classe du même niveau
            const [levelCoefficient] = await pool.query(`
                SELECT cs.coefficient 
                FROM class_subjects cs
                JOIN classes c1 ON cs.class_id = c1.id
                JOIN classes c2 ON c2.id = ?
                WHERE cs.subject_id = ? 
                AND c1.level_id = c2.level_id 
                AND c1.id != c2.id
                LIMIT 1
            `, [classId, subjectId]);

            console.log('📊 Backend: Résultat requête:', levelCoefficient);

            if (levelCoefficient.length > 0) {
                console.log('✅ Backend: Coefficient trouvé:', levelCoefficient[0].coefficient);
                res.json({ coefficient: levelCoefficient[0].coefficient });
            } else {
                console.log('❌ Backend: Aucun coefficient trouvé');
                res.json({ coefficient: null });
            }
        } catch (error) {
            console.error('❌ Backend: Erreur lors de la récupération du coefficient:', error);
            res.status(500).json({ message: "Erreur lors de la récupération du coefficient." });
        }
    }
};

module.exports = scheduleController;