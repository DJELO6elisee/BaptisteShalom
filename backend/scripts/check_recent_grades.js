const mysql = require('mysql2/promise');

async function checkRecentGrades() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification des notes récentes...\n');

        // Vérifier les notes récentes avec les valeurs que nous voyons dans l'interface
        const targetGrades = [10.00, 15.00, 17.00, 12.00];

        for (const grade of targetGrades) {
            console.log(`🔍 Recherche des notes de ${grade}/20...`);

            const [notes] = await connection.execute(`
                SELECT 
                    g.id,
                    g.grade,
                    g.semester,
                    g.sub_subject_id,
                    s.name as subject_name,
                    fss.name as sub_subject_name,
                    g.created_at,
                    g.is_published,
                    st.first_name,
                    st.last_name,
                    c.name as class_name
                FROM grades g
                JOIN subjects s ON g.subject_id = s.id
                JOIN students st ON g.student_id = st.id
                JOIN enrollments e ON st.id = e.student_id
                JOIN classes c ON e.class_id = c.id
                LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
                WHERE g.grade = ?
                AND g.school_year = '2024-2025'
                ORDER BY g.created_at DESC
            `, [grade]);

            if (notes.length > 0) {
                console.log(`   ✅ ${notes.length} note(s) de ${grade}/20 trouvée(s):`);
                notes.forEach(note => {
                            const status = note.is_published ? '✅ Publiée' : '❌ Non publiée';
                            console.log(`      - ${note.first_name} ${note.last_name} (${note.class_name}): ${note.subject_name}${note.sub_subject_name ? ` (${note.sub_subject_name})` : ''}, ${status}`);
                });
            } else {
                console.log(`   Aucune note de ${grade}/20 trouvée`);
            }
        }

        // Vérifier toutes les notes récentes (dernières 10)
        console.log(`\n🔍 Les 10 notes les plus récentes:`);
        const [recentNotes] = await connection.execute(`
            SELECT 
                g.id,
                g.grade,
                g.semester,
                g.sub_subject_id,
                s.name as subject_name,
                fss.name as sub_subject_name,
                g.created_at,
                g.is_published,
                st.first_name,
                st.last_name,
                c.name as class_name
            FROM grades g
            JOIN subjects s ON g.subject_id = s.id
            JOIN students st ON g.student_id = st.id
            JOIN enrollments e ON st.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE g.school_year = '2024-2025'
            ORDER BY g.created_at DESC
            LIMIT 10
        `);

        if (recentNotes.length > 0) {
            recentNotes.forEach(note => {
                const status = note.is_published ? '✅ Publiée' : '❌ Non publiée';
                console.log(`   - ${note.first_name} ${note.last_name} (${note.class_name}): ${note.subject_name}${note.sub_subject_name ? ` (${note.sub_subject_name})` : ''} = ${note.grade}/20, ${status}, ${note.created_at}`);
            });
        }

        // Vérifier s'il y a des notes avec sous-matières françaises
        console.log(`\n🔍 Toutes les notes avec sous-matières françaises:`);
        const [frenchSubSubjectNotes] = await connection.execute(`
            SELECT 
                g.id,
                g.grade,
                g.semester,
                g.sub_subject_id,
                s.name as subject_name,
                fss.name as sub_subject_name,
                g.created_at,
                g.is_published,
                st.first_name,
                st.last_name,
                c.name as class_name
            FROM grades g
            JOIN subjects s ON g.subject_id = s.id
            JOIN students st ON g.student_id = st.id
            JOIN enrollments e ON st.id = e.student_id
            JOIN classes c ON e.class_id = c.id
            JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE g.school_year = '2024-2025'
            ORDER BY g.created_at DESC
        `);

        if (frenchSubSubjectNotes.length > 0) {
            console.log(`✅ ${frenchSubSubjectNotes.length} notes avec sous-matières françaises trouvées:`);
            frenchSubSubjectNotes.forEach(note => {
                const status = note.is_published ? '✅ Publiée' : '❌ Non publiée';
                console.log(`   - ${note.first_name} ${note.last_name} (${note.class_name}): ${note.sub_subject_name} = ${note.grade}/20, ${status}`);
            });
        } else {
            console.log(`❌ Aucune note avec sous-matières françaises trouvée`);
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
checkRecentGrades();