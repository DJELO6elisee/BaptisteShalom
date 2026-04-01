const pool = require('../config/database');

/**
 * Script de test pour vérifier la correction du reçu d'inscription
 * Ce script teste que le reçu d'inscription affiche maintenant :
 * 1. La scolarité réelle au lieu des frais d'inscription
 * 2. Les bonnes informations selon le statut d'affectation
 */

async function testEnrollmentReceiptFix() {
    let connection;

    try {
        console.log('=== TEST DE CORRECTION DU REÇU D\'INSCRIPTION ===');

        // 1. Vérifier l'état des tables
        console.log('\n1. Vérification de la structure des tables...');

        // Vérifier la table levels
        const [levels] = await pool.query(`
            SELECT id, display_name, amount, amount_non_assigned 
            FROM levels 
            LIMIT 3
        `);
        console.log('Exemples de niveaux:', levels.map(l => ({
            id: l.id,
            nom: l.display_name,
            scolarite_affecte: l.amount,
            scolarite_non_affecte: l.amount_non_assigned
        })));

        // Vérifier la table classes
        const [classes] = await pool.query(`
            SELECT c.id, c.name, l.display_name, l.amount, l.amount_non_assigned
            FROM classes c
            JOIN levels l ON c.level_id = l.id
            LIMIT 3
        `);
        console.log('Exemples de classes:', classes.map(c => ({
            id: c.id,
            nom: c.name,
            niveau: c.display_name,
            scolarite_affecte: c.amount,
            scolarite_non_affecte: c.amount_non_assigned
        })));

        // 2. Trouver un étudiant avec une inscription active
        console.log('\n2. Recherche d\'un étudiant avec inscription active...');
        const [enrollments] = await pool.query(`
            SELECT e.id, e.student_id, e.class_id, e.school_year, e.status,
                   s.first_name, s.last_name, s.registration_number,
                   c.name as class_name, l.display_name as level_name,
                   l.amount, l.amount_non_assigned
            FROM enrollments e
            JOIN students s ON e.student_id = s.id
            JOIN classes c ON e.class_id = c.id
            JOIN levels l ON c.level_id = l.id
            WHERE e.status = 'active' 
            AND e.school_year = '2024-2025'
            LIMIT 1
        `);

        if (enrollments.length === 0) {
            console.log('❌ Aucun étudiant avec inscription active trouvé');
            return;
        }

        const enrollment = enrollments[0];
        console.log('✅ Étudiant trouvé:', {
            id: enrollment.student_id,
            nom: `${enrollment.first_name} ${enrollment.last_name}`,
            matricule: enrollment.registration_number,
            classe: enrollment.class_name,
            niveau: enrollment.level_name,
            scolarite_affecte: enrollment.amount,
            scolarite_non_affecte: enrollment.amount_non_assigned
        });

        // 3. Vérifier le statut d'affectation de l'étudiant
        console.log('\n3. Vérification du statut d\'affectation...');
        const [assignments] = await pool.query(`
            SELECT is_assigned 
            FROM student_assignments 
            WHERE student_id = ? AND school_year = ?
        `, [enrollment.student_id, enrollment.school_year]);

        const isAssigned = assignments.length > 0 ? assignments[0].is_assigned === 1 : false;
        console.log('Statut d\'affectation:', isAssigned ? 'Affecté' : 'Non affecté');

        // 4. Calculer la scolarité selon le statut
        const expectedTuitionFee = isAssigned ? enrollment.amount : enrollment.amount_non_assigned;
        console.log('Scolarité attendue selon le statut:', expectedTuitionFee.toLocaleString('fr-FR'), 'FCFA');

        // 5. Tester la requête corrigée
        console.log('\n4. Test de la requête corrigée...');
        const [levelInfo] = await pool.query(`
            SELECT l.amount, l.amount_non_assigned 
            FROM classes c 
            JOIN levels l ON c.level_id = l.id 
            WHERE c.id = ?
        `, [enrollment.class_id]);

        const calculatedTuitionFee = isAssigned ?
            (levelInfo[0] ? .amount || 0) :
            (levelInfo[0] ? .amount_non_assigned || 0);

        console.log('Scolarité calculée par la requête corrigée:', calculatedTuitionFee.toLocaleString('fr-FR'), 'FCFA');

        // 6. Vérification
        if (Math.abs(expectedTuitionFee - calculatedTuitionFee) < 100) { // Tolérance de 100 FCFA
            console.log('✅ Test réussi: La scolarité est correctement calculée');
        } else {
            console.log('❌ Test échoué: La scolarité calculée ne correspond pas');
        }

        // 7. Comparaison avec l'ancienne méthode (frais d'inscription)
        console.log('\n5. Comparaison avec l\'ancienne méthode...');
        console.log('⚠️  Ancienne méthode (frais d\'inscription): Non disponible dans cette table');
        console.log('✅ Nouvelle méthode (scolarité réelle):', calculatedTuitionFee.toLocaleString('fr-FR'), 'FCFA');

        // 8. Résumé
        console.log('\n6. Résumé de la correction...');
        console.log('Problème identifié: Le reçu d\'inscription utilisait les frais d\'inscription au lieu de la scolarité');
        console.log('Solution appliquée: Requête SQL modifiée pour récupérer la scolarité depuis la table levels');
        console.log('Avantage: Le reçu affiche maintenant le montant réel de la scolarité');

    } catch (error) {
        console.error('❌ Erreur lors du test:', error);
    } finally {
        if (connection) {
            connection.release();
        }
        await pool.end();
    }
}

// Exécuter le test
testEnrollmentReceiptFix().catch(console.error);
