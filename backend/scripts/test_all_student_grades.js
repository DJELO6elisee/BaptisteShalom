const mysql = require('mysql2/promise');

async function testAllStudentGrades() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Test de l\'API getAllStudentGrades...\n');

        // Simuler la requête de l'API getAllStudentGrades
        const studentId = 1; // ID d'un étudiant de test
        const selectedSchoolYear = '2024-2025';

        console.log(`📊 Test pour l'étudiant ${studentId}, année scolaire: ${selectedSchoolYear}`);

        const query = `
            SELECT 
                g.id,
                g.student_id,
                g.class_id,
                g.subject_id,
                s.name as subject_name,
                s.type as subject_type,
                g.grade,
                g.semester,
                g.academic_year,
                g.coefficient,
                g.created_at,
                g.is_published,
                g.sub_subject_id,
                fss.name as sub_subject_name,
                t.first_name as teacher_first_name,
                t.last_name as teacher_last_name,
                cs.coefficient as class_subject_coefficient
            FROM grades g
            JOIN subjects s ON g.subject_id = s.id
            LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            LEFT JOIN class_subjects cs ON cs.class_id = g.class_id AND cs.subject_id = g.subject_id
            LEFT JOIN schedules sch ON g.class_id = sch.class_id AND g.subject_id = sch.subject_id AND g.school_year = sch.school_year
            LEFT JOIN teachers t ON sch.teacher_id = t.id
            WHERE g.student_id = ? AND g.school_year = ?
            ORDER BY g.semester, s.name, fss.name, g.created_at
        `;

        console.log('📋 Exécution de la requête...');
        const [grades] = await connection.execute(query, [studentId, selectedSchoolYear]);

        console.log(`✅ ${grades.length} notes trouvées:`);

        if (grades.length === 0) {
            console.log('❌ Aucune note trouvée pour cet étudiant et cette année scolaire');

            // Vérifier s'il y a des notes pour cet étudiant dans d'autres années
            const [allGrades] = await connection.execute(`
                SELECT DISTINCT school_year, semester, COUNT(*) as count
                FROM grades 
                WHERE student_id = ?
                GROUP BY school_year, semester
                ORDER BY school_year, semester
            `, [studentId]);

            if (allGrades.length > 0) {
                console.log('\n📚 Notes trouvées pour cet étudiant dans d\'autres années:');
                allGrades.forEach(grade => {
                    console.log(`   - ${grade.school_year} - ${grade.semester}: ${grade.count} notes`);
                });
            } else {
                console.log('❌ Aucune note trouvée pour cet étudiant dans aucune année');
            }

            // Vérifier s'il y a des étudiants avec des notes
            const [studentsWithGrades] = await connection.execute(`
                SELECT DISTINCT g.student_id, st.first_name, st.last_name, g.school_year, COUNT(*) as count
                FROM grades g
                JOIN students st ON g.student_id = st.id
                GROUP BY g.student_id, st.first_name, st.last_name, g.school_year
                ORDER BY g.school_year DESC, count DESC
                LIMIT 5
            `);

            if (studentsWithGrades.length > 0) {
                console.log('\n👥 Étudiants avec des notes (exemples):');
                studentsWithGrades.forEach(student => {
                    console.log(`   - ${student.first_name} ${student.last_name} (ID: ${student.student_id}) - ${student.school_year}: ${student.count} notes`);
                });
            }

            return;
        }

        // Afficher les notes trouvées
        grades.forEach((grade, index) => {
            console.log(`\n📝 Note ${index + 1}:`);
            console.log(`   ID: ${grade.id}`);
            console.log(`   Étudiant: ${grade.student_id}`);
            console.log(`   Matière: ${grade.subject_name} (${grade.subject_type})`);
            console.log(`   Note: ${grade.grade}/20`);
            console.log(`   Coefficient: ${grade.coefficient}`);
            console.log(`   Trimestre: ${grade.semester}`);
            console.log(`   Année: ${grade.academic_year}`);
            console.log(`   Sous-matière: ${grade.sub_subject_name || 'Aucune'}`);
            console.log(`   Enseignant: ${grade.teacher_first_name || 'N/A'} ${grade.teacher_last_name || 'N/A'}`);
            console.log(`   Publiée: ${grade.is_published ? 'Oui' : 'Non'}`);
            console.log(`   Date: ${grade.created_at}`);
        });

        // Grouper par matière pour tester la logique frontend
        console.log('\n📊 Groupement par matière:');
        const notesBySubject = {};
        grades.forEach(grade => {
            const subjectId = grade.subject_id;
            if (!notesBySubject[subjectId]) {
                notesBySubject[subjectId] = {
                    subject_name: grade.subject_name,
                    subject_type: grade.subject_type,
                    notes: []
                };
            }
            notesBySubject[subjectId].notes.push({
                id: grade.id,
                grade: grade.grade,
                coefficient: grade.coefficient,
                sub_subject_name: grade.sub_subject_name,
                is_published: grade.is_published
            });
        });

        Object.entries(notesBySubject).forEach(([subjectId, subject]) => {
            console.log(`\n📚 ${subject.subject_name} (${subject.subject_type}):`);
            subject.notes.forEach(note => {
                console.log(`   - ${note.sub_subject_name || 'Note générale'}: ${note.grade}/20 (coeff: ${note.coefficient}) ${note.is_published ? '✅' : '⏳'}`);
            });
        });

    } catch (error) {
        console.error('❌ Erreur lors du test:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Exécuter le test
testAllStudentGrades();