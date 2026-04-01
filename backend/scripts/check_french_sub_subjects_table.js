const mysql = require('mysql2/promise');

async function checkFrenchSubSubjectsTable() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification de la structure de la table french_sub_subjects...\n');

        // Vérifier la structure de la table
        const [columns] = await connection.execute(`
            DESCRIBE french_sub_subjects
        `);

        console.log('📋 Colonnes de la table french_sub_subjects:');
        columns.forEach(col => {
                    console.log(`   - ${col.Field} (${col.Type}) ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Key ? `[${col.Key}]` : ''}`);
        });

        // Vérifier les données existantes
        const [data] = await connection.execute(`
            SELECT * FROM french_sub_subjects
        `);

        console.log(`\n📚 Données existantes (${data.length}):`);
        data.forEach(row => {
            console.log(`   - ID: ${row.id}, Nom: ${row.name}`);
        });

    } catch (error) {
        console.error('❌ Erreur:', error.message);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Exécuter le script
checkFrenchSubSubjectsTable();