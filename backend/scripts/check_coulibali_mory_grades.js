const mysql = require('mysql2/promise');

async function checkCoulibaliMoryGrades() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification des notes de Coulibali Mory (6 éme 2)...\n');

        const studentId = 62; // ID de Coulibali Mory
        const selectedSchoolYear = '2024-2025';

        // Vérifier toutes les notes de cet étudiant (sans groupement)
        const [allNotes] = await connection.execute(`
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
            AND g.school_year = ?
            ORDER BY g.created_at DESC
        `, [studentId, selectedSchoolYear]);

        console.log(`📝 Toutes les notes de Coulibali Mory (publiées et non publiées):`);
        if (allNotes.length === 0) {
            console.log('   Aucune note trouvée');
        } else {
            allNotes.forEach(note => {
                        const status = note.is_published ? '✅ Publiée' : '❌ Non publiée';
                        console.log(`   - ${note.subject_name}${note.sub_subject_name ? ` (${note.sub_subject_name})` : ''}: ${note.grade}/20, Trimestre: ${note.semester}, ${status}, Date: ${note.created_at}`);
            });
        }

        // Vérifier spécifiquement les notes de français
        const frenchNotes = allNotes.filter(g => g.subject_name && g.subject_name.toLowerCase().includes('français'));
        console.log(`\n🎯 ${frenchNotes.length} notes de français pour Coulibali Mory:`);
        frenchNotes.forEach(note => {
            const status = note.is_published ? '✅ Publiée' : '❌ Non publiée';
            console.log(`   - ${note.subject_name}${note.sub_subject_name ? ` (${note.sub_subject_name})` : ''}: ${note.grade}/20, ${status}`);
        });

        // Vérifier les notes avec sous-matières
        const subSubjectNotes = allNotes.filter(g => g.sub_subject_id);
        console.log(`\n📚 ${subSubjectNotes.length} notes avec sous-matières:`);
        subSubjectNotes.forEach(note => {
            const status = note.is_published ? '✅ Publiée' : '❌ Non publiée';
            console.log(`   - ${note.subject_name} (${note.sub_subject_name}): ${note.grade}/20, ${status}`);
        });

        // Maintenant tester la requête modifiée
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

        console.log(`\n📊 Test de la requête modifiée pour Coulibali Mory...`);
        const [grades] = await connection.execute(query, [studentId, selectedSchoolYear]);

        console.log(`✅ ${grades.length} matières/sous-matières trouvées (notes publiées uniquement):`);
        grades.forEach(grade => {
            console.log(`   - ${grade.subject_name}${grade.sub_subject_name ? ` (${grade.sub_subject_name})` : ''} - Moyenne: ${grade.moyenne}, Coeff: ${grade.coefficient}, Sub_subject_id: ${grade.sub_subject_id}`);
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
checkCoulibaliMoryGrades();