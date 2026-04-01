const pool = require('../config/database');

// Configuration VAPID temporaire (sans web-push pour éviter l'erreur)
const vapidKeys = {
    publicKey: 'BPeqCNA95bi6yRtbdalZh_JmnfIDUFG0b83r-BkEE9JIwWEtJOdPvJvkl9s60EfEnaCz6NmvLyVfVVPcEOUSM-8',
    privateKey: 'fYQtKQGnbSksB6cL2is56tuj_Qq5x87IF-aYOW_30EE'
};

console.log('✅ Push controller loaded successfully');

const pushController = {
    // S'abonner aux notifications push
    subscribe: async(req, res) => {
        const { subscription } = req.body;
        const userId = req.user.id;

        if (!subscription) {
            return res.status(400).json({ message: 'Subscription object is required' });
        }

        try {
            // Vérifier si l'utilisateur a déjà une subscription
            const [existing] = await pool.query(
                'SELECT id FROM push_subscriptions WHERE user_id = ?', [userId]
            );

            if (existing.length > 0) {
                // Mettre à jour la subscription existante
                await pool.query(
                    'UPDATE push_subscriptions SET subscription_data = ?, updated_at = NOW() WHERE user_id = ?', [JSON.stringify(subscription), userId]
                );
            } else {
                // Créer une nouvelle subscription
                await pool.query(
                    'INSERT INTO push_subscriptions (user_id, subscription_data, created_at, updated_at) VALUES (?, ?, NOW(), NOW())', [userId, JSON.stringify(subscription)]
                );
            }

            res.status(200).json({ message: 'Subscription saved successfully' });
        } catch (error) {
            console.error('Error saving push subscription:', error);
            res.status(500).json({ message: 'Error saving subscription' });
        }
    },

    // Se désabonner des notifications push
    unsubscribe: async(req, res) => {
        const userId = req.user.id;

        try {
            await pool.query(
                'DELETE FROM push_subscriptions WHERE user_id = ?', [userId]
            );

            res.status(200).json({ message: 'Unsubscribed successfully' });
        } catch (error) {
            console.error('Error unsubscribing:', error);
            res.status(500).json({ message: 'Error unsubscribing' });
        }
    },

    // Envoyer une notification push
    sendNotification: async(req, res) => {
        const { userId, title, body, data } = req.body;
        const senderId = req.user.id;

        if (!userId || !title || !body) {
            return res.status(400).json({ message: 'userId, title, and body are required' });
        }

        try {
            // Récupérer la subscription de l'utilisateur
            const [subscriptions] = await pool.query(
                'SELECT subscription_data FROM push_subscriptions WHERE user_id = ?', [userId]
            );

            if (subscriptions.length === 0) {
                return res.status(404).json({ message: 'User not subscribed to push notifications' });
            }

            // Pour l'instant, on simule l'envoi de notification
            console.log('📤 Simulating push notification:', { userId, title, body });

            res.status(200).json({
                message: 'Notification queued successfully',
                note: 'Push notifications will be implemented once web-push is properly configured'
            });
        } catch (error) {
            console.error('Error sending push notification:', error);
            res.status(500).json({ message: 'Error sending notification' });
        }
    },

    // Envoyer une notification à tous les utilisateurs
    sendNotificationToAll: async(req, res) => {
        const { title, body, data } = req.body;
        const senderId = req.user.id;

        if (!title || !body) {
            return res.status(400).json({ message: 'title and body are required' });
        }

        try {
            // Récupérer toutes les subscriptions
            const [subscriptions] = await pool.query(
                'SELECT user_id, subscription_data FROM push_subscriptions'
            );

            console.log('📤 Simulating bulk push notification:', { title, body, count: subscriptions.length });

            res.status(200).json({
                message: 'Notifications queued successfully',
                count: subscriptions.length,
                note: 'Push notifications will be implemented once web-push is properly configured'
            });
        } catch (error) {
            console.error('Error sending notifications to all:', error);
            res.status(500).json({ message: 'Error sending notifications' });
        }
    }
};

module.exports = pushController;