const bcrypt = require('bcryptjs');
const pool = require('../config/database');

const ADMIN_EMAIL = 'admin@baptisteshalom.ci';
const ADMIN_PASSWORD = 'Admin123!';

async function createDefaultAdmin() {
    try {
        // Vérifier si l'admin existe déjà
        const [existingAdmin] = await pool.query(
            'SELECT * FROM users WHERE email = ? AND role = ?', [ADMIN_EMAIL, 'admin']
        );

        if (existingAdmin.length > 0) {
            console.log('L\'administrateur par défaut existe déjà.');
            process.exit(0);
        }

        // Créer le mot de passe hashé (bcryptjs, 10 rounds - comme authController)
        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        // Insérer l'administrateur (même structure que createAdmin.sql)
        await pool.query(
            `INSERT INTO users (email, first_name, last_name, contact, civilité, password, role, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
            [ADMIN_EMAIL, 'Admin', 'Principal', '+2250708022424', 'M.', hashedPassword, 'admin']
        );

        console.log('Administrateur par défaut créé avec succès !');
        console.log('Email:', ADMIN_EMAIL);
        console.log('Mot de passe:', ADMIN_PASSWORD);
        console.log('\nIMPORTANT: Changez ces identifiants après la première connexion !');

    } catch (error) {
        console.error('Erreur lors de la création de l\'administrateur:', error);
    } finally {
        // Fermer la connexion à la base de données
        await pool.end();
    }
}

// Exécuter le script
createDefaultAdmin();