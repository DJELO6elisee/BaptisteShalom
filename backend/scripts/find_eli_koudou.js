const mysql = require('mysql2/promise');

async function findEliKoudou() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Recherche de l\'étudiant Eli Koudou...\n');

        // Trouver l'étudiant Eli Koudou
        const [students] = await connection.execute(`
            SELECT s.id, s.first_name, s.last_name, c.name as class_name
            FROM students s
            JOIN enrollments e ON s.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE s.first_name LIKE '%Eli%' AND s.last_name LIKE '%Koudou%'
            AND e.status = 'active'
        `);

        if (students.length === 0) {
            console.log('❌ Étudiant Eli Koudou non trouvé');
            return;
        }

        const student = students[0];
        console.log(`📚 Étudiant trouvé: ${student.first_name} ${student.last_name} (ID: ${student.id}, Classe: ${student.class_name})`);

        // Maintenant tester la requête modifiée avec le bon ID
        const studentId = student.id;
        const selectedSchoolYear = '2024-2025';

        const query = `
            SELECT 
                g.student_id,
                g.class_id,
                c.name as class_name,
                g.subject_id,
                s.name as subject_name,
                s.type as subject_type,
                g.semester,
                g.sub_subject_id,
                fss.name as sub_subject_name,
                CAST(SUM(g.grade * COALESCE(cs.coefficient, 1)) / SUM(COALESCE(cs.coefficient, 1)) AS DECIMAL(5,2)) as moyenne,
                COUNT(DISTINCT g.student_id) as total_eleves,
                cs.coefficient as coefficient
            FROM grades g
            JOIN subjects s ON g.subject_id = s.id
            JOIN classes c ON g.class_id = c.id
            LEFT JOIN class_subjects cs ON cs.class_id = g.class_id AND cs.subject_id = g.subject_id
            LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE g.is_published = 1 AND g.student_id = ? AND g.school_year = ?
            GROUP BY g.class_id, g.subject_id, g.semester, g.sub_subject_id 
            ORDER BY g.semester, s.name, fss.name
        `;

        console.log(`\n📊 Test de la requête modifiée avec l'ID correct (${studentId})...`);
        const [grades] = await connection.execute(query, [studentId, selectedSchoolYear]);

        console.log(`✅ ${grades.length} matières/sous-matières trouvées:`);
        grades.forEach(grade => {
                    console.log(`   - ${grade.subject_name}${grade.sub_subject_name ? ` (${grade.sub_subject_name})` : ''} - Moyenne: ${grade.moyenne}, Coeff: ${grade.coefficient}, Sub_subject_id: ${grade.sub_subject_id}`);
        });

        // Vérifier spécifiquement les sous-matières françaises
        const frenchSubSubjects = grades.filter(g => g.sub_subject_id);
        console.log(`\n🎯 ${frenchSubSubjects.length} sous-matières françaises trouvées:`);
        frenchSubSubjects.forEach(sub => {
            console.log(`   - ${sub.sub_subject_name}: ${sub.moyenne}/20`);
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
findEliKoudou();