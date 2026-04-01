const mysql = require('mysql2/promise');

async function findAfsBvdbgb() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Recherche de l\'étudiant "afs bvdbgb"...\n');

        // Rechercher par nom (différentes variantes)
        const searchTerms = ['afs bvdbgb', 'bvdbgb afs', 'afs', 'bvdbgb'];

        for (const term of searchTerms) {
            console.log(`🔍 Recherche avec le terme: "${term}"`);

            const [students] = await connection.execute(`
                SELECT s.id, s.first_name, s.last_name, c.name as class_name
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                JOIN classes c ON e.class_id = c.id
                WHERE (s.first_name LIKE ? OR s.last_name LIKE ? OR CONCAT(s.first_name, ' ', s.last_name) LIKE ?)
                AND e.status = 'active'
            `, [`%${term}%`, `%${term}%`, `%${term}%`]);

            if (students.length > 0) {
                console.log(`✅ ${students.length} étudiant(s) trouvé(s):`);
                students.forEach(student => {
                    console.log(`   - ${student.first_name} ${student.last_name} (ID: ${student.id}, Classe: ${student.class_name})`);
                });
            } else {
                console.log(`   Aucun résultat`);
            }
        }

        // Recherche plus large dans toutes les classes
        console.log(`\n🔍 Recherche dans toutes les classes...`);
        const [allStudents] = await connection.execute(`
            SELECT s.id, s.first_name, s.last_name, c.name as class_name
            FROM students s
            JOIN enrollments e ON s.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE e.status = 'active'
            ORDER BY c.name, s.first_name, s.last_name
        `);

        console.log(`📚 Tous les étudiants actifs (${allStudents.length}):`);
        allStudents.forEach(student => {
            console.log(`   - ${student.first_name} ${student.last_name} (ID: ${student.id}, Classe: ${student.class_name})`);
        });

    } catch (error) {
        console.error('❌ Erreur:', error.message);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Exécuter le test
findAfsBvdbgb();