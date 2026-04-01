const mysql = require('mysql2/promise');

async function createAfsBvdbgbStudent() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Création de l\'étudiant "afs bvdbgb" et de ses notes...\n');

        // 1. Trouver la classe "6 éme 2"
        const [classes] = await connection.execute(`
            SELECT id, name FROM classes WHERE name = '6 éme 2'
        `);

        if (classes.length === 0) {
            console.log('❌ Classe "6 éme 2" non trouvée');
            return;
        }

        const classId = classes[0].id;
        console.log(`✅ Classe "6 éme 2" trouvée (ID: ${classId})`);

        // 2. Créer l'étudiant
        const [studentResult] = await connection.execute(`
            INSERT INTO students (first_name, last_name, date_of_birth, gender, phone, address, registration_mode)
            VALUES (?, ?, ?, ?, ?, ?, 'onsite')
        `, ['afs', 'bvdbgb', '2010-01-01', 'M', '0000000000', 'Adresse test']);

        const studentId = studentResult.insertId;
        console.log(`✅ Étudiant "afs bvdbgb" créé (ID: ${studentId})`);

        // 3. Inscrire l'étudiant dans la classe
        await connection.execute(`
            INSERT INTO enrollments (student_id, class_id, status, school_year)
            VALUES (?, ?, 'active', '2024-2025')
        `, [studentId, classId]);

        console.log(`✅ Étudiant inscrit dans la classe "6 éme 2"`);

        // 4. Trouver l'ID de la matière "Français"
        const [frenchSubject] = await connection.execute(`
            SELECT id FROM subjects WHERE name LIKE '%français%' OR name LIKE '%Français%'
        `);

        if (frenchSubject.length === 0) {
            console.log('❌ Matière "Français" non trouvée');
            return;
        }

        const frenchSubjectId = frenchSubject[0].id;
        console.log(`✅ Matière "Français" trouvée (ID: ${frenchSubjectId})`);

        // 5. Trouver les IDs des sous-matières françaises
        const [subSubjects] = await connection.execute(`
            SELECT id, name FROM french_sub_subjects ORDER BY id
        `);

        console.log(`✅ ${subSubjects.length} sous-matières françaises trouvées:`);
        subSubjects.forEach(sub => {
            console.log(`   - ${sub.name} (ID: ${sub.id})`);
        });

        // 6. Créer les notes avec les sous-matières
        const notes = [
            { grade: 10.00, subSubjectId: 1, subSubjectName: 'Grammaire' },
            { grade: 10.00, subSubjectId: 2, subSubjectName: 'Orthographe' },
            { grade: 15.00, subSubjectId: 3, subSubjectName: 'Expression écrite' },
            { grade: 17.00, subSubjectId: 1, subSubjectName: 'Grammaire' },
            { grade: 12.00, subSubjectId: 2, subSubjectName: 'Orthographe' }
        ];

        console.log(`\n📝 Création des notes...`);
        for (const note of notes) {
            await connection.execute(`
                INSERT INTO grades (student_id, class_id, subject_id, sub_subject_id, grade, semester, school_year, is_published, coefficient)
                VALUES (?, ?, ?, ?, ?, '1er trimestre', '2024-2025', 1, 1)
            `, [studentId, classId, frenchSubjectId, note.subSubjectId, note.grade]);

            console.log(`   ✅ Note créée: ${note.subSubjectName} = ${note.grade}/20`);
        }

        console.log(`\n🎯 Résumé:`);
        console.log(`   - Étudiant: afs bvdbgb (ID: ${studentId})`);
        console.log(`   - Classe: 6 éme 2 (ID: ${classId})`);
        console.log(`   - ${notes.length} notes créées dans les sous-matières françaises`);
        console.log(`   - Moyenne attendue: ${(notes.reduce((sum, n) => sum + n.grade, 0) / notes.length).toFixed(2)}/20`);

        // 7. Vérifier que tout a été créé correctement
        console.log(`\n🔍 Vérification...`);
        const [verification] = await connection.execute(`
            SELECT 
                g.grade,
                fss.name as sub_subject_name,
                g.is_published
            FROM grades g
            JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE g.student_id = ?
            ORDER BY fss.name, g.grade
        `, [studentId]);

        console.log(`✅ ${verification.length} notes vérifiées:`);
        verification.forEach(note => {
            const status = note.is_published ? '✅ Publiée' : '❌ Non publiée';
            console.log(`   - ${note.sub_subject_name}: ${note.grade}/20, ${status}`);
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
createAfsBvdbgbStudent();