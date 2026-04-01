const mysql = require('mysql2/promise');

async function testFrenchSubSubjectsRetrieval() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Test de récupération des sous-matières françaises...\n');

        // Simuler la requête modifiée du contrôleur
        const studentId = 1; // ID d'un étudiant de test
        const selectedSchoolYear = '2025-2026';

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

        console.log('📊 Exécution de la requête modifiée...');
        const [grades] = await connection.execute(query, [studentId, selectedSchoolYear]);

        console.log(`✅ ${grades.length} matières/sous-matières trouvées:`);
        grades.forEach(grade => {
                    console.log(`   - ${grade.subject_name}${grade.sub_subject_name ? ` (${grade.sub_subject_name})` : ''} - Moyenne: ${grade.moyenne}, Coeff: ${grade.coefficient}`);
        });

        // Vérifier spécifiquement les sous-matières françaises
        const frenchSubSubjects = grades.filter(g => g.sub_subject_id);
        console.log(`\n🎯 ${frenchSubSubjects.length} sous-matières françaises trouvées:`);
        frenchSubSubjects.forEach(sub => {
            console.log(`   - ${sub.sub_subject_name}: ${sub.moyenne}/20`);
        });

        // Vérifier les matières françaises principales
        const frenchMainSubjects = grades.filter(g => 
            g.subject_name.toLowerCase().includes('français') && !g.sub_subject_id
        );
        console.log(`\n📚 ${frenchMainSubjects.length} matières françaises principales trouvées:`);
        frenchMainSubjects.forEach(sub => {
            console.log(`   - ${sub.subject_name}: ${sub.moyenne}/20`);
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
testFrenchSubSubjectsRetrieval();