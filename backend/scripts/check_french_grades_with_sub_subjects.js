const mysql = require('mysql2/promise');

async function checkFrenchGradesWithSubSubjects() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification des notes de français avec sous-matières...\n');

        // Vérifier toutes les notes de français récentes
        const [frenchGrades] = await connection.execute(`
            SELECT 
                g.id,
                g.student_id,
                g.class_id,
                g.grade,
                g.semester,
                g.subject_id,
                g.sub_subject_id,
                s.name as subject_name,
                c.name as class_name,
                fss.name as sub_subject_name,
                g.created_at,
                g.is_published,
                g.school_year
            FROM grades g
            LEFT JOIN subjects s ON g.subject_id = s.id
            LEFT JOIN classes c ON g.class_id = c.id
            LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE (s.name LIKE '%français%' OR s.name LIKE '%Français%')
            AND g.is_published = 1
            ORDER BY g.created_at DESC
            LIMIT 20
        `);

        console.log('📊 Notes de français récentes:');
        if (frenchGrades.length === 0) {
            console.log('   Aucune note de français trouvée');
        } else {
            frenchGrades.forEach(grade => {
                console.log(`   ID: ${grade.id}, Note: ${grade.grade}, Classe: ${grade.class_name}, Sous-matière: ${grade.sub_subject_name || 'AUCUNE'} (ID: ${grade.sub_subject_id || 'NULL'}), Date: ${grade.created_at}`);
            });
        }

        // Vérifier spécifiquement les notes avec sous-matières
        const [gradesWithSubSubjects] = await connection.execute(`
            SELECT 
                g.id,
                g.student_id,
                g.grade,
                c.name as class_name,
                fss.name as sub_subject_name,
                g.created_at
            FROM grades g
            JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            JOIN classes c ON g.class_id = c.id
            WHERE g.is_published = 1
            ORDER BY g.created_at DESC
            LIMIT 10
        `);

        console.log('\n🎯 Notes avec sous-matières:');
        if (gradesWithSubSubjects.length === 0) {
            console.log('   Aucune note avec sous-matière trouvée');
        } else {
            gradesWithSubSubjects.forEach(grade => {
                console.log(`   ID: ${grade.id}, Note: ${grade.grade}, Classe: ${grade.class_name}, Sous-matière: ${grade.sub_subject_name}, Date: ${grade.created_at}`);
            });
        }

        // Vérifier les sous-matières disponibles
        const [subSubjects] = await connection.execute(`
            SELECT * FROM french_sub_subjects ORDER BY name
        `);

        console.log('\n📋 Sous-matières disponibles:');
        subSubjects.forEach(sub => {
            console.log(`   ID: ${sub.id}, Nom: ${sub.name}`);
        });

        // Tester avec un étudiant spécifique qui devrait avoir des notes
        console.log('\n🔍 Test avec un étudiant de sixième...');

        const [sixiemeStudent] = await connection.execute(`
            SELECT s.id, s.first_name, s.last_name, c.name as class_name
            FROM students s
            JOIN enrollments e ON s.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE (c.name LIKE '%6%' OR c.name LIKE '%sixième%' OR c.name LIKE '%6ème%')
            AND e.status = 'active'
            LIMIT 1
        `);

        if (sixiemeStudent.length > 0) {
            const student = sixiemeStudent[0];
            console.log(`📚 Étudiant trouvé: ${student.first_name} ${student.last_name} (${student.class_name})`);

            // Vérifier les notes de cet étudiant
            const [studentGrades] = await connection.execute(`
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
                AND g.school_year = '2024-2025'
                ORDER BY g.created_at DESC
            `, [student.id]);

            console.log(`\n📊 Notes de ${student.first_name} ${student.last_name}:`);
            studentGrades.forEach(grade => {
                        console.log(`   - ${grade.subject_name}${grade.sub_subject_name ? ` (${grade.sub_subject_name})` : ''}: ${grade.grade}/20, Trimestre: ${grade.semester}`);
            });

            // Vérifier spécifiquement les notes de français
            const frenchNotes = studentGrades.filter(g => g.subject_name && g.subject_name.toLowerCase().includes('français'));
            console.log(`\n🎯 ${frenchNotes.length} notes de français pour cet étudiant:`);
            frenchNotes.forEach(note => {
                console.log(`   - ${note.subject_name}${note.sub_subject_name ? ` (${note.sub_subject_name})` : ''}: ${note.grade}/20`);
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

// Exécuter le script
checkFrenchGradesWithSubSubjects();