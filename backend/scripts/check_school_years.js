const mysql = require('mysql2/promise');

async function checkSchoolYears() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification des années scolaires dans les notes...\n');

        // Vérifier les années scolaires utilisées dans les notes
        const [schoolYears] = await connection.execute(`
            SELECT 
                school_year,
                COUNT(*) as note_count
            FROM grades 
            WHERE is_published = 1
            GROUP BY school_year
            ORDER BY note_count DESC
        `);

        console.log('📊 Années scolaires dans les notes:');
        schoolYears.forEach(year => {
            console.log(`   ${year.school_year}: ${year.note_count} notes`);
        });

        if (schoolYears.length > 0) {
            const currentSchoolYear = schoolYears[0].school_year;
            console.log(`\n🎯 Test avec l'année scolaire: ${currentSchoolYear}`);

            // Tester avec l'année scolaire correcte
            const testStudentId = 38; // L'étudiant avec le plus de notes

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

            const [grades] = await connection.execute(query, [testStudentId, currentSchoolYear]);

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

            // Vérifier les matières françaises principales
            const frenchMainSubjects = grades.filter(g => 
                g.subject_name.toLowerCase().includes('français') && !g.sub_subject_id
            );
            console.log(`\n📚 ${frenchMainSubjects.length} matières françaises principales trouvées:`);
            frenchMainSubjects.forEach(sub => {
                console.log(`   - ${sub.subject_name}: ${sub.moyenne}/20`);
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

// Exécuter le test
checkSchoolYears();