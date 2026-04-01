const jwt = require('jsonwebtoken');
const pool = require('../config/database');

const auth = (req, res, next) => {
    try {
        // Essayer plusieurs méthodes pour récupérer le header Authorization
        const authHeader = req.headers.authorization || req.headers.Authorization || req.get('Authorization');
        console.log('Authorization header:', authHeader);
        console.log('JWT_SECRET présent:', !!process.env.JWT_SECRET);

        if (!authHeader) {
            console.log('Aucun header Authorization trouvé');
            return res.status(401).json({ message: 'Token d\'accès manquant' });
        }

        // Extraire le token (supporter "Bearer token" et juste "token")
        const token = authHeader.startsWith('Bearer ') 
            ? authHeader.replace('Bearer ', '') 
            : authHeader;
        
        if (!token) {
            console.log('Token vide après extraction');
            return res.status(401).json({ message: 'Token d\'accès manquant' });
        }

        // Utiliser le même secret que lors de la génération du token
        const jwtSecret = process.env.JWT_SECRET || 'votre_secret_jwt';
        
        try {
            const decoded = jwt.verify(token, jwtSecret);
            req.user = decoded;
            console.log('Decoded JWT (req.user):', req.user);
            next();
        } catch (jwtError) {
            console.error('Erreur de vérification JWT:', jwtError);
            
            // Messages d'erreur plus spécifiques
            if (jwtError.name === 'TokenExpiredError') {
                return res.status(401).json({ 
                    message: 'Session expirée, veuillez vous reconnecter.',
                    code: 'TOKEN_EXPIRED'
                });
            }
            
            if (jwtError.name === 'JsonWebTokenError') {
                return res.status(401).json({ 
                    message: 'Token invalide.',
                    code: 'TOKEN_INVALID'
                });
            }
            
            throw jwtError; // Relancer pour être capturé par le catch externe
        }
    } catch (error) {
        console.error('Erreur auth middleware:', error);
        res.status(401).json({ message: 'Veuillez vous authentifier' });
    }
};

const checkRole = (roles) => {
    return (req, res, next) => {
        console.log('[checkRole]', {
            userId: req.user && req.user.id,
            userRole: req.user && req.user.role,
            requestedStudentId: req.params && req.params.id
        });
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Accès non autorisé' });
        }
        next();
    };
};

// Middleware pour vérifier le statut des professeurs
const checkTeacherStatus = async(req, res, next) => {
    try {
        // Vérifier si l'utilisateur est un professeur
        if (req.user.role !== 'teacher') {
            return next(); // Si ce n'est pas un professeur, continuer
        }

        // Vérifier le statut du professeur dans la base de données
        const [teacher] = await pool.query(
            'SELECT status FROM teachers WHERE user_id = ?', [req.user.id]
        );

        if (teacher.length === 0) {
            return res.status(404).json({ message: 'Professeur non trouvé' });
        }

        if (teacher[0].status === 'inactive') {
            return res.status(403).json({
                message: 'Votre compte a été désactivé. Veuillez contacter l\'administration.'
            });
        }

        next();
    } catch (error) {
        console.error('Erreur lors de la vérification du statut du professeur:', error);
        res.status(500).json({ message: 'Erreur serveur lors de la vérification du statut' });
    }
};

module.exports = { auth, checkRole, checkTeacherStatus };