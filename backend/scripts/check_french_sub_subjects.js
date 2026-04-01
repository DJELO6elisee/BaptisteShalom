const mysql = require('mysql2/promise');

async function checkFrenchSubSubjects() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification des sous-matières françaises...\n');

        // Vérifier toutes les sous-matières françaises
        const [subSubjects] = await connection.execute(`
            SELECT id, name FROM french_sub_subjects ORDER BY id
        `);

        console.log(`📚 ${subSubjects.length} sous-matières françaises trouvées:`);
        subSubjects.forEach(sub => {
            console.log(`   - ID: ${sub.id}, Nom: ${sub.name}`);
        });

        // Vérifier s'il y a des notes existantes avec ces sous-matières
        const [existingGrades] = await connection.execute(`
            SELECT 
                g.id,
                g.grade,
                fss.name as sub_subject_name,
                st.first_name,
                st.last_name,
                c.name as class_name
            FROM grades g
            JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            JOIN students st ON g.student_id = st.id
            JOIN enrollments e ON st.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE g.school_year = '2024-2025'
            ORDER BY fss.name, g.grade
        `);

        if (existingGrades.length > 0) {
            console.log(`\n📝 ${existingGrades.length} notes existantes avec sous-matières françaises:`);
            existingGrades.forEach(grade => {
                console.log(`   - ${grade.first_name} ${grade.last_name} (${grade.class_name}): ${grade.sub_subject_name} = ${grade.grade}/20`);
            });
        } else {
            console.log(`\n❌ Aucune note existante avec sous-matières françaises`);
        }

    } catch (error) {
        console.error('❌ Erreur:', error.message);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Exécuter le script
checkFrenchSubSubjects();