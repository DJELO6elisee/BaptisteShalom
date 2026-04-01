const mysql = require('mysql2/promise');

async function checkFrenchSubSubjectGrades() {
    let connection;

    try {
        // Connexion à la base de données
        connection = await mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '',
            database: 'gestion_scolaire'
        });

        console.log('🔍 Vérification des notes des sous-matières françaises...\n');

        // 1. Vérifier toutes les notes de français avec sous-matières
        const [frenchGrades] = await connection.execute(`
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
                g.created_at,
                g.is_published
            FROM grades g
            LEFT JOIN subjects s ON g.subject_id = s.id
            LEFT JOIN classes c ON g.class_id = c.id
            LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            WHERE s.name LIKE '%français%' OR s.name LIKE '%Français%'
            ORDER BY g.created_at DESC
            LIMIT 20
        `);

        console.log('📊 Notes de français trouvées:');
        if (frenchGrades.length === 0) {
            console.log('   Aucune note de français trouvée');
        } else {
            frenchGrades.forEach(grade => {
                console.log(`   ID: ${grade.id}, Note: ${grade.grade}, Classe: ${grade.class_name}, Sous-matière: ${grade.sub_subject_name || 'AUCUNE'} (ID: ${grade.sub_subject_id || 'NULL'}), Publiée: ${grade.is_published}`);
            });
        }

        // 2. Vérifier les sous-matières disponibles
        const [subSubjects] = await connection.execute(`
            SELECT * FROM french_sub_subjects ORDER BY name
        `);

        console.log('\n📋 Sous-matières disponibles:');
        subSubjects.forEach(sub => {
            console.log(`   ID: ${sub.id}, Nom: ${sub.name}`);
        });

        // 3. Compter les notes par sous-matière
        const [subSubjectCounts] = await connection.execute(`
            SELECT 
                fss.name as sub_subject_name,
                COUNT(g.id) as note_count,
                AVG(g.grade) as moyenne
            FROM french_sub_subjects fss
            LEFT JOIN grades g ON fss.id = g.sub_subject_id AND g.is_published = 1
            GROUP BY fss.id, fss.name
            ORDER BY fss.name
        `);

        console.log('\n📈 Statistiques par sous-matière:');
        subSubjectCounts.forEach(stat => {
            console.log(`   ${stat.sub_subject_name}: ${stat.note_count} notes, Moyenne: ${stat.moyenne ? stat.moyenne.toFixed(2) : 'N/A'}`);
        });

        // 4. Vérifier les notes récentes avec sous-matières
        const [recentSubSubjectGrades] = await connection.execute(`
            SELECT 
                g.id,
                g.student_id,
                g.grade,
                c.name as class_name,
                fss.name as sub_subject_name,
                g.created_at
            FROM grades g
            JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
            JOIN classes c ON g.class_id = c.id
            WHERE g.is_published = 1
            ORDER BY g.created_at DESC
            LIMIT 10
        `);

        console.log('\n🆕 Notes récentes avec sous-matières:');
        if (recentSubSubjectGrades.length === 0) {
            console.log('   Aucune note avec sous-matière trouvée');
        } else {
            recentSubSubjectGrades.forEach(grade => {
                console.log(`   ID: ${grade.id}, Note: ${grade.grade}, Classe: ${grade.class_name}, Sous-matière: ${grade.sub_subject_name}, Date: ${grade.created_at}`);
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

// Exécuter le script
checkFrenchSubSubjectGrades();