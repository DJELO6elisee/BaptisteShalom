const mysql = require('mysql2/promise');

async function check6eme2Students() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification de tous les étudiants de 6 éme 2...\n');

        // Trouver tous les étudiants de 6 éme 2
        const [students] = await connection.execute(`
            SELECT s.id, s.first_name, s.last_name, c.name as class_name
            FROM students s
            JOIN enrollments e ON s.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE c.name = '6 éme 2'
            AND e.status = 'active'
        `);

        console.log(`📚 ${students.length} étudiants trouvés dans 6 éme 2:`);
        students.forEach(student => {
            console.log(`   - ${student.first_name} ${student.last_name} (ID: ${student.id})`);
        });

        // Vérifier les notes de chaque étudiant
        for (const student of students) {
            console.log(`\n🔍 Vérification des notes de ${student.first_name} ${student.last_name} (ID: ${student.id})...`);

            const [notes] = await connection.execute(`
                SELECT 
                    g.id,
                    g.grade,
                    g.semester,
                    g.sub_subject_id,
                    s.name as subject_name,
                    fss.name as sub_subject_name,
                    g.created_at,
                    g.is_published
                FROM grades g
                LEFT JOIN subjects s ON g.subject_id = s.id
                LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
                WHERE g.student_id = ? 
                AND g.school_year = '2024-2025'
                ORDER BY g.created_at DESC
            `, [student.id]);

            if (notes.length === 0) {
                console.log(`   Aucune note trouvée`);
                continue;
            }

            console.log(`   📝 ${notes.length} notes trouvées:`);
            notes.forEach(note => {
                        const status = note.is_published ? '✅' : '❌';
                        console.log(`      - ${note.subject_name}${note.sub_subject_name ? ` (${note.sub_subject_name})` : ''}: ${note.grade}/20, ${status}`);
            });

            // Vérifier les notes de français avec sous-matières
            const frenchSubSubjectNotes = notes.filter(note => 
                note.subject_name && 
                note.subject_name.toLowerCase().includes('français') && 
                note.sub_subject_id
            );

            if (frenchSubSubjectNotes.length > 0) {
                console.log(`   🎯 ${frenchSubSubjectNotes.length} notes de français avec sous-matières:`);
                frenchSubSubjectNotes.forEach(note => {
                    const status = note.is_published ? '✅ Publiée' : '❌ Non publiée';
                    console.log(`      - ${note.sub_subject_name}: ${note.grade}/20, ${status}`);
                });
            }
        }

        // Vérifier s'il y a des notes de français avec sous-matières dans toute la classe 6 éme 2
        console.log(`\n🔍 Recherche de toutes les notes de français avec sous-matières dans 6 éme 2...`);
        
        const [classFrenchSubSubjectNotes] = await connection.execute(`
            SELECT 
                g.id,
                g.student_id,
                g.grade,
                g.semester,
                g.sub_subject_id,
                s.name as subject_name,
                fss.name as sub_subject_name,
                g.created_at,
                g.is_published,
                st.first_name,
                st.last_name
            FROM grades g
            JOIN subjects s ON g.subject_id = s.id
            JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            JOIN students st ON g.student_id = st.id
            JOIN enrollments e ON st.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            WHERE c.name = '6 éme 2'
            AND s.name LIKE '%français%'
            AND g.school_year = '2024-2025'
            ORDER BY g.created_at DESC
        `);

        if (classFrenchSubSubjectNotes.length > 0) {
            console.log(`✅ ${classFrenchSubSubjectNotes.length} notes de français avec sous-matières trouvées dans 6 éme 2:`);
            classFrenchSubSubjectNotes.forEach(note => {
                const status = note.is_published ? '✅ Publiée' : '❌ Non publiée';
                console.log(`   - ${note.first_name} ${note.last_name}: ${note.sub_subject_name} = ${note.grade}/20, ${status}`);
            });
        } else {
            console.log(`❌ Aucune note de français avec sous-matières trouvée dans 6 éme 2`);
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
check6eme2Students();