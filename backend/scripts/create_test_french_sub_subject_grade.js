const mysql = require('mysql2/promise');

async function createTestFrenchSubSubjectGrade() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Création d\'une note de test pour une sous-matière française...\n');

        // Trouver un étudiant de sixième (premier cycle)
        const [sixiemeStudents] = await connection.execute(`
            SELECT s.id, s.first_name, s.last_name, c.name as class_name
            FROM students s
            JOIN enrollments e ON s.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE c.name LIKE '%6%' OR c.name LIKE '%sixième%' OR c.name LIKE '%6ème%'
            AND e.status = 'active'
            LIMIT 1
        `);

        if (sixiemeStudents.length === 0) {
            console.log('❌ Aucun étudiant de sixième trouvé');
            return;
        }

        const student = sixiemeStudents[0];
        console.log(`📚 Étudiant trouvé: ${student.first_name} ${student.last_name} (${student.class_name})`);

        // Trouver la matière Français
        const [frenchSubject] = await connection.execute(`
            SELECT id, name FROM subjects WHERE name LIKE '%français%' OR name LIKE '%Français%' LIMIT 1
        `);

        if (frenchSubject.length === 0) {
            console.log('❌ Matière Français non trouvée');
            return;
        }

        const subject = frenchSubject[0];
        console.log(`📖 Matière trouvée: ${subject.name} (ID: ${subject.id})`);

        // Trouver la classe de l'étudiant
        const [studentClass] = await connection.execute(`
            SELECT c.id, c.name FROM classes c
            JOIN enrollments e ON c.id = e.class_id
            WHERE e.student_id = ? AND e.status = 'active'
            LIMIT 1
        `, [student.id]);

        if (studentClass.length === 0) {
            console.log('❌ Classe de l\'étudiant non trouvée');
            return;
        }

        const classInfo = studentClass[0];
        console.log(`🏫 Classe trouvée: ${classInfo.name} (ID: ${classInfo.id})`);

        // Trouver une sous-matière française
        const [subSubject] = await connection.execute(`
            SELECT id, name FROM french_sub_subjects LIMIT 1
        `);

        if (subSubject.length === 0) {
            console.log('❌ Aucune sous-matière française trouvée');
            return;
        }

        const subSubjectInfo = subSubject[0];
        console.log(`📝 Sous-matière trouvée: ${subSubjectInfo.name} (ID: ${subSubjectInfo.id})`);

        // Trouver un trimestre
        const [trimester] = await connection.execute(`
            SELECT id, name FROM trimesters WHERE is_open = 1 LIMIT 1
        `);

        if (trimester.length === 0) {
            console.log('❌ Aucun trimestre ouvert trouvé');
            return;
        }

        const trimesterInfo = trimester[0];
        console.log(`📅 Trimestre trouvé: ${trimesterInfo.name} (ID: ${trimesterInfo.id})`);

        // Créer une note de test pour la sous-matière
        const testGrade = 15.5;
        const schoolYear = '2024-2025';

        const [result] = await connection.execute(`
            INSERT INTO grades (
                student_id, class_id, subject_id, grade, semester, 
                academic_year, coefficient, created_at, school_year, 
                trimester_id, created_by, sub_subject_id, is_published
            ) VALUES (?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?, ?, ?, ?)
        `, [
            student.id, classInfo.id, subject.id, testGrade, trimesterInfo.name,
            schoolYear, 1, schoolYear, trimesterInfo.id, 1, subSubjectInfo.id, 1
        ]);

        console.log(`✅ Note de test créée avec succès!`);
        console.log(`   - Étudiant: ${student.first_name} ${student.last_name}`);
        console.log(`   - Matière: ${subject.name}`);
        console.log(`   - Sous-matière: ${subSubjectInfo.name}`);
        console.log(`   - Note: ${testGrade}/20`);
        console.log(`   - Classe: ${classInfo.name}`);
        console.log(`   - Trimestre: ${trimesterInfo.name}`);

        // Maintenant tester la récupération
        console.log(`\n🔍 Test de récupération de la note créée...`);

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

        const [grades] = await connection.execute(query, [student.id, schoolYear]);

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

    } catch (error) {
        console.error('❌ Erreur:', error.message);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Exécuter le test
createTestFrenchSubSubjectGrade();