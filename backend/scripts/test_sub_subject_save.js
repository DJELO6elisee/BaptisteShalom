const mysql = require('mysql2/promise');

async function testSubSubjectSave() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🧪 Test de sauvegarde des sous-matières de français...\n');

        // 1. Vérifier les sous-matières disponibles
        const [subSubjects] = await connection.execute(`
      SELECT * FROM french_sub_subjects
    `);

        console.log('📋 Sous-matières disponibles:');
        subSubjects.forEach(sub => {
            console.log(`  - ID: ${sub.id}, Nom: ${sub.name}`);
        });

        // 2. Vérifier les matières français
        const [frenchSubjects] = await connection.execute(`
      SELECT * FROM subjects WHERE LOWER(name) LIKE '%français%' OR LOWER(name) LIKE '%francais%'
    `);

        console.log('\n📚 Matières français trouvées:');
        frenchSubjects.forEach(sub => {
            console.log(`  - ID: ${sub.id}, Nom: ${sub.name}`);
        });

        // 3. Vérifier les classes du premier cycle
        const [firstCycleClasses] = await connection.execute(`
      SELECT * FROM classes WHERE 
        LOWER(name) LIKE '%6ème%' OR LOWER(name) LIKE '%5ème%' OR 
        LOWER(name) LIKE '%4ème%' OR LOWER(name) LIKE '%3ème%' OR
        LOWER(name) LIKE '%6eme%' OR LOWER(name) LIKE '%5eme%' OR 
        LOWER(name) LIKE '%4eme%' OR LOWER(name) LIKE '%3eme%' OR
        LOWER(name) LIKE '%6e%' OR LOWER(name) LIKE '%5e%' OR 
        LOWER(name) LIKE '%4e%' OR LOWER(name) LIKE '%3e%'
    `);

        console.log('\n🏫 Classes du premier cycle:');
        firstCycleClasses.forEach(classe => {
            console.log(`  - ID: ${classe.id}, Nom: ${classe.name}`);
        });

        // 4. Vérifier les notes récentes avec sub_subject_id
        const [recentGrades] = await connection.execute(`
      SELECT g.*, s.name as subject_name, c.name as class_name, fss.name as sub_subject_name
      FROM grades g
      LEFT JOIN subjects s ON g.subject_id = s.id
      LEFT JOIN classes c ON g.class_id = c.id
      LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
      ORDER BY g.created_at DESC
      LIMIT 10
    `);

        console.log('\n📊 Notes récentes:');
        recentGrades.forEach(grade => {
            console.log(`  - ID: ${grade.id}, Note: ${grade.grade}, Matière: ${grade.subject_name}, Classe: ${grade.class_name}, Sous-matière: ${grade.sub_subject_name || 'Aucune'}`);
        });

        // 4.5. Vérifier les étudiants disponibles
        const [students] = await connection.execute(`
      SELECT * FROM students LIMIT 5
    `);

        console.log('\n👥 Étudiants disponibles:');
        students.forEach(student => {
            console.log(`  - ID: ${student.id}, Nom: ${student.first_name} ${student.last_name}`);
        });

        // 5. Test d'insertion d'une note avec sous-matière
        if (subSubjects.length > 0 && frenchSubjects.length > 0 && firstCycleClasses.length > 0 && students.length > 0) {
            console.log('\n🧪 Test d\'insertion d\'une note avec sous-matière...');

            const testGrade = {
                student_id: students[0].id, // Utiliser le premier étudiant disponible
                class_id: firstCycleClasses[0].id,
                subject_id: frenchSubjects[0].id,
                grade: 15.5,
                semester: '1er trimestre',
                academic_year: '2025-2026',
                coefficient: 1,
                school_year: '2025-2026',
                trimester_id: 1,
                created_by: 199,
                sub_subject_id: subSubjects[0].id
            };

            const [result] = await connection.execute(`
        INSERT INTO grades (student_id, class_id, subject_id, grade, semester, academic_year, coefficient, school_year, trimester_id, created_by, sub_subject_id, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
      `, [
                testGrade.student_id,
                testGrade.class_id,
                testGrade.subject_id,
                testGrade.grade,
                testGrade.semester,
                testGrade.academic_year,
                testGrade.coefficient,
                testGrade.school_year,
                testGrade.trimester_id,
                testGrade.created_by,
                testGrade.sub_subject_id
            ]);

            console.log(`✅ Note de test insérée avec ID: ${result.insertId}`);
            console.log(`   Sous-matière ID: ${testGrade.sub_subject_id} (${subSubjects[0].name})`);

            // Vérifier que la note a bien été insérée avec la sous-matière
            const [verifyGrade] = await connection.execute(`
        SELECT g.*, fss.name as sub_subject_name
        FROM grades g
        LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
        WHERE g.id = ?
      `, [result.insertId]);

            if (verifyGrade.length > 0) {
                const grade = verifyGrade[0];
                console.log(`✅ Vérification: Note ID ${grade.id} avec sous-matière "${grade.sub_subject_name}" (ID: ${grade.sub_subject_id})`);
            }

            // Supprimer la note de test
            await connection.execute(`DELETE FROM grades WHERE id = ?`, [result.insertId]);
            console.log('🗑️ Note de test supprimée');
        }

    } catch (error) {
        console.error('❌ Erreur:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

testSubSubjectSave();