const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const emailService = require('../services/emailService');

const authController = {
    // Inscription
    register: async(req, res) => {
        const { email, password, role } = req.body;
        try {
            // Vérifier si l'utilisateur existe déjà
            const [existingUser] = await pool.query(
                'SELECT * FROM users WHERE email = ?', [email]
            );
            if (existingUser.length > 0) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Cet email est déjà utilisé'
                });
            }

            // Hasher le mot de passe
            const hashedPassword = await bcrypt.hash(password, 10);

            // Créer l'utilisateur
            const [result] = await pool.query(
                'INSERT INTO users (email, password, role) VALUES (?, ?, ?)', [email, hashedPassword, role]
            );

            res.status(201).json({
                status: 'success',
                message: 'Inscription réussie'
            });
        } catch (error) {
            console.error('Erreur lors de l\'inscription:', error);
            res.status(500).json({
                status: 'error',
                message: 'Erreur lors de l\'inscription'
            });
        }
    },

    // Inscription d'administrateur (réservé aux secrétaires et admins)
    registerAdmin: async(req, res) => {
        const { first_name, last_name, email, password, role, contact, civilité } = req.body;

        // Vérifier que le rôle est autorisé - inclure tous les rôles administratifs
        const allowedRoles = [
            'secretary', 'admin', 'éducateur', 'comptable',
            'directeur_etudes', 'directeur_general', 'censeur',
            'proviseur', 'principal', 'econome'
        ];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                status: 'error',
                message: `Rôle non autorisé. Rôles autorisés: ${allowedRoles.join(', ')}`
            });
        }

        try {
            // Vérifier si l'utilisateur existe déjà
            const [existingUser] = await pool.query(
                'SELECT * FROM users WHERE email = ?', [email]
            );
            if (existingUser.length > 0) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Cet email est déjà utilisé'
                });
            }

            // Hasher le mot de passe
            const hashedPassword = await bcrypt.hash(password, 10);

            // Créer l'utilisateur
            const [result] = await pool.query(
                'INSERT INTO users (email, password, role, first_name, last_name, contact, civilité) VALUES (?, ?, ?, ?, ?, ?, ?)', [email, hashedPassword, role, first_name, last_name, contact, civilité]
            );

            // Envoyer l'email avec les informations de connexion
            const emailResult = await emailService.sendAdminCredentials({
                email,
                first_name,
                last_name,
                password, // Mot de passe en clair pour l'email
                role,
                contact,
                civilité
            });

            if (emailResult.success) {
                res.status(201).json({
                    status: 'success',
                    message: 'Administrateur inscrit avec succès ! Un email avec les identifiants a été envoyé.',
                    data: {
                        id: result.insertId,
                        email,
                        role,
                        first_name,
                        last_name
                    }
                });
            } else {
                // L'utilisateur est créé mais l'email a échoué
                res.status(201).json({
                    status: 'success',
                    message: 'Administrateur inscrit avec succès mais échec de l\'envoi de l\'email',
                    warning: 'Veuillez communiquer manuellement les identifiants',
                    data: {
                        id: result.insertId,
                        email,
                        role,
                        first_name,
                        last_name,
                        password // Inclure le mot de passe pour communication manuelle
                    }
                });
            }
        } catch (error) {
            console.error('Erreur lors de l\'inscription de l\'administrateur:', error);
            res.status(500).json({
                status: 'error',
                message: 'Erreur lors de l\'inscription de l\'administrateur'
            });
        }
    },

    // Connexion
    login: async(req, res) => {
        const { email, password } = req.body;
        try {
            // Vérifier si l'utilisateur existe
            const [users] = await pool.query(
                'SELECT * FROM users WHERE email = ?', [email]
            );

            if (users.length === 0) {
                return res.status(401).json({
                    status: 'error',
                    message: 'Email ou mot de passe incorrect'
                });
            }

            const user = users[0];

            // Vérifier le mot de passe
            const isValidPassword = await bcrypt.compare(password, user.password);
            if (!isValidPassword) {
                return res.status(401).json({
                    status: 'error',
                    message: 'Email ou mot de passe incorrect'
                });
            }

            // Générer le token JWT
            const token = jwt.sign({
                    id: user.id,
                    email: user.email,
                    role: user.role
                },
                process.env.JWT_SECRET || 'votre_secret_jwt', { expiresIn: '24h' }
            );

            res.json({
                status: 'success',
                message: 'Connexion réussie',
                data: {
                    token,
                    user: {
                        id: user.id,
                        email: user.email,
                        role: user.role,
                        first_name: user.first_name,
                        last_name: user.last_name,
                        contact: user.contact,
                        civilité: user.civilité
                    }
                }
            });
        } catch (error) {
            console.error('Erreur de connexion:', error);
            res.status(500).json({
                status: 'error',
                message: 'Erreur lors de la connexion'
            });
        }
    },

    // Obtenir le profil de l'utilisateur
    getProfile: async(req, res) => {
        try {
            const userId = req.user.id;
            console.log('[getProfile] Début - Utilisateur ID:', userId);

            const [user] = await pool.query(
                'SELECT id, email, role FROM users WHERE id = ?', [userId]
            );
            console.log('[getProfile] Utilisateur trouvé:', user[0]);

            if (user.length === 0) {
                console.log('[getProfile] Utilisateur non trouvé');
                return res.status(404).json({ message: 'Utilisateur non trouvé' });
            }

            let profileData = {};
            let role = user[0].role;
            console.log('[getProfile] Rôle de l\'utilisateur:', role);

            if (role === 'student') {
                console.log('[getProfile] Recherche étudiant pour user_id:', userId);

                // D'abord, récupérer l'étudiant sans condition d'inscription
                const [studentBasic] = await pool.query(
                    'SELECT * FROM students WHERE user_id = ?', [userId]
                );
                console.log('[getProfile] Étudiant de base trouvé:', studentBasic);

                if (studentBasic.length > 0) {
                    // Ensuite, récupérer l'inscription active si elle existe
                    const [enrollment] = await pool.query(
                        'SELECT class_id FROM enrollments WHERE student_id = ? AND school_year = ? AND status = ?', [studentBasic[0].id, '2024-2025', 'active']
                    );
                    console.log('[getProfile] Inscription trouvée:', enrollment);

                    const studentData = {
                        ...studentBasic[0],
                        class_id: enrollment.length > 0 ? enrollment[0].class_id : null
                    };

                    profileData = { student: studentData };
                    console.log('[getProfile] Données étudiant finales:', studentData);
                } else {
                    console.log('[getProfile] AUCUN ÉTUDIANT TROUVÉ pour user_id', userId);
                }
            } else if (role === 'teacher') {
                const [teacher] = await pool.query(
                    'SELECT * FROM teachers WHERE user_id = ?', [userId]
                );
                console.log('[getProfile] Professeur trouvé pour user_id', userId, ':', teacher);

                if (teacher.length > 0) {
                    profileData = { teacher: teacher[0] };
                    console.log('[getProfile] Données professeur ajoutées au profil:', teacher[0]);
                } else {
                    console.log('[getProfile] AUCUN PROFESSEUR TROUVÉ pour user_id', userId);
                }
            }

            const response = {...user[0], ...profileData };
            console.log('[getProfile] Réponse finale:', response);
            res.json(response);
        } catch (error) {
            console.error('[getProfile] Erreur:', error);
            res.status(500).json({ message: error.message });
        }
    },

    // Vérifier le token
    verifyToken: async(req, res) => {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader) {
                return res.status(401).json({
                    status: 'error',
                    message: 'Token manquant'
                });
            }

            const token = authHeader.split(' ')[1];
            if (!token) {
                return res.status(401).json({
                    status: 'error',
                    message: 'Token manquant'
                });
            }

            const decoded = jwt.verify(token, process.env.JWT_SECRET || 'votre_secret_jwt');

            // Vérifier si l'utilisateur existe toujours
            const [users] = await pool.query(
                'SELECT id, email, role FROM users WHERE id = ?', [decoded.id]
            );

            if (users.length === 0) {
                return res.status(401).json({
                    status: 'error',
                    message: 'Utilisateur non trouvé'
                });
            }

            res.json({
                status: 'success',
                data: {
                    user: users[0]
                }
            });
        } catch (error) {
            if (error.name === 'JsonWebTokenError') {
                return res.status(401).json({
                    status: 'error',
                    message: 'Token invalide'
                });
            }
            if (error.name === 'TokenExpiredError') {
                return res.status(401).json({
                    status: 'error',
                    message: 'Token expiré'
                });
            }
            res.status(500).json({
                status: 'error',
                message: 'Erreur lors de la vérification du token'
            });
        }
    },

    // Changer le mot de passe
    changePassword: async(req, res) => {
        const { currentPassword, newPassword } = req.body;
        const userId = req.user.id;

        try {
            // Vérifier l'ancien mot de passe
            const [users] = await pool.query(
                'SELECT password FROM users WHERE id = ?', [userId]
            );

            if (users.length === 0) {
                return res.status(404).json({
                    status: 'error',
                    message: 'Utilisateur non trouvé'
                });
            }

            const isValidPassword = await bcrypt.compare(currentPassword, users[0].password);
            if (!isValidPassword) {
                return res.status(401).json({
                    status: 'error',
                    message: 'Mot de passe actuel incorrect'
                });
            }

            // Hasher le nouveau mot de passe
            const hashedPassword = await bcrypt.hash(newPassword, 10);

            // Mettre à jour le mot de passe
            await pool.query(
                'UPDATE users SET password = ? WHERE id = ?', [hashedPassword, userId]
            );

            res.json({
                status: 'success',
                message: 'Mot de passe modifié avec succès'
            });
        } catch (error) {
            console.error('Erreur lors du changement de mot de passe:', error);
            res.status(500).json({
                status: 'error',
                message: 'Erreur lors du changement de mot de passe'
            });
        }
    },

    // Connexion avec code et nom (étudiant ou professeur)
    loginWithCode: async(req, res) => {
        const { code, name } = req.body;
        try {
            console.log('Tentative de connexion avec code:', code, 'et nom:', name);
            // Vérifier si c'est un étudiant
            const [students] = await pool.query(
                'SELECT u.id, u.email, u.role, s.first_name, s.last_name FROM students s JOIN users u ON s.user_id = u.id WHERE s.student_code = ? AND (s.last_name = ? OR s.first_name = ?)', [code, name, name]
            );
            console.log('Résultat recherche étudiant:', students);
            if (students.length > 0) {
                const user = students[0];
                const token = jwt.sign({ id: user.id, email: user.email, role: 'student' }, process.env.JWT_SECRET || 'votre_secret_jwt', { expiresIn: '24h' });
                console.log('Connexion étudiant, token:', token);
                return res.json({
                    status: 'success',
                    message: 'Connexion réussie',
                    data: {
                        token,
                        user: { id: user.id, email: user.email, role: 'student', name: user.first_name + ' ' + user.last_name }
                    }
                });
            }
            // Vérifier si c'est un professeur
            const [teachers] = await pool.query(
                'SELECT u.id, u.email, u.role, t.first_name, t.last_name FROM teachers t JOIN users u ON t.user_id = u.id WHERE t.code = ? AND (t.last_name = ? OR t.first_name = ?)', [code, name, name]
            );
            console.log('Résultat recherche professeur:', teachers);
            if (teachers.length > 0) {
                const user = teachers[0];
                const token = jwt.sign({ id: user.id, email: user.email, role: 'teacher' }, process.env.JWT_SECRET || 'votre_secret_jwt', { expiresIn: '24h' });
                console.log('Connexion professeur, token:', token, 'user:', user);
                return res.json({
                    status: 'success',
                    message: 'Connexion réussie',
                    data: {
                        token,
                        user: { id: user.id, email: user.email, role: 'teacher', name: user.first_name + ' ' + user.last_name }
                    }
                });
            }
            console.log('Aucun étudiant ou professeur trouvé pour ce code/nom');
            return res.status(401).json({ status: 'error', message: 'Code ou nom incorrect' });
        } catch (error) {
            console.error('Erreur de connexion (code):', error);
            res.status(500).json({ status: 'error', message: 'Erreur lors de la connexion' });
        }
    },

    // Connexion parent avec matricule (registration_number) et nom du parent
    loginParentWithCode: async(req, res) => {
        const { matricule, name } = req.body;
        try {
            console.log('Tentative de connexion parent avec matricule:', matricule, 'et nom:', name);
            
            // Vérifier si le matricule et le nom du parent correspondent à un élève
            // On cherche par registration_number (matricule) et on vérifie que le nom du parent correspond
            const [students] = await pool.query(
                `SELECT u.id, u.email, u.role, u.first_name, u.last_name, 
                        s.parent_first_name, s.parent_last_name, s.parent_code, 
                        s.parent_email, s.registration_number, s.id as student_id, 
                        s.first_name as student_first_name, s.last_name as student_last_name
                 FROM students s 
                 LEFT JOIN users u ON s.parent_email = u.email 
                 WHERE s.registration_number = ? 
                 AND (
                     LOWER(TRIM(s.parent_first_name)) = LOWER(TRIM(?)) 
                     OR LOWER(TRIM(s.parent_last_name)) = LOWER(TRIM(?))
                     OR LOWER(CONCAT(TRIM(s.parent_first_name), ' ', TRIM(s.parent_last_name))) = LOWER(TRIM(?))
                 )`,
                [matricule, name, name, name]
            );
            
            console.log('Résultat recherche parent:', students);
            
            if (students.length > 0) {
                const student = students[0];
                
                // Si l'utilisateur parent n'existe pas encore, on le crée
                let user;
                if (!student.id || !student.email) {
                    // Créer un utilisateur parent si nécessaire
                    const parentEmail = student.parent_email || `parent_${student.registration_number}@trayebernard-college.com`;
                    const hashedPassword = await bcrypt.hash(student.parent_code || student.registration_number, 10);
                    
                    const [userResult] = await pool.query(
                        'INSERT INTO users (email, password, role, first_name, last_name) VALUES (?, ?, ?, ?, ?)',
                        [parentEmail, hashedPassword, 'parent', student.parent_first_name, student.parent_last_name]
                    );
                    
                    // Mettre à jour l'étudiant avec le user_id du parent
                    await pool.query(
                        'UPDATE students SET parent_email = ? WHERE id = ?',
                        [parentEmail, student.student_id]
                    );
                    
                    user = {
                        id: userResult.insertId,
                        email: parentEmail,
                        role: 'parent',
                        first_name: student.parent_first_name,
                        last_name: student.parent_last_name
                    };
                } else {
                    user = {
                        id: student.id,
                        email: student.email,
                        role: student.role || 'parent',
                        first_name: student.first_name || student.parent_first_name,
                        last_name: student.last_name || student.parent_last_name
                    };
                }
                
                // Générer un token parent
                const token = jwt.sign(
                    { 
                        id: user.id, 
                        email: user.email, 
                        role: 'parent',
                        student_id: student.student_id,
                        registration_number: student.registration_number
                    }, 
                    process.env.JWT_SECRET || 'votre_secret_jwt', 
                    { expiresIn: '24h' }
                );
                
                return res.json({
                    status: 'success',
                    message: 'Connexion parent réussie',
                    data: {
                        token,
                        user: {
                            id: user.id,
                            email: user.email,
                            role: 'parent',
                            first_name: user.first_name,
                            last_name: user.last_name,
                            name: `${user.first_name || ''} ${user.last_name || ''}`.trim(),
                            student_id: student.student_id,
                            student_name: `${student.student_first_name || ''} ${student.student_last_name || ''}`.trim(),
                            registration_number: student.registration_number
                        }
                    }
                });
            }
            
            return res.status(401).json({ 
                status: 'error', 
                message: 'Matricule ou nom du parent incorrect' 
            });
        } catch (error) {
            console.error('Erreur de connexion parent (matricule):', error);
            res.status(500).json({ 
                status: 'error', 
                message: 'Erreur lors de la connexion parent',
                error: error.message 
            });
        }
    },

    // Obtenir la liste des administrateurs
    getAdmins: async(req, res) => {
        try {
            const [admins] = await pool.query(`
                SELECT id, email, first_name, last_name, contact, civilité, role, created_at 
                FROM users 
                WHERE role IN ('admin', 'secretary', 'éducateur', 'comptable', 'directeur_etudes', 'directeur_general', 'censeur', 'proviseur', 'principal', 'econome')
                ORDER BY created_at DESC
            `);

            res.json({
                status: 'success',
                data: admins
            });
        } catch (error) {
            console.error('Erreur lors de la récupération des administrateurs:', error);
            res.status(500).json({
                status: 'error',
                message: 'Erreur lors de la récupération des administrateurs'
            });
        }
    },

    // Modifier un administrateur
    updateAdmin: async(req, res) => {
        const { id } = req.params;
        const { first_name, last_name, email, role, contact, civilité } = req.body;

        try {
            // Vérifier que l'utilisateur existe
            const [existingUser] = await pool.query(
                'SELECT * FROM users WHERE id = ? AND role IN (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [id, 'admin', 'secretary', 'éducateur', 'comptable', 'directeur_etudes', 'directeur_general', 'censeur', 'proviseur', 'principal', 'econome']
            );

            if (existingUser.length === 0) {
                return res.status(404).json({
                    status: 'error',
                    message: 'Administrateur non trouvé'
                });
            }

            // Vérifier que le rôle est autorisé
            const allowedRoles = ['secretary', 'admin', 'éducateur', 'comptable', 'directeur_etudes', 'directeur_general', 'censeur', 'proviseur', 'principal', 'econome'];
            if (!allowedRoles.includes(role)) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Rôle non autorisé'
                });
            }

            // Vérifier si l'email est déjà utilisé par un autre utilisateur
            const [emailCheck] = await pool.query(
                'SELECT id FROM users WHERE email = ? AND id != ?', [email, id]
            );

            if (emailCheck.length > 0) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Cet email est déjà utilisé'
                });
            }

            // Mettre à jour l'administrateur
            await pool.query(
                'UPDATE users SET first_name = ?, last_name = ?, email = ?, role = ?, contact = ?, civilité = ? WHERE id = ?', [first_name, last_name, email, role, contact, civilité, id]
            );

            res.json({
                status: 'success',
                message: 'Administrateur modifié avec succès'
            });
        } catch (error) {
            console.error('Erreur lors de la modification:', error);
            res.status(500).json({
                status: 'error',
                message: 'Erreur lors de la modification'
            });
        }
    },

    // Supprimer un administrateur
    deleteAdmin: async(req, res) => {
        const { id } = req.params;

        try {
            // Vérifier que l'utilisateur existe
            const [existingUser] = await pool.query(
                'SELECT * FROM users WHERE id = ? AND role IN (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [id, 'admin', 'secretary', 'éducateur', 'comptable', 'directeur_etudes', 'directeur_general', 'censeur', 'proviseur', 'principal', 'econome']
            );

            if (existingUser.length === 0) {
                return res.status(404).json({
                    status: 'error',
                    message: 'Administrateur non trouvé'
                });
            }

            // Empêcher la suppression de son propre compte
            if (parseInt(id) === req.user.id) {
                return res.status(400).json({
                    status: 'error',
                    message: 'Vous ne pouvez pas supprimer votre propre compte'
                });
            }

            // Supprimer l'administrateur
            await pool.query('DELETE FROM users WHERE id = ?', [id]);

            res.json({
                status: 'success',
                message: 'Administrateur supprimé avec succès'
            });
        } catch (error) {
            console.error('Erreur lors de la suppression:', error);
            res.status(500).json({
                status: 'error',
                message: 'Erreur lors de la suppression'
            });
        }
    },

    // Récupérer tous les utilisateurs (pour l'historique)
    getUsers: async(req, res) => {
        try {
            // Récupérer tous les utilisateurs avec des rôles administratifs
            const [users] = await pool.query(
                'SELECT id, first_name, last_name, email, contact, role, civilité, created_at FROM users WHERE role IN (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ORDER BY created_at DESC', ['admin', 'secretary', 'éducateur', 'comptable', 'directeur_etudes', 'directeur_general', 'censeur', 'proviseur', 'principal', 'econome']
            );

            res.json(users);
        } catch (error) {
            console.error('Erreur lors de la récupération des utilisateurs:', error);
            res.status(500).json({
                status: 'error',
                message: 'Erreur lors de la récupération des utilisateurs'
            });
        }
    }
};

module.exports = authController;