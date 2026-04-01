/**
 * Met à jour le mot de passe de l'admin (ou crée l'admin si absent).
 * À exécuter sur le serveur : node scripts/updateAdminPassword.js
 * Utilise la même config DB que le backend (.env).
 */
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

const ADMIN_EMAIL = 'admin@baptisteshalom.ci';
const ADMIN_PASSWORD = 'Admin123!';

async function main() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'isegroup_gestionscolaire',
    waitForConnections: true,
    connectionLimit: 10,
  });

  try {
    const [rows] = await pool.query('SELECT id, email, password FROM users WHERE email = ?', [ADMIN_EMAIL]);

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

    if (rows.length === 0) {
      await pool.query(
        `INSERT INTO users (email, first_name, last_name, contact, civilité, password, role)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [ADMIN_EMAIL, 'Admin', 'Principal', '+2250708022424', 'M.', hashedPassword, 'admin']
      );
      console.log('Admin créé avec succès.');
    } else {
      await pool.query('UPDATE users SET password = ? WHERE email = ?', [hashedPassword, ADMIN_EMAIL]);
      console.log('Mot de passe admin mis à jour.');
    }

    // Vérifier que le hash fonctionne
    const ok = await bcrypt.compare(ADMIN_PASSWORD, hashedPassword);
    if (!ok) {
      console.error('Erreur: vérification du hash échouée.');
      process.exit(1);
    }

    console.log('Email:', ADMIN_EMAIL);
    console.log('Mot de passe:', ADMIN_PASSWORD);
    console.log('Vous pouvez maintenant vous connecter sur https://baptisteshalom.ci');
  } catch (err) {
    console.error('Erreur:', err.message);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

main();
