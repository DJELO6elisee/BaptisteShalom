const axios = require('axios');

async function testApiFrenchSubSubjects() {
    try {
        console.log('🔍 Test de l\'API pour les sous-matières françaises...\n');

        // ID de l'étudiant qui a une note avec sous-matière (Eli Koudou)
        const studentId = 1; // L'ID de l'étudiant Eli Koudou
        const schoolYear = '2024-2025';

        // Faire une requête à l'API
        const response = await axios.get(`https://2ise-groupe.com/api/students/${studentId}/grades`, {
            params: {
                school_year: schoolYear
            },
            headers: {
                'Authorization': 'Bearer YOUR_TOKEN_HERE' // Vous devrez remplacer par un vrai token
            }
        });

        console.log('📊 Réponse de l\'API:');
        console.log(`✅ ${response.data.length} matières/sous-matières récupérées:`);

        response.data.forEach(grade => {
            console.log(`   - ${grade.subject_name}${grade.is_sub_subject ? ' (sous-matière)' : ''}: ${grade.moyenne}/20, Coeff: ${grade.coefficient}`);
        });

        // Vérifier spécifiquement les sous-matières françaises
        const frenchSubSubjects = response.data.filter(g => g.is_sub_subject);
        console.log(`\n🎯 ${frenchSubSubjects.length} sous-matières françaises trouvées:`);
        frenchSubSubjects.forEach(sub => {
            console.log(`   - ${sub.subject_name}: ${sub.moyenne}/20`);
        });

    } catch (error) {
        console.error('❌ Erreur lors du test de l\'API:', error.message);
        if (error.response) {
            console.error('   Status:', error.response.status);
            console.error('   Data:', error.response.data);
        }
    }
}

// Exécuter le test
testApiFrenchSubSubjects();