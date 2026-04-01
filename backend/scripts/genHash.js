/**
 * Génère un hash bcrypt pour le mot de passe Admin (même algo que authController).
 * Usage: node scripts/genHash.js
 * Copiez le hash dans createAdmin.sql si vous insérez l'admin en SQL.
 */
const bcrypt = require('bcryptjs');

const password = 'Admin123!';

async function main() {
  const hash = await bcrypt.hash(password, 10);
  console.log('Mot de passe:', password);
  console.log('Hash (à mettre dans createAdmin.sql):');
  console.log(hash);
}

main().catch(console.error);
