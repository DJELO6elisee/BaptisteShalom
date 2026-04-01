const mysql = require('mysql2/promise');

async function findBvdbgbAfs() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Recherche de l\'étudiant bvdbgb afs...\n');

        // Trouver l'étudiant bvdbgb afs
        const [students] = await connection.execute(`
            SELECT s.id, s.first_name, s.last_name, c.name as class_name
            FROM students s
            JOIN enrollments e ON s.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE (s.first_name LIKE '%bvdbgb%' OR s.last_name LIKE '%afs%' OR s.first_name LIKE '%afs%' OR s.last_name LIKE '%bvdbgb%')
            AND e.status = 'active'
        `);

        if (students.length === 0) {
            console.log('❌ Étudiant bvdbgb afs non trouvé, recherche plus large...');

            // Recherche plus large
            const [allStudents] = await connection.execute(`
                SELECT s.id, s.first_name, s.last_name, c.name as class_name
                FROM students s
                JOIN enrollments e ON s.id = e.student_id
                JOIN classes c ON e.class_id = c.id
                WHERE e.status = 'active'
                AND (c.name LIKE '%6%' OR c.name LIKE '%sixième%' OR c.name LIKE '%6ème%')
                ORDER BY s.first_name, s.last_name
                LIMIT 10
            `);

            console.log('📚 Étudiants de sixième trouvés:');
            allStudents.forEach(student => {
                console.log(`   - ${student.first_name} ${student.last_name} (ID: ${student.id}, Classe: ${student.class_name})`);
            });

            if (allStudents.length > 0) {
                const student = allStudents[0];
                console.log(`\n🎯 Test avec le premier étudiant: ${student.first_name} ${student.last_name}`);
                await testStudentGrades(connection, student.id, student.first_name, student.last_name);
            }
            return;
        }

        const student = students[0];
        console.log(`📚 Étudiant trouvé: ${student.first_name} ${student.last_name} (ID: ${student.id}, Classe: ${student.class_name})`);

        // Tester avec cet étudiant
        await testStudentGrades(connection, student.id, student.first_name, student.last_name);

    } catch (error) {
        console.error('❌ Erreur:', error.message);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

async function testStudentGrades(connection, studentId, firstName, lastName) {
    try {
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

        console.log(`\n📊 Test de la requête modifiée pour ${firstName} ${lastName} (ID: ${studentId})...`);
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

        // Vérifier les matières françaises principales
        const frenchMainSubjects = grades.filter(g => 
            g.subject_name.toLowerCase().includes('français') && !g.sub_subject_id
        );
        console.log(`\n📚 ${frenchMainSubjects.length} matières françaises principales trouvées:`);
        frenchMainSubjects.forEach(sub => {
            console.log(`   - ${sub.subject_name}: ${sub.moyenne}/20`);
        });

        // Vérifier toutes les notes de cet étudiant (sans groupement)
        const [allNotes] = await connection.execute(`
            SELECT 
                g.id,
                g.grade,
                g.semester,
                g.sub_subject_id,
                s.name as subject_name,
                fss.name as sub_subject_name,
                g.created_at
            FROM grades g
            LEFT JOIN subjects s ON g.subject_id = s.id
            LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE g.student_id = ? 
            AND g.is_published = 1
            AND g.school_year = ?
            ORDER BY g.created_at DESC
        `, [studentId, selectedSchoolYear]);

        console.log(`\n📝 Toutes les notes de ${firstName} ${lastName}:`);
        allNotes.forEach(note => {
            console.log(`   - ${note.subject_name}${note.sub_subject_name ? ` (${note.sub_subject_name})` : ''}: ${note.grade}/20, Trimestre: ${note.semester}, Date: ${note.created_at}`);
        });

    } catch (error) {
        console.error('❌ Erreur lors du test:', error.message);
    }
}

// Exécuter le test
findBvdbgbAfs();