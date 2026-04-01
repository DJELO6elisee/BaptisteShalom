const mysql = require('mysql2/promise');

async function checkStudentsWithGrades() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification des étudiants avec des notes...\n');

        // Trouver des étudiants avec des notes
        const [studentsWithGrades] = await connection.execute(`
            SELECT DISTINCT 
                g.student_id,
                s.first_name,
                s.last_name,
                c.name as class_name,
                COUNT(g.id) as note_count
            FROM grades g
            JOIN students s ON g.student_id = s.id
            JOIN classes c ON g.class_id = c.id
            WHERE g.is_published = 1
            GROUP BY g.student_id, s.first_name, s.last_name, c.name
            ORDER BY note_count DESC
            LIMIT 10
        `);

        console.log('📊 Étudiants avec des notes:');
        studentsWithGrades.forEach(student => {
            console.log(`   ID: ${student.student_id}, Nom: ${student.first_name} ${student.last_name}, Classe: ${student.class_name}, Notes: ${student.note_count}`);
        });

        if (studentsWithGrades.length > 0) {
            const testStudentId = studentsWithGrades[0].student_id;
            console.log(`\n🎯 Test avec l'étudiant ID: ${testStudentId}`);

            // Tester la requête modifiée avec cet étudiant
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
                WHERE g.is_published = 1 AND g.student_id = ? AND g.school_year = '2025-2026'
                GROUP BY g.class_id, g.subject_id, g.semester, g.sub_subject_id 
                ORDER BY g.semester, s.name, fss.name
            `;

            const [grades] = await connection.execute(query, [testStudentId]);

            console.log(`✅ ${grades.length} matières/sous-matières trouvées pour cet étudiant:`);
            grades.forEach(grade => {
                        console.log(`   - ${grade.subject_name}${grade.sub_subject_name ? ` (${grade.sub_subject_name})` : ''} - Moyenne: ${grade.moyenne}, Coeff: ${grade.coefficient}`);
            });

            // Vérifier spécifiquement les sous-matières françaises
            const frenchSubSubjects = grades.filter(g => g.sub_subject_id);
            console.log(`\n🎯 ${frenchSubSubjects.length} sous-matières françaises trouvées:`);
            frenchSubSubjects.forEach(sub => {
                console.log(`   - ${sub.sub_subject_name}: ${sub.moyenne}/20`);
            });
        }

    } catch (error) {
        console.error('❌ Erreur:', error.message);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Exécuter le test
checkStudentsWithGrades();