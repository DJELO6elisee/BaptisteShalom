const axios = require('axios');

async function testFrenchSubjectsAPI() {
    console.log('🧪 Test de l\'API des sous-matières français...\n');

    try {
        // Test 1: Vérifier que le serveur répond
        console.log('1️⃣ Test de connectivité...');
        const response = await axios.get('http://localhost:5000/api/french-sub-subjects');

        console.log('✅ Serveur accessible');
        console.log('📊 Données reçues:', response.data);
        console.log('📈 Status:', response.status);

        if (response.data && response.data.length > 0) {
            console.log('\n📋 Sous-matières disponibles:');
            response.data.forEach((subject, index) => {
                console.log(`  ${index + 1}. ${subject.name} (ID: ${subject.id})`);
            });
        } else {
            console.log('⚠️ Aucune sous-matière trouvée');
        }

    } catch (error) {
        console.log('❌ Erreur lors du test API:');

        if (error.code === 'ECONNREFUSED') {
            console.log('   - Le serveur backend n\'est pas démarré');
            console.log('   - Vérifiez que le serveur fonctionne sur le port 5000');
        } else if (error.response) {
            console.log('   - Status:', error.response.status);
            console.log('   - Message:', error.response.data);
        } else {
            console.log('   - Erreur:', error.message);
        }
    }
}

// Exécuter le test
testFrenchSubjectsAPI();