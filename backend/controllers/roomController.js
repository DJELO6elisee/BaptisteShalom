const pool = require('../config/database');

const roomController = {
    // Obtenir toutes les salles
    getAllRooms: async(req, res) => {
        try {
            const [rooms] = await pool.query(`
                SELECT id, name, capacity, room_type, description, is_active
                FROM rooms 
                WHERE is_active = 1
                ORDER BY name
            `);
            res.json(rooms);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la récupération des salles." });
        }
    },

    // Obtenir une salle par ID
    getRoomById: async(req, res) => {
        try {
            const [rooms] = await pool.query(
                'SELECT * FROM rooms WHERE id = ? AND is_active = 1', [req.params.id]
            );

            if (rooms.length === 0) {
                return res.status(404).json({ message: "Salle non trouvée." });
            }

            res.json(rooms[0]);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la récupération de la salle." });
        }
    },

    // Créer une nouvelle salle
    createRoom: async(req, res) => {
        const { name, capacity, room_type, description } = req.body;

        try {
            // Vérifier si une salle avec ce nom existe déjà
            const [existing] = await pool.query(
                'SELECT id FROM rooms WHERE name = ?', [name]
            );

            if (existing.length > 0) {
                return res.status(409).json({ message: "Une salle avec ce nom existe déjà." });
            }

            const [result] = await pool.query(
                'INSERT INTO rooms (name, capacity, room_type, description) VALUES (?, ?, ?, ?)', [name, capacity || null, room_type || 'classroom', description || null]
            );

            res.status(201).json({
                id: result.insertId,
                message: 'Salle créée avec succès.'
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la création de la salle." });
        }
    },

    // Mettre à jour une salle
    updateRoom: async(req, res) => {
        const { name, capacity, room_type, description, is_active } = req.body;
        const { id } = req.params;

        try {
            // Vérifier si une autre salle avec ce nom existe déjà
            const [existing] = await pool.query(
                'SELECT id FROM rooms WHERE name = ? AND id != ?', [name, id]
            );

            if (existing.length > 0) {
                return res.status(409).json({ message: "Une autre salle avec ce nom existe déjà." });
            }

            await pool.query(
                'UPDATE rooms SET name = ?, capacity = ?, room_type = ?, description = ?, is_active = ? WHERE id = ?', [name, capacity || null, room_type || 'classroom', description || null, is_active !== undefined ? is_active : 1, id]
            );

            res.json({ message: 'Salle mise à jour avec succès.' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la mise à jour de la salle." });
        }
    },

    // Supprimer une salle (désactivation)
    deleteRoom: async(req, res) => {
        try {
            const { id } = req.params;

            // Vérifier si la salle est utilisée dans des emplois du temps
            const [schedules] = await pool.query(
                'SELECT COUNT(*) as count FROM schedules WHERE room_id = ?', [id]
            );

            if (schedules[0].count > 0) {
                return res.status(409).json({
                    message: "Impossible de supprimer cette salle car elle est utilisée dans des emplois du temps."
                });
            }

            // Désactiver la salle au lieu de la supprimer
            await pool.query(
                'UPDATE rooms SET is_active = 0 WHERE id = ?', [id]
            );

            res.json({ message: 'Salle supprimée avec succès.' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la suppression de la salle." });
        }
    },

    // Vérifier la disponibilité d'une salle pour un créneau donné
    checkRoomAvailability: async(req, res) => {
        try {
            const { room_id, day_of_week, start_time, end_time, school_year, exclude_schedule_id } = req.query;

            let query = `
                SELECT COUNT(*) as conflict_count
                FROM schedules 
                WHERE room_id = ? 
                AND day_of_week = ? 
                AND start_time < ? 
                AND end_time > ? 
                AND school_year = ?
            `;

            const params = [room_id, day_of_week, end_time, start_time, school_year || '2024-2025'];

            if (exclude_schedule_id) {
                query += ' AND id != ?';
                params.push(exclude_schedule_id);
            }

            const [conflicts] = await pool.query(query, params);

            res.json({
                available: conflicts[0].conflict_count === 0,
                conflict_count: conflicts[0].conflict_count
            });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Erreur lors de la vérification de la disponibilité de la salle." });
        }
    }
};

module.exports = roomController;