const axios = require('axios');

async function testAddGradeWithSubSubject() {
    console.log('🧪 Test d\'ajout de note avec sous-matière via API...\n');

    try {
        // 1. D'abord, récupérer un token (vous devrez le remplacer par un token valide)
        const token = 'YOUR_TOKEN_HERE'; // Remplacez par un token valide

        // 2. Données de test
        const testData = {
            student_id: 12, // Utiliser un étudiant existant
            class_id: 5, // Utiliser une classe du premier cycle (3ème1)
            subject_id: 6, // Français
            grade: 16.5,
            semester: '1er trimestre',
            academic_year: '2025-2026',
            coefficient: 1,
            school_year: '2025-2026',
            trimester_id: 1,
            sub_subject_id: 1 // Grammaire
        };

        console.log('📋 Données de test:');
        console.log(JSON.stringify(testData, null, 2));

        // 3. Test de l'API
        console.log('\n🚀 Envoi de la requête...');

        const response = await axios.post('https://2ise-groupe.com/api/teachers/grades', testData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        console.log('✅ Réponse reçue:');
        console.log('Status:', response.status);
        console.log('Data:', response.data);

        // 4. Vérifier en base de données
        console.log('\n🔍 Vérification en base de données...');

        // Note: Vous devrez exécuter cette requête manuellement dans phpMyAdmin
        console.log('Exécutez cette requête dans phpMyAdmin pour vérifier:');
        console.log(`
      SELECT g.*, fss.name as sub_subject_name
      FROM grades g
      LEFT JOIN french_sub_subjects fss ON g.sub_subject_id = fss.id
      WHERE g.student_id = ${testData.student_id}
      AND g.subject_id = ${testData.subject_id}
      AND g.grade = ${testData.grade}
      ORDER BY g.created_at DESC
      LIMIT 1;
    `);

    } catch (error) {
        console.error('❌ Erreur:', error.response ? .data || error.message);

        if (error.response ? .status === 401) {
            console.log('\n💡 Solution: Remplacez YOUR_TOKEN_HERE par un token valide');
            console.log('   Vous pouvez obtenir un token en vous connectant à l\'application');
        }
    }
}

// Alternative: Test direct avec curl
function generateCurlCommand() {
    const testData = {
        student_id: 12,
        class_id: 5,
        subject_id: 6,
        grade: 16.5,
        semester: '1er trimestre',
        academic_year: '2025-2026',
        coefficient: 1,
        school_year: '2025-2026',
        trimester_id: 1,
        sub_subject_id: 1
    };

    console.log('\n🌐 Commande curl pour tester:');
    console.log(`
curl -X POST https://2ise-groupe.com/api/teachers/grades \\
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \\
  -H "Content-Type: application/json" \\
  -d '${JSON.stringify(testData)}'
  `);
}

testAddGradeWithSubSubject();
generateCurlCommand();