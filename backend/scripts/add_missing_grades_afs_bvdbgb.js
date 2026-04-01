const mysql = require('mysql2/promise');

async function addMissingGradesAfsBvdbgb() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Ajout des notes manquantes pour afs bvdbgb...\n');

        // Trouver l'étudiant afs bvdbgb
        const [students] = await connection.execute(`
            SELECT s.id, s.first_name, s.last_name, c.name as class_name
            FROM students s
            JOIN enrollments e ON s.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE s.first_name = 'afs' AND s.last_name = 'bvdbgb'
            AND e.status = 'active'
        `);

        if (students.length === 0) {
            console.log('❌ Étudiant afs bvdbgb non trouvé');
            return;
        }

        const student = students[0];
        console.log(`✅ Étudiant trouvé: ${student.first_name} ${student.last_name} (ID: ${student.id}, Classe: ${student.class_name})`);

        // Trouver l'ID de la matière "Français"
        const [frenchSubject] = await connection.execute(`
            SELECT id FROM subjects WHERE name LIKE '%français%' OR name LIKE '%Français%'
        `);

        if (frenchSubject.length === 0) {
            console.log('❌ Matière "Français" non trouvée');
            return;
        }

        const frenchSubjectId = frenchSubject[0].id;
        console.log(`✅ Matière "Français" trouvée (ID: ${frenchSubjectId})`);

        // Trouver l'ID de la classe
        const [classes] = await connection.execute(`
            SELECT id FROM classes WHERE name = '6 éme 2'
        `);

        const classId = classes[0].id;

        // Vérifier les notes existantes
        const [existingGrades] = await connection.execute(`
            SELECT 
                g.grade,
                fss.name as sub_subject_name,
                fss.id as sub_subject_id
            FROM grades g
            JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE g.student_id = ?
            ORDER BY fss.name
        `, [student.id]);

        console.log(`\n📝 Notes existantes (${existingGrades.length}):`);
        existingGrades.forEach(grade => {
            console.log(`   - ${grade.sub_subject_name}: ${grade.grade}/20`);
        });

        // Ajouter les notes manquantes selon l'interface (10, 10, 15, 17, 12)
        const notesToAdd = [
            { grade: 15.00, subSubjectId: 2, subSubjectName: 'Expression écrite' }, // 15 pour Expression écrite
            { grade: 17.00, subSubjectId: 1, subSubjectName: 'Grammaire' }, // 17 pour Grammaire
            { grade: 12.00, subSubjectId: 8, subSubjectName: 'Orthographe' } // 12 pour Orthographe
        ];

        console.log(`\n📝 Ajout des notes manquantes...`);
        for (const note of notesToAdd) {
            // Vérifier si la note existe déjà
            const existing = existingGrades.find(g => g.sub_subject_id === note.subSubjectId);
            if (existing) {
                console.log(`   ⚠️ Note déjà existante: ${note.subSubjectName} = ${existing.grade}/20`);
                continue;
            }

            await connection.execute(`
                INSERT INTO grades (student_id, class_id, subject_id, sub_subject_id, grade, semester, school_year, is_published, coefficient)
                VALUES (?, ?, ?, ?, ?, '1er trimestre', '2024-2025', 1, 1)
            `, [student.id, classId, frenchSubjectId, note.subSubjectId, note.grade]);

            console.log(`   ✅ Note ajoutée: ${note.subSubjectName} = ${note.grade}/20`);
        }

        // Vérifier toutes les notes finales
        console.log(`\n🔍 Vérification finale de toutes les notes...`);
        const [finalGrades] = await connection.execute(`
            SELECT 
                g.grade,
                fss.name as sub_subject_name,
                g.is_published
            FROM grades g
            JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE g.student_id = ?
            ORDER BY fss.name, g.grade
        `, [student.id]);

        console.log(`✅ ${finalGrades.length} notes finales:`);
        finalGrades.forEach(grade => {
            const status = grade.is_published ? '✅ Publiée' : '❌ Non publiée';
            console.log(`   - ${grade.sub_subject_name}: ${grade.grade}/20, ${status}`);
        });

        // Calculer la moyenne
        const total = finalGrades.reduce((sum, grade) => sum + grade.grade, 0);
        const average = total / finalGrades.length;
        console.log(`\n📊 Moyenne calculée: ${average.toFixed(2)}/20`);

    } catch (error) {
        console.error('❌ Erreur:', error.message);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Exécuter le script
addMissingGradesAfsBvdbgb();