const pool = require('../config/database');
const { getCurrentSchoolYear } = require('../config/schoolYear');

/**
 * Note pour le développeur :
 * Cette fonctionnalité nécessite deux nouvelles tables dans la base de données.
 * Veuillez exécuter les commandes SQL suivantes avant de tester :
 *
 * CREATE TABLE `notifications` (
 *   `id` int(11) NOT NULL AUTO_INCREMENT,
 *   `title` varchar(255) NOT NULL,
 *   `message` text NOT NULL,
 *   `event_date` DATETIME DEFAULT NULL,
 *   `type` enum('public','class','private') NOT NULL,
 *   `class_id` int(11) DEFAULT NULL,
 *   `sender_id` int(11) DEFAULT NULL,
 *   `school_year` varchar(9) DEFAULT '2024-2025',
 *   `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
 *   PRIMARY KEY (`id`),
 *   KEY `class_id` (`class_id`),
 *   KEY `school_year` (`school_year`),
 *   CONSTRAINT `notifications_ibfk_1` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`) ON DELETE SET NULL
 * ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
 *
 * -- Si la table existe déjà sans la date de l'événement, exécutez cette commande :
 * -- ALTER TABLE notifications ADD COLUMN event_date DATETIME DEFAULT NULL;
 *
 * CREATE TABLE `user_notifications` (
 *   `id` int(11) NOT NULL AUTO_INCREMENT,
 *   `user_id` int(11) NOT NULL,
 *   `notification_id` int(11) NOT NULL,
 *   `is_read` tinyint(1) NOT NULL DEFAULT 0,
 *   `read_at` timestamp NULL DEFAULT NULL,
 *   PRIMARY KEY (`id`),
 *   UNIQUE KEY `user_notification_unique` (`user_id`,`notification_id`),
 *   KEY `notification_id` (`notification_id`),
 *   CONSTRAINT `user_notifications_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
 *   CONSTRAINT `user_notifications_ibfk_2` FOREIGN KEY (`notification_id`) REFERENCES `notifications` (`id`) ON DELETE CASCADE
 * ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
 *
 */

const eventController = {
    createPublicEvent: async(req, res) => {
        const { title, message, event_date } = req.body;
        const sender_id = req.user.id; // Assumes user is authenticated and user id is available

        if (!title || !message || !event_date) {
            return res.status(400).json({ message: 'Le titre, le message et la date de l\'événement sont requis.' });
        }

        let connection;
        try {
            connection = await pool.getConnection();
            await connection.beginTransaction();

            // 1. Insert the notification into the 'notifications' table.
            const currentSchoolYear = getCurrentSchoolYear();
            const [notificationResult] = await connection.query(
                'INSERT INTO notifications (title, message, event_date, type, sender_id, school_year) VALUES (?, ?, ?, ?, ?, ?)', [title, message, event_date, 'public', sender_id, currentSchoolYear]
            );
            const notificationId = notificationResult.insertId;

            // 2. Get all user IDs (students, parents, teachers, admins).
            const [users] = await connection.query(`SELECT id FROM users WHERE role IN ('student', 'parent', 'teacher', 'admin')`);

            if (users.length === 0) {
                await connection.commit();
                return res.status(200).json({ message: 'Événement créé, mais aucun utilisateur à notifier.' });
            }

            // 3. Create entries in the 'user_notifications' pivot table.
            const userNotificationValues = users.map(user => [user.id, notificationId]);

            await connection.query(
                'INSERT INTO user_notifications (user_id, notification_id) VALUES ?', [userNotificationValues]
            );

            await connection.commit();

            res.status(201).json({ message: 'Événement public créé et notifications envoyées.' });

        } catch (error) {
            if (connection) await connection.rollback();
            console.error('Erreur lors de la création de l\'événement public:', error);

            if (error.code === 'ER_NO_SUCH_TABLE') {
                return res.status(500).json({
                    message: "Une ou plusieurs tables de base de données ('notifications', 'user_notifications') sont manquantes. Veuillez les créer.",
                    error: error.message
                });
            }
            res.status(500).json({ message: 'Erreur serveur lors de la création de l\'événement.' });
        } finally {
            if (connection) connection.release();
        }
    },

    createClassEvent: async(req, res) => {
        const { title, message, event_date, class_id } = req.body;
        const sender_id = req.user.id;

        if (!title || !message || !event_date || !class_id) {
            return res.status(400).json({ message: 'Tous les champs sont requis.' });
        }

        let connection;
        try {
            connection = await pool.getConnection();
            await connection.beginTransaction();

            // 1. Insert the notification
            const currentSchoolYear = getCurrentSchoolYear();
            const [notificationResult] = await connection.query(
                'INSERT INTO notifications (title, message, event_date, type, class_id, sender_id, school_year) VALUES (?, ?, ?, ?, ?, ?, ?)', [title, message, event_date, 'class', class_id, sender_id, currentSchoolYear]
            );
            const notificationId = notificationResult.insertId;

            // 2. Get all student user IDs in that class
            const [users] = await connection.query(`
                SELECT s.user_id 
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                WHERE e.class_id = ? AND e.status = 'active'
            `, [class_id]);

            if (users.length === 0) {
                await connection.commit();
                return res.status(200).json({ message: 'Événement créé, mais aucun élève trouvé dans cette classe.' });
            }

            // 3. Create user_notifications
            const userNotificationValues = users.map(user => [user.user_id, notificationId]);

            await connection.query(
                'INSERT INTO user_notifications (user_id, notification_id) VALUES ?', [userNotificationValues]
            );

            await connection.commit();

            res.status(201).json({ message: 'Événement pour la classe créé et notifications envoyées.' });

        } catch (error) {
            if (connection) await connection.rollback();
            console.error('Erreur lors de la création de l\'événement de classe:', error);
            res.status(500).json({ message: 'Erreur serveur lors de la création de l\'événement.' });
        } finally {
            if (connection) connection.release();
        }
    },

    createPrivateEvent: async(req, res) => {
        const { title, message, event_date, recipient_user_id } = req.body;
        const sender_id = req.user.id;

        if (!title || !message || !recipient_user_id) {
            return res.status(400).json({ message: 'Le titre, le message et le destinataire sont requis.' });
        }

        let connection;
        try {
            connection = await pool.getConnection();
            await connection.beginTransaction();

            // 1. Insert the notification
            const currentSchoolYear = getCurrentSchoolYear();
            const [notificationResult] = await connection.query(
                'INSERT INTO notifications (title, message, event_date, type, sender_id, school_year) VALUES (?, ?, ?, ?, ?, ?)', [title, message, event_date || null, 'private', sender_id, currentSchoolYear]
            );
            const notificationId = notificationResult.insertId;

            // 2. Crée la notification pour le destinataire principal
            await connection.query(
                'INSERT INTO user_notifications (user_id, notification_id) VALUES (?, ?)', [recipient_user_id, notificationId]
            );

            // 3. Si le destinataire est un élève, notifie aussi le parent
            const [
                [student]
            ] = await connection.query('SELECT parent_email FROM students WHERE user_id = ?', [recipient_user_id]);
            if (student && student.parent_email) {
                const [
                    [parentUser]
                ] = await connection.query('SELECT id FROM users WHERE email = ?', [student.parent_email]);
                if (parentUser && parentUser.id) {
                    await connection.query(
                        'INSERT INTO user_notifications (user_id, notification_id) VALUES (?, ?)', [parentUser.id, notificationId]
                    );
                }
            }

            await connection.commit();

            res.status(201).json({ message: 'Message privé envoyé avec succès.' });

        } catch (error) {
            if (connection) await connection.rollback();
            console.error('Erreur lors de la création de l\'événement privé:', error);
            res.status(500).json({ message: 'Erreur serveur lors de la création de l\'événement privé.' });
        } finally {
            if (connection) connection.release();
        }
    },

    getNotificationsForUser: async(req, res) => {
        const userId = req.user.id;
        const userRole = req.user.role;
        const { school_year } = req.query;
        console.log('[getNotificationsForUser] userId:', userId, '| user:', req.user, '| school_year:', school_year);
        try {
            let notifications = [];
            if (userRole === 'parent') {
                // 1. Notifications publiques et privées adressées au parent
                let publicPrivateQuery = `
                    SELECT 
                        n.id,
                        n.title,
                        n.message,
                        n.event_date,
                        n.type,
                        n.student_id,
                        n.created_at,
                        un.is_read
                    FROM notifications n
                    JOIN user_notifications un ON n.id = un.notification_id
                    WHERE un.user_id = ?
                `;
                let publicPrivateParams = [userId];

                if (school_year) {
                    // Filtrer par année scolaire directement
                    publicPrivateQuery += ' AND n.school_year = ?';
                    publicPrivateParams.push(school_year);
                }

                const [publicAndPrivate] = await pool.query(publicPrivateQuery, publicPrivateParams);
                console.log('[NOTIF][parent] Privées/publiques pour parent', userId, ':', publicAndPrivate.map(n => ({ id: n.id, type: n.type, title: n.title })));
                notifications = publicAndPrivate;

                // 1b. Notifications privées envoyées à ses enfants (même si le parent n'est pas explicitement notifié)
                // Trouver les enfants du parent
                const [children] = await pool.query('SELECT id, user_id FROM students WHERE parent_email = (SELECT email FROM users WHERE id = ?)', [userId]);
                if (children.length > 0) {
                    const childUserIds = children.map(c => c.user_id);
                    // Récupérer les notifications privées envoyées à ces enfants
                    if (childUserIds.length > 0) {
                        let privateChildrenQuery = `
                            SELECT 
                                n.id,
                                n.title,
                                n.message,
                                n.event_date,
                                n.type,
                                n.student_id,
                                n.created_at,
                                un.is_read
                            FROM notifications n
                            JOIN user_notifications un ON n.id = un.notification_id
                            WHERE n.type = 'private' AND un.user_id IN (?)
                        `;
                        let privateChildrenParams = [childUserIds];

                        if (school_year) {
                            // Filtrer par année scolaire directement
                            privateChildrenQuery += ' AND n.school_year = ?';
                            privateChildrenParams.push(school_year);
                        }

                        const [privateForChildren] = await pool.query(privateChildrenQuery, privateChildrenParams);
                        console.log('[NOTIF][parent] Privées pour enfants', userId, ':', privateForChildren.map(n => ({ id: n.id, type: n.type, title: n.title })));
                        notifications = notifications.concat(privateForChildren);
                    }
                }

                // 2. Notifications de classe pour les classes de ses enfants
                if (children.length > 0) {
                    const childIds = children.map(c => c.id);
                    // Récupérer les classes des enfants pour l'année scolaire spécifiée
                    let enrollmentQuery = 'SELECT class_id FROM enrollments WHERE student_id IN (?) AND status = "active"';
                    let enrollmentParams = [childIds];

                    if (school_year) {
                        enrollmentQuery += ' AND school_year = ?';
                        enrollmentParams.push(school_year);
                    }

                    const [enrollments] = await pool.query(enrollmentQuery, enrollmentParams);
                    const classIds = enrollments.map(e => e.class_id);
                    if (classIds.length > 0) {
                        // Récupérer les notifications de classe pour ces classes
                        let classNotifsQuery = `
                            SELECT 
                                n.id,
                                n.title,
                                n.message,
                                n.event_date,
                                n.type,
                                n.class_id,
                                n.created_at,
                                NULL as is_read
                            FROM notifications n
                            WHERE n.type = 'class' AND n.class_id IN (?)
                        `;
                        let classNotifsParams = [classIds];

                        if (school_year) {
                            // Filtrer par année scolaire directement
                            classNotifsQuery += ' AND n.school_year = ?';
                            classNotifsParams.push(school_year);
                        }

                        const [classNotifs] = await pool.query(classNotifsQuery, classNotifsParams);
                        console.log('[NOTIF][parent] Classe pour parent', userId, ':', classNotifs.map(n => ({ id: n.id, type: n.type, title: n.title })));
                        notifications = notifications.concat(classNotifs);
                    }
                }
                // Trier par date de création décroissante et limiter à 10
                notifications = notifications.sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 10);
                console.log('[NOTIF][parent] Notifications finales renvoyées:', notifications.map(n => ({ id: n.id, type: n.type, title: n.title })));
                res.json(notifications);
            } else {
                // Comportement par défaut pour les autres rôles
                let defaultQuery = `
                SELECT 
                    n.id,
                    n.title,
                    n.message,
                    n.event_date,
                    n.type,
                    n.student_id,
                    n.created_at,
                    un.is_read
                FROM notifications n
                JOIN user_notifications un ON n.id = un.notification_id
                WHERE un.user_id = ?
                `;
                let defaultParams = [userId];

                if (school_year) {
                    // Filtrer par année scolaire directement
                    defaultQuery += ' AND n.school_year = ?';
                    defaultParams.push(school_year);
                }

                defaultQuery += ' ORDER BY n.created_at DESC LIMIT 10';

                const [notifs] = await pool.query(defaultQuery, defaultParams);
                res.json(notifs);
            }
        } catch (error) {
            console.error('Erreur lors de la récupération des notifications:', error);
            res.status(500).json({ message: 'Erreur serveur lors de la récupération des notifications.' });
        }
    },

    markNotificationAsRead: async(req, res) => {
        const userId = req.user.id;
        const notificationId = req.params.notification_id;
        try {
            await pool.query(
                'UPDATE user_notifications SET is_read = 1, read_at = NOW() WHERE user_id = ? AND notification_id = ? AND is_read = 0', [userId, notificationId]
            );
            res.status(200).json({ message: 'Notification marquée comme lue.' });
        } catch (error) {
            console.error('Erreur lors de la mise à jour de la notification:', error);
            res.status(500).json({ message: 'Erreur serveur.' });
        }
    },

    markAllNotificationsAsRead: async(req, res) => {
        const userId = req.user.id;
        try {
            await pool.query(
                'UPDATE user_notifications SET is_read = 1, read_at = NOW() WHERE user_id = ? AND is_read = 0', [userId]
            );
            res.status(200).json({ message: 'Toutes les notifications ont été marquées comme lues.' });
        } catch (error) {
            console.error('Erreur lors de la mise à jour des notifications:', error);
            res.status(500).json({ message: 'Erreur serveur.' });
        }
    },

    // Récupérer toutes les notifications/événements pour une année scolaire donnée
    getAllNotifications: async(req, res) => {
        try {
            const { school_year } = req.query;
            let query = `SELECT * FROM notifications`;
            const params = [];
            if (school_year) {
                // Filtrer par année scolaire directement
                query += ' WHERE school_year = ?';
                params.push(school_year);
            }
            const [notifs] = await pool.query(query, params);
            res.json(notifs);
        } catch (error) {
            console.error('Erreur lors de la récupération des notifications:', error);
            res.status(500).json({ message: 'Erreur serveur lors de la récupération des notifications.' });
        }
    }
};

module.exports = eventController;