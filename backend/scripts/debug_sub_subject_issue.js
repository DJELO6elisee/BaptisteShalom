const mysql = require('mysql2/promise');

async function debugSubSubjectIssue() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Débogage du problème des sous-matières...\n');

        // 1. Vérifier les notes récentes
        const [recentGrades] = await connection.execute(`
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
        g.created_at
      FROM grades g
      LEFT JOIN subjects s ON g.subject_id = s.id
      LEFT JOIN classes c ON g.class_id = c.id
      LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
      WHERE g.subject_id = 6  -- Français
      ORDER BY g.created_at DESC
      LIMIT 10
    `);

        console.log('📊 Notes récentes de français:');
        if (recentGrades.length === 0) {
            console.log('   Aucune note de français trouvée');
        } else {
            recentGrades.forEach(grade => {
                console.log(`   ID: ${grade.id}, Note: ${grade.grade}, Classe: ${grade.class_name}, Sous-matière: ${grade.sub_subject_name || 'AUCUNE'} (ID: ${grade.sub_subject_id || 'NULL'})`);
            });
        }

        // 2. Vérifier les sous-matières disponibles
        const [subSubjects] = await connection.execute(`
      SELECT * FROM french_sub_subjects
    `);

        console.log('\n📋 Sous-matières disponibles:');
        subSubjects.forEach(sub => {
            console.log(`   ID: ${sub.id}, Nom: ${sub.name}`);
        });

        // 3. Vérifier les matières français
        const [frenchSubjects] = await connection.execute(`
      SELECT * FROM subjects WHERE LOWER(name) LIKE '%français%' OR LOWER(name) LIKE '%francais%'
    `);

        console.log('\n📚 Matières français:');
        frenchSubjects.forEach(sub => {
            console.log(`   ID: ${sub.id}, Nom: ${sub.name}`);
        });

        // 4. Vérifier les classes du premier cycle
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
            console.log(`   ID: ${classe.id}, Nom: ${classe.name}`);
        });

        // 5. Test d'insertion manuel
        if (subSubjects.length > 0 && frenchSubjects.length > 0 && firstCycleClasses.length > 0) {
            console.log('\n🧪 Test d\'insertion manuel avec sub_subject_id...');

            // Trouver un étudiant dans une classe du premier cycle
            const [students] = await connection.execute(`
        SELECT e.*, c.name as class_name
        FROM enrollments e
        JOIN students s ON e.student_id = s.id
        JOIN classes c ON e.class_id = c.id
        WHERE e.class_id IN (${firstCycleClasses.map(c => c.id).join(',')})
        AND e.status = 'active'
        LIMIT 1
      `);

            if (students.length > 0) {
                const student = students[0];
                console.log(`   Étudiant trouvé: ${student.student_id} dans ${student.class_name}`);

                // Insérer une note de test avec sub_subject_id
                const [result] = await connection.execute(`
          INSERT INTO grades (student_id, class_id, subject_id, grade, semester, academic_year, coefficient, school_year, trimester_id, sub_subject_id, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
        `, [
                    student.student_id,
                    student.class_id,
                    frenchSubjects[0].id,
                    16.5,
                    '1er trimestre',
                    '2025-2026',
                    1,
                    '2025-2026',
                    1,
                    subSubjects[0].id // FORCER le sub_subject_id
                ]);

                console.log(`   ✅ Note de test insérée avec ID: ${result.insertId}`);
                console.log(`   Sub_subject_id: ${subSubjects[0].id} (${subSubjects[0].name})`);

                // Vérifier l'insertion
                const [verifyGrade] = await connection.execute(`
          SELECT g.*, fss.name as sub_subject_name
          FROM grades g
          LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
          WHERE g.id = ?
        `, [result.insertId]);

                if (verifyGrade.length > 0) {
                    const grade = verifyGrade[0];
                    console.log(`   ✅ Vérification: sub_subject_id = ${grade.sub_subject_id}, nom = "${grade.sub_subject_name}"`);
                }

                // Supprimer la note de test
                await connection.execute(`DELETE FROM grades WHERE id = ?`, [result.insertId]);
                console.log('   🗑️ Note de test supprimée');
            } else {
                console.log('   ❌ Aucun étudiant trouvé dans les classes du premier cycle');
            }
        }

    } catch (error) {
        console.error('❌ Erreur:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

debugSubSubjectIssue();