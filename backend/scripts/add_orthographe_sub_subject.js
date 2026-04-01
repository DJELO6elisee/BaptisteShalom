const mysql = require('mysql2/promise');

async function addOrthographeSubSubject() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Ajout de la sous-matière "Orthographe"...\n');

        // Vérifier si "Orthographe" existe déjà
        const [existing] = await connection.execute(`
            SELECT id, name FROM french_sub_subjects WHERE name = 'Orthographe'
        `);

        if (existing.length > 0) {
            console.log(`✅ Sous-matière "Orthographe" existe déjà (ID: ${existing[0].id})`);
            return existing[0].id;
        }

        // Créer la sous-matière "Orthographe"
        const [result] = await connection.execute(`
            INSERT INTO french_sub_subjects (name, description, created_at)
            VALUES ('Orthographe', 'Sous-matiere de francais pour l orthographe', NOW())
        `);

        const orthographeId = result.insertId;
        console.log(`✅ Sous-matière "Orthographe" créée (ID: ${orthographeId})`);

        // Vérifier toutes les sous-matières maintenant
        const [allSubSubjects] = await connection.execute(`
            SELECT id, name FROM french_sub_subjects ORDER BY id
        `);

        console.log(`\n📚 Toutes les sous-matières françaises (${allSubSubjects.length}):`);
        allSubSubjects.forEach(sub => {
            console.log(`   - ID: ${sub.id}, Nom: ${sub.name}`);
        });

        return orthographeId;

    } catch (error) {
        console.error('❌ Erreur:', error.message);
        return null;
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Exécuter le script
addOrthographeSubSubject();