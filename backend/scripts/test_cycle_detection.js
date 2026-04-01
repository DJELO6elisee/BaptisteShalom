// Script de test pour vérifier la détection des cycles
console.log('🧪 Test de détection des cycles\n');

// Fonction de test (copie de la logique du frontend)
function testCycleDetection(className) {
    const classNameLower = className.toLowerCase();

    // Premier cycle : 6ème à 3ème
    const isFirstCycle = classNameLower.includes('6ème') || classNameLower.includes('5ème') ||
        classNameLower.includes('4ème') || classNameLower.includes('3ème') ||
        classNameLower.includes('6eme') || classNameLower.includes('5eme') ||
        classNameLower.includes('4eme') || classNameLower.includes('3eme') ||
        classNameLower.includes('6e') || classNameLower.includes('5e') ||
        classNameLower.includes('4e') || classNameLower.includes('3e');

    // Second cycle : 2nde à Terminale
    const isSecondCycle = classNameLower.includes('2nde') || classNameLower.includes('1ère') ||
        classNameLower.includes('1ere') || classNameLower.includes('terminale') ||
        classNameLower.includes('seconde') || classNameLower.includes('premiere') ||
        classNameLower.includes('2nd') || classNameLower.includes('1er') ||
        classNameLower.includes('tle') || classNameLower.includes('term') ||
        classNameLower.includes('2e') || classNameLower.includes('1e');

    return {
        className,
        isFirstCycle,
        isSecondCycle,
        shouldShowSubSubjects: isFirstCycle && !isSecondCycle
    };
}

// Classes de test
const testClasses = [
    // Premier cycle (DOIT afficher les sous-matières)
    '6ème A', '6ème B', '6ème C',
    '5ème A', '5ème B', '5ème C',
    '4ème A', '4ème B', '4ème C',
    '3ème A', '3ème B', '3ème C',
    '6eme A', '5eme B', '4eme C', '3eme D',
    '6e A', '5e B', '4e C', '3e D',

    // Second cycle (NE DOIT PAS afficher les sous-matières)
    '2nde A', '2nde B', '2nde C',
    '1ère A', '1ère B', '1ère C',
    'Terminale A', 'Terminale B', 'Terminale C',
    'Seconde A', 'Premiere B', 'Terminale C',
    '2nd A', '1er B', 'Tle C',
    '2e A', '1e B', 'Term C'
];

console.log('📊 Résultats des tests :\n');

let premierCycleCount = 0;
let secondCycleCount = 0;
let errors = [];

testClasses.forEach(className => {
    const result = testCycleDetection(className);

    if (result.isFirstCycle && result.shouldShowSubSubjects) {
        premierCycleCount++;
        console.log(`✅ ${className.padEnd(15)} → Premier cycle (sous-matières: OUI)`);
    } else if (result.isSecondCycle && !result.shouldShowSubSubjects) {
        secondCycleCount++;
        console.log(`❌ ${className.padEnd(15)} → Second cycle (sous-matières: NON)`);
    } else {
        errors.push(className);
        console.log(`🚨 ${className.padEnd(15)} → ERREUR de détection !`);
    }
});

console.log('\n📈 Résumé :');
console.log(`✅ Premier cycle détecté correctement : ${premierCycleCount} classes`);
console.log(`❌ Second cycle détecté correctement : ${secondCycleCount} classes`);
console.log(`🚨 Erreurs de détection : ${errors.length} classes`);

if (errors.length > 0) {
    console.log('\n🚨 Classes avec erreurs :');
    errors.forEach(className => {
        console.log(`   - ${className}`);
    });
}

console.log('\n🎯 Test terminé !');