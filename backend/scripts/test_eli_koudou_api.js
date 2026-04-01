const mysql = require('mysql2/promise');

async function testEliKoudouAPI() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Test de l\'API avec Eli Koudou (qui a une note de sous-matière française)...\n');

        const studentId = 34; // ID d'Eli Koudou
        const selectedSchoolYear = '2024-2025';

        // Simuler la requête exacte de l'API getStudentGrades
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

        console.log(`📊 Exécution de la requête API pour Eli Koudou...`);
        const [grades] = await connection.execute(query, [studentId, selectedSchoolYear]);

        console.log(`✅ ${grades.length} matières/sous-matières trouvées:`);
        grades.forEach(grade => {
                    console.log(`   - ${grade.subject_name}${grade.sub_subject_name ? ` (${grade.sub_subject_name})` : ''} - Moyenne: ${grade.moyenne}, Coeff: ${grade.coefficient}, Sub_subject_id: ${grade.sub_subject_id}`);
        });

        // Vérifier spécifiquement les sous-matières françaises
        const frenchSubSubjects = grades.filter(g => g.sub_subject_id);
        console.log(`\n🎯 ${frenchSubSubjects.length} sous-matières françaises trouvées:`);
        frenchSubSubjects.forEach(sub => {
            console.log(`   - ${sub.sub_subject_name}: ${sub.moyenne}/20`);
        });

        // Vérifier la matière française principale
        const frenchMain = grades.filter(g => g.subject_name.toLowerCase().includes('français') && !g.sub_subject_id);
        console.log(`\n📚 ${frenchMain.length} matière française principale trouvée:`);
        frenchMain.forEach(sub => {
            console.log(`   - ${sub.subject_name}: ${sub.moyenne}/20`);
        });

        // Simuler le traitement côté backend
        console.log(`\n🔄 Simulation du traitement backend...`);
        const gradesWithDetails = [];
        
        for (const grade of grades) {
            const isFrench = grade.subject_name.toLowerCase().includes('français');
            
            if (isFrench && grade.sub_subject_id) {
                // C'est une sous-matière française
                console.log(`✅ Traitement sous-matière française: ${grade.sub_subject_name}`);
                
                gradesWithDetails.push({
                    ...grade,
                    subject_name: grade.sub_subject_name, // Utiliser le nom de la sous-matière
                    moyenne: grade.moyenne,
                    coefficient: 1, // Coefficient de 1 pour chaque sous-matière
                    is_sub_subject: true,
                    parent_subject: grade.subject_name
                });
            } else if (isFrench && !grade.sub_subject_id) {
                // C'est la matière française principale (sans sous-matière)
                console.log(`✅ Traitement matière française principale: ${grade.subject_name}`);
                
                gradesWithDetails.push({
                    ...grade,
                    subject_name: grade.subject_name,
                    moyenne: grade.moyenne,
                    coefficient: grade.coefficient,
                    is_sub_subject: false
                });
            } else {
                // Matière normale (sans sous-matières)
                gradesWithDetails.push({
                    ...grade,
                    moyenne: parseFloat(grade.moyenne) || 0,
                    coefficient: grade.coefficient,
                    is_sub_subject: false
                });
            }
        }

        console.log(`\n📋 Résultat final pour le frontend (${gradesWithDetails.length} éléments):`);
        gradesWithDetails.forEach(grade => {
            const type = grade.is_sub_subject ? 'SOUS-MATIÈRE' : 'MATIÈRE';
            console.log(`   - [${type}] ${grade.subject_name}: ${grade.moyenne}/20, Coeff: ${grade.coefficient}`);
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
testEliKoudouAPI();