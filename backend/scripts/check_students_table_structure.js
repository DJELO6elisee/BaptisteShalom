const mysql = require('mysql2/promise');

async function checkStudentsTableStructure() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification de la structure de la table students...\n');

        // Vérifier la structure de la table students
        const [columns] = await connection.execute(`
            DESCRIBE students
        `);

        console.log('📋 Colonnes de la table students:');
        columns.forEach(col => {
                    console.log(`   - ${col.Field} (${col.Type}) ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Key ? `[${col.Key}]` : ''}`);
        });

        // Vérifier la structure de la table enrollments
        console.log('\n📋 Colonnes de la table enrollments:');
        const [enrollmentColumns] = await connection.execute(`
            DESCRIBE enrollments
        `);

        enrollmentColumns.forEach(col => {
            console.log(`   - ${col.Field} (${col.Type}) ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Key ? `[${col.Key}]` : ''}`);
        });

        // Vérifier la structure de la table grades
        console.log('\n📋 Colonnes de la table grades:');
        const [gradeColumns] = await connection.execute(`
            DESCRIBE grades
        `);

        gradeColumns.forEach(col => {
            console.log(`   - ${col.Field} (${col.Type}) ${col.Null === 'NO' ? 'NOT NULL' : 'NULL'} ${col.Key ? `[${col.Key}]` : ''}`);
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
checkStudentsTableStructure();