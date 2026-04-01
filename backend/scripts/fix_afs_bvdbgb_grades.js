const mysql = require('mysql2/promise');

async function fixAfsBvdbgbGrades() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Correction des notes pour afs bvdbgb...\n');

        // Trouver l'étudiant afs bvdbgb
        const [students] = await connection.execute(`
            SELECT s.id, s.first_name, s.last_name, c.name as class_name
            FROM students s
            JOIN enrollments e ON s.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE s.first_name = 'afs' AND s.last_name = 'bvdbgb'
            AND e.status = 'active'
        `);

        const student = students[0];
        console.log(`✅ Étudiant: ${student.first_name} ${student.last_name} (ID: ${student.id})`);

        // Supprimer toutes les notes existantes pour recommencer
        await connection.execute(`
            DELETE FROM grades WHERE student_id = ? AND sub_subject_id IS NOT NULL
        `, [student.id]);

        console.log(`✅ Anciennes notes supprimées`);

        // Trouver l'ID de la matière "Français" et de la classe
        const [frenchSubject] = await connection.execute(`
            SELECT id FROM subjects WHERE name LIKE '%français%' OR name LIKE '%Français%'
        `);
        const [classes] = await connection.execute(`
            SELECT id FROM classes WHERE name = '6 éme 2'
        `);

        const frenchSubjectId = frenchSubject[0].id;
        const classId = classes[0].id;

        // Créer les 5 notes exactes comme dans l'interface (10, 10, 15, 17, 12)
        const notesToCreate = [
            { grade: 10.00, subSubjectId: 1, subSubjectName: 'Grammaire' },
            { grade: 10.00, subSubjectId: 8, subSubjectName: 'Orthographe' },
            { grade: 15.00, subSubjectId: 2, subSubjectName: 'Expression écrite' },
            { grade: 17.00, subSubjectId: 1, subSubjectName: 'Grammaire' },
            { grade: 12.00, subSubjectId: 8, subSubjectName: 'Orthographe' }
        ];

        console.log(`\n📝 Création des 5 notes...`);
        for (const note of notesToCreate) {
            await connection.execute(`
                INSERT INTO grades (student_id, class_id, subject_id, sub_subject_id, grade, semester, school_year, is_published, coefficient)
                VALUES (?, ?, ?, ?, ?, '1er trimestre', '2024-2025', 1, 1)
            `, [student.id, classId, frenchSubjectId, note.subSubjectId, note.grade]);

            console.log(`   ✅ Note créée: ${note.subSubjectName} = ${note.grade}/20`);
        }

        // Vérifier toutes les notes finales
        console.log(`\n🔍 Vérification finale...`);
        const [finalGrades] = await connection.execute(`
            SELECT 
                g.grade,
                fss.name as sub_subject_name,
                g.is_published
            FROM grades g
            JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE g.student_id = ?
            ORDER BY g.created_at
        `, [student.id]);

        console.log(`✅ ${finalGrades.length} notes finales:`);
        finalGrades.forEach((grade, index) => {
            const status = grade.is_published ? '✅ Publiée' : '❌ Non publiée';
            console.log(`   ${index + 1}. ${grade.sub_subject_name}: ${grade.grade}/20, ${status}`);
        });

        // Calculer la moyenne correctement
        const total = finalGrades.reduce((sum, grade) => sum + parseFloat(grade.grade), 0);
        const average = total / finalGrades.length;
        console.log(`\n📊 Moyenne calculée: ${average.toFixed(2)}/20`);

        // Tester l'API avec cet étudiant
        console.log(`\n🔍 Test de l'API getStudentGrades...`);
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

        const [apiResults] = await connection.execute(query, [student.id, '2024-2025']);

        console.log(`✅ ${apiResults.length} résultats de l'API:`);
        apiResults.forEach(result => {
                    console.log(`   - ${result.subject_name}${result.sub_subject_name ? ` (${result.sub_subject_name})` : ''} - Moyenne: ${result.moyenne}, Coeff: ${result.coefficient}, Sub_subject_id: ${result.sub_subject_id}`);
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
fixAfsBvdbgbGrades();