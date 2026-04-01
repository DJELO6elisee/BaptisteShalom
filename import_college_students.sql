-- ============================================
-- Script d'importation des élèves du collège
-- Candidats BEPC Blanc 2026 uniquement (FICHIER-COLLECTE-DE-DONNEES-CANDIDATS-BEPC-BLANC-2026.csv)
-- 1 niveau : 3ème | 2 classes : 3ème1, 3ème2 | 70 élèves
-- Domaine courriel: baptisteshalom.ci
-- ============================================

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

-- ============================================
-- 1. CRÉATION DU NIVEAU 3ème
-- ============================================

INSERT INTO levels (name, display_name, order_index, created_at, updated_at)
VALUES ('3e', '3ème', 1, NOW(), NOW())
ON DUPLICATE KEY UPDATE
    display_name = '3ème',
    order_index = 1,
    updated_at = NOW();

-- ============================================
-- 2. CRÉATION DES CLASSES (3ème1, 3ème2)
-- ============================================

INSERT INTO classes (id, name, level_id, academic_year, created_at)
SELECT 1, '3è1', l.id, '2025-2026', NOW()
FROM levels l WHERE l.name = '3e'
ON DUPLICATE KEY UPDATE
    name = '3è1',
    level_id = (SELECT l2.id FROM levels l2 WHERE l2.name = '3e' LIMIT 1),
    academic_year = '2025-2026';

INSERT INTO classes (id, name, level_id, academic_year, created_at)
SELECT 2, '3è2', l.id, '2025-2026', NOW()
FROM levels l WHERE l.name = '3e'
ON DUPLICATE KEY UPDATE
    name = '3è2',
    level_id = (SELECT l2.id FROM levels l2 WHERE l2.name = '3e' LIMIT 1),
    academic_year = '2025-2026';

-- ============================================
-- 3. INSERTION DES ÉTUDIANTS (70 élèves BEPC)
-- ============================================
-- Étudiant 1: TRAORE SIAKA DJENE CHEICK
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'TRAORE SIAKA DJENE', 'CHEICK', 'M',
    '19618935P', 'onsite',
    'Parent TRAORE SIAKA DJENE', 'de CHEICK', '+2250000000000', '+2250000000000',
    'E00001', 'P00001'
);

-- Étudiant 2: ABROU LOIS OTHINIEL N''GBAMOU AYMARD
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ABROU LOIS OTHINIEL N''GBAMOU', 'AYMARD', 'M',
    '21929727K', 'onsite',
    'Parent ABROU LOIS OTHINIEL N''GBAMOU', 'de AYMARD', '+2250000000000', '+2250000000000',
    'E00002', 'P00002'
);

-- Étudiant 3: ALLABE ARIIEL ITAMA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ALLABE ARIIEL', 'ITAMA', 'M',
    '22732530L', 'onsite',
    'Parent ALLABE ARIIEL', 'de ITAMA', '+2250000000000', '+2250000000000',
    'E00003', 'P00003'
);

-- Étudiant 4: AMAYETE DAVID
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'AMAYETE', 'DAVID', 'M',
    '21940569M', 'onsite',
    'Parent AMAYETE', 'de DAVID', '+2250000000000', '+2250000000000',
    'E00004', 'P00004'
);

-- Étudiant 5: AMIN TCHIMOU MARIE JEANNE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'AMIN TCHIMOU MARIE', 'JEANNE', 'F',
    '22732529D', 'onsite',
    'Parent AMIN TCHIMOU MARIE', 'de JEANNE', '+2250000000000', '+2250000000000',
    'E00005', 'P00005'
);

-- Étudiant 6: ATIOGBE YANNE KEVIN ELIEL
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ATIOGBE YANNE KEVIN', 'ELIEL', 'M',
    '22900283A', 'onsite',
    'Parent ATIOGBE YANNE KEVIN', 'de ELIEL', '+2250000000000', '+2250000000000',
    'E00006', 'P00006'
);

-- Étudiant 7: BOKA SESS MESSIE FOX
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'BOKA SESS MESSIE', 'FOX', 'M',
    '22732543S', 'onsite',
    'Parent BOKA SESS MESSIE', 'de FOX', '+2250000000000', '+2250000000000',
    'E00007', 'P00007'
);

-- Étudiant 8: COULIBALY OTHNIEL AMOUR MESSI
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'COULIBALY OTHNIEL AMOUR', 'MESSI', 'M',
    '22391107F', 'onsite',
    'Parent COULIBALY OTHNIEL AMOUR', 'de MESSI', '+2250000000000', '+2250000000000',
    'E00008', 'P00008'
);

-- Étudiant 9: COULIBALY SAMIRA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'COULIBALY', 'SAMIRA', 'F',
    '22279020Q', 'onsite',
    'Parent COULIBALY', 'de SAMIRA', '+2250000000000', '+2250000000000',
    'E00009', 'P00009'
);

-- Étudiant 10: DABONE YASMINE BERNICE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'DABONE YASMINE', 'BERNICE', 'F',
    '22841080A', 'onsite',
    'Parent DABONE YASMINE', 'de BERNICE', '+2250000000000', '+2250000000000',
    'E00010', 'P00010'
);

-- Étudiant 11: DAGBEZOUKOU GRACE NAOMI
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'DAGBEZOUKOU GRACE', 'NAOMI', 'F',
    '20494795J', 'onsite',
    'Parent DAGBEZOUKOU GRACE', 'de NAOMI', '+2250000000000', '+2250000000000',
    'E00011', 'P00011'
);

-- Étudiant 12: DJADJI PRINCE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'DJADJI', 'PRINCE', 'M',
    '21541044D', 'onsite',
    'Parent DJADJI', 'de PRINCE', '+2250000000000', '+2250000000000',
    'E00012', 'P00012'
);

-- Étudiant 13: DJIBOKE KOUADIO
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'DJIBOKE', 'KOUADIO', 'M',
    '21759689G', 'onsite',
    'Parent DJIBOKE', 'de KOUADIO', '+2250000000000', '+2250000000000',
    'E00013', 'P00013'
);

-- Étudiant 14: DOUA MARIE OPHIR SYNTICHE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'DOUA MARIE OPHIR', 'SYNTICHE', 'F',
    '21913741K', 'onsite',
    'Parent DOUA MARIE OPHIR', 'de SYNTICHE', '+2250000000000', '+2250000000000',
    'E00014', 'P00014'
);

-- Étudiant 15: EFFOLY ADJO MARIE ORNELLA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'EFFOLY ADJO MARIE', 'ORNELLA', 'F',
    '21327563M', 'onsite',
    'Parent EFFOLY ADJO MARIE', 'de ORNELLA', '+2250000000000', '+2250000000000',
    'E00015', 'P00015'
);

-- Étudiant 16: ELOLA SAMUEL EBENEZER
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ELOLA SAMUEL', 'EBENEZER', 'M',
    '22841209D', 'onsite',
    'Parent ELOLA SAMUEL', 'de EBENEZER', '+2250000000000', '+2250000000000',
    'E00016', 'P00016'
);

-- Étudiant 17: ESSAN BOUADI AFFIBA MARIE ANGELLE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ESSAN BOUADI AFFIBA MARIE', 'ANGELLE', 'F',
    '22732525N', 'onsite',
    'Parent ESSAN BOUADI AFFIBA MARIE', 'de ANGELLE', '+2250000000000', '+2250000000000',
    'E00017', 'P00017'
);

-- Étudiant 18: ETTE AKA JEAN ELIEL
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ETTE AKA JEAN', 'ELIEL', 'M',
    '20436764V', 'onsite',
    'Parent ETTE AKA JEAN', 'de ELIEL', '+2250000000000', '+2250000000000',
    'E00018', 'P00018'
);

-- Étudiant 19: GAHO GBERON JOANNA DJIRO
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'GAHO GBERON JOANNA', 'DJIRO', 'F',
    '22841024H', 'onsite',
    'Parent GAHO GBERON JOANNA', 'de DJIRO', '+2250000000000', '+2250000000000',
    'E00019', 'P00019'
);

-- Étudiant 20: KARENE YAYA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KARENE', 'YAYA', 'M',
    '19013270K', 'onsite',
    'Parent KARENE', 'de YAYA', '+2250000000000', '+2250000000000',
    'E00020', 'P00020'
);

-- Étudiant 21: KEITA ABENAN NAOMIE DANIELLA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KEITA ABENAN NAOMIE', 'DANIELLA', 'F',
    '22841220K', 'onsite',
    'Parent KEITA ABENAN NAOMIE', 'de DANIELLA', '+2250000000000', '+2250000000000',
    'E00021', 'P00021'
);

-- Étudiant 22: KONATE AFFOUSSATOU
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KONATE', 'AFFOUSSATOU', 'F',
    '22732534C', 'onsite',
    'Parent KONATE', 'de AFFOUSSATOU', '+2250000000000', '+2250000000000',
    'E00022', 'P00022'
);

-- Étudiant 23: KONE MIRIAM SALI KIFNELLE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KONE MIRIAM SALI', 'KIFNELLE', 'F',
    '22732507C', 'onsite',
    'Parent KONE MIRIAM SALI', 'de KIFNELLE', '+2250000000000', '+2250000000000',
    'E00023', 'P00023'
);

-- Étudiant 24: KOUACOU N’DEDE HANNIELLE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KOUACOU N’DEDE', 'HANNIELLE', 'F',
    '22731744E', 'onsite',
    'Parent KOUACOU N’DEDE', 'de HANNIELLE', '+2250000000000', '+2250000000000',
    'E00024', 'P00024'
);

-- Étudiant 25: KOUADIO AMON ANNE LESLIE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KOUADIO AMON ANNE', 'LESLIE', 'F',
    '22870154L', 'onsite',
    'Parent KOUADIO AMON ANNE', 'de LESLIE', '+2250000000000', '+2250000000000',
    'E00025', 'P00025'
);

-- Étudiant 26: KOUAKOU SOURALEY BEREKIA PRISCILLE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KOUAKOU SOURALEY BEREKIA', 'PRISCILLE', 'F',
    '21717637L', 'onsite',
    'Parent KOUAKOU SOURALEY BEREKIA', 'de PRISCILLE', '+2250000000000', '+2250000000000',
    'E00026', 'P00026'
);

-- Étudiant 27: KOUAME AHOU REBECCA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KOUAME AHOU', 'REBECCA', 'F',
    '21541010Y', 'onsite',
    'Parent KOUAME AHOU', 'de REBECCA', '+2250000000000', '+2250000000000',
    'E00027', 'P00027'
);

-- Étudiant 28: LATH ILHANE CHRIS
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'LATH ILHANE', 'CHRIS', 'M',
    '21906712R', 'onsite',
    'Parent LATH ILHANE', 'de CHRIS', '+2250000000000', '+2250000000000',
    'E00028', 'P00028'
);

-- Étudiant 29: OUATTARA SANATA SAMIRA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'OUATTARA SANATA', 'SAMIRA', 'F',
    '22841216E', 'onsite',
    'Parent OUATTARA SANATA', 'de SAMIRA', '+2250000000000', '+2250000000000',
    'E00029', 'P00029'
);

-- Étudiant 30: SOHOU KOBLY JEAN JERIEL
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'SOHOU KOBLY JEAN', 'JERIEL', 'M',
    '22384664S', 'onsite',
    'Parent SOHOU KOBLY JEAN', 'de JERIEL', '+2250000000000', '+2250000000000',
    'E00030', 'P00030'
);

-- Étudiant 31: SOTCHOUME JUNIOR
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'SOTCHOUME', 'JUNIOR', 'M',
    '22278957B', 'onsite',
    'Parent SOTCHOUME', 'de JUNIOR', '+2250000000000', '+2250000000000',
    'E00031', 'P00031'
);

-- Étudiant 32: TAGNI GRACE THERESE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'TAGNI GRACE', 'THERESE', 'F',
    '22940573K', 'onsite',
    'Parent TAGNI GRACE', 'de THERESE', '+2250000000000', '+2250000000000',
    'E00032', 'P00032'
);

-- Étudiant 33: YEBOUA KELLY PRINCESSE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'YEBOUA KELLY', 'PRINCESSE', 'F',
    '22278952C', 'onsite',
    'Parent YEBOUA KELLY', 'de PRINCESSE', '+2250000000000', '+2250000000000',
    'E00033', 'P00033'
);

-- Étudiant 34: ZAOSSON MONNEMAGNON MURELLE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ZAOSSON MONNEMAGNON', 'MURELLE', 'F',
    '22278968B', 'onsite',
    'Parent ZAOSSON MONNEMAGNON', 'de MURELLE', '+2250000000000', '+2250000000000',
    'E00034', 'P00034'
);

-- Étudiant 35: KABI UZUMA INNOCENT
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KABI UZUMA', 'INNOCENT', 'M',
    '21770289R', 'onsite',
    'Parent KABI UZUMA', 'de INNOCENT', '+2250000000000', '+2250000000000',
    'E00035', 'P00035'
);

-- Étudiant 36: ABOLE OPELY ARTHONNE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ABOLE OPELY', 'ARTHONNE', 'M',
    '22841731N', 'onsite',
    'Parent ABOLE OPELY', 'de ARTHONNE', '+2250000000000', '+2250000000000',
    'E00036', 'P00036'
);

-- Étudiant 37: ACOSSI CHRIST ARON
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ACOSSI CHRIST', 'ARON', 'M',
    '21541038M', 'onsite',
    'Parent ACOSSI CHRIST', 'de ARON', '+2250000000000', '+2250000000000',
    'E00037', 'P00037'
);

-- Étudiant 38: AKA ADJENIN RUTH JANINE PRINCESSE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'AKA ADJENIN RUTH JANINE', 'PRINCESSE', 'F',
    '21940558N', 'onsite',
    'Parent AKA ADJENIN RUTH JANINE', 'de PRINCESSE', '+2250000000000', '+2250000000000',
    'E00038', 'P00038'
);

-- Étudiant 39: AKA ADOUKO FRASER CHRIST JONATHAN
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'AKA ADOUKO FRASER CHRIST', 'JONATHAN', 'M',
    '21540713P', 'onsite',
    'Parent AKA ADOUKO FRASER CHRIST', 'de JONATHAN', '+2250000000000', '+2250000000000',
    'E00039', 'P00039'
);

-- Étudiant 40: AMIN ANNE NOHEMIE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'AMIN ANNE', 'NOHEMIE', 'F',
    '22732546V', 'onsite',
    'Parent AMIN ANNE', 'de NOHEMIE', '+2250000000000', '+2250000000000',
    'E00040', 'P00040'
);

-- Étudiant 41: ATCHIN AMENAN ANE EUNICE JEMIMA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ATCHIN AMENAN ANE EUNICE', 'JEMIMA', 'F',
    '22647862W', 'onsite',
    'Parent ATCHIN AMENAN ANE EUNICE', 'de JEMIMA', '+2250000000000', '+2250000000000',
    'E00041', 'P00041'
);

-- Étudiant 42: BANKOLE ABRAHAM
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'BANKOLE', 'ABRAHAM', 'M',
    '22841196U', 'onsite',
    'Parent BANKOLE', 'de ABRAHAM', '+2250000000000', '+2250000000000',
    'E00042', 'P00042'
);

-- Étudiant 43: BAYOULOU KOUASSI MARCUS
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'BAYOULOU KOUASSI', 'MARCUS', 'M',
    '21540982H', 'onsite',
    'Parent BAYOULOU KOUASSI', 'de MARCUS', '+2250000000000', '+2250000000000',
    'E00043', 'P00043'
);

-- Étudiant 44: DAGRI SAM
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'DAGRI', 'SAM', 'M',
    '20614764P', 'onsite',
    'Parent DAGRI', 'de SAM', '+2250000000000', '+2250000000000',
    'E00044', 'P00044'
);

-- Étudiant 45: DJEDJE ANGE OTHNEL
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'DJEDJE ANGE', 'OTHNEL', 'M',
    '22732541A', 'onsite',
    'Parent DJEDJE ANGE', 'de OTHNEL', '+2250000000000', '+2250000000000',
    'E00045', 'P00045'
);

-- Étudiant 46: ESSAN BOUADI N’GESSAN MARIE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ESSAN BOUADI N’GESSAN', 'MARIE', 'F',
    '22732540B', 'onsite',
    'Parent ESSAN BOUADI N’GESSAN', 'de MARIE', '+2250000000000', '+2250000000000',
    'E00046', 'P00046'
);

-- Étudiant 47: GOURE BI GOURE JEAN DANIEL
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'GOURE BI GOURE JEAN', 'DANIEL', 'M',
    '21926901U', 'onsite',
    'Parent GOURE BI GOURE JEAN', 'de DANIEL', '+2250000000000', '+2250000000000',
    'E00047', 'P00047'
);

-- Étudiant 48: GRAH MARIE OCEANE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'GRAH MARIE', 'OCEANE', 'F',
    '21947192Z', 'onsite',
    'Parent GRAH MARIE', 'de OCEANE', '+2250000000000', '+2250000000000',
    'E00048', 'P00048'
);

-- Étudiant 49: GUEI PEAN MERVEILLE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'GUEI PEAN', 'MERVEILLE', 'F',
    '21541033M', 'onsite',
    'Parent GUEI PEAN', 'de MERVEILLE', '+2250000000000', '+2250000000000',
    'E00049', 'P00049'
);

-- Étudiant 50: HOUEZO RODNEY OSCAREL EDEM
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'HOUEZO RODNEY OSCAREL', 'EDEM', 'M',
    '21964057L', 'onsite',
    'Parent HOUEZO RODNEY OSCAREL', 'de EDEM', '+2250000000000', '+2250000000000',
    'E00050', 'P00050'
);

-- Étudiant 51: KAMENAN AMA AUDE AMBROISINE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KAMENAN AMA AUDE', 'AMBROISINE', 'F',
    '20494776M', 'onsite',
    'Parent KAMENAN AMA AUDE', 'de AMBROISINE', '+2250000000000', '+2250000000000',
    'E00051', 'P00051'
);

-- Étudiant 52: KOFFI AMOIN DIVINE ROXANE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KOFFI AMOIN DIVINE', 'ROXANE', 'F',
    '24061621J', 'onsite',
    'Parent KOFFI AMOIN DIVINE', 'de ROXANE', '+2250000000000', '+2250000000000',
    'E00052', 'P00052'
);

-- Étudiant 53: KONAN AKISSI ANGE PRUNELLE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KONAN AKISSI ANGE', 'PRUNELLE', 'F',
    '22166393V', 'onsite',
    'Parent KONAN AKISSI ANGE', 'de PRUNELLE', '+2250000000000', '+2250000000000',
    'E00053', 'P00053'
);

-- Étudiant 54: KONAN ISAAC CHRIS ELISE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KONAN ISAAC CHRIS', 'ELISE', 'M',
    '22844442S', 'onsite',
    'Parent KONAN ISAAC CHRIS', 'de ELISE', '+2250000000000', '+2250000000000',
    'E00054', 'P00054'
);

-- Étudiant 55: KOUADIO AFFOUE SARAH SERAPHINE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KOUADIO AFFOUE SARAH', 'SERAPHINE', 'F',
    '20495180V', 'onsite',
    'Parent KOUADIO AFFOUE SARAH', 'de SERAPHINE', '+2250000000000', '+2250000000000',
    'E00055', 'P00055'
);

-- Étudiant 56: KOUADIO GEORGES MEMEL
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KOUADIO GEORGES', 'MEMEL', 'M',
    '22732537H', 'onsite',
    'Parent KOUADIO GEORGES', 'de MEMEL', '+2250000000000', '+2250000000000',
    'E00056', 'P00056'
);

-- Étudiant 57: KOUADIO M’LISS ANGE MIRABELLE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KOUADIO M’LISS ANGE', 'MIRABELLE', 'F',
    '22906378F', 'onsite',
    'Parent KOUADIO M’LISS ANGE', 'de MIRABELLE', '+2250000000000', '+2250000000000',
    'E00057', 'P00057'
);

-- Étudiant 58: KOUAKOU BECANTIE PAUL
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KOUAKOU BECANTIE', 'PAUL', 'M',
    '20530030H', 'onsite',
    'Parent KOUAKOU BECANTIE', 'de PAUL', '+2250000000000', '+2250000000000',
    'E00058', 'P00058'
);

-- Étudiant 59: KPOMBLAWOU AFFI MIRA ANGE PENIEL
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'KPOMBLAWOU AFFI MIRA ANGE', 'PENIEL', 'F',
    '21956498R', 'onsite',
    'Parent KPOMBLAWOU AFFI MIRA ANGE', 'de PENIEL', '+2250000000000', '+2250000000000',
    'E00059', 'P00059'
);

-- Étudiant 60: MELESS MELAM KETIA CHANCELLA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'MELESS MELAM KETIA', 'CHANCELLA', 'F',
    '22388458G', 'onsite',
    'Parent MELESS MELAM KETIA', 'de CHANCELLA', '+2250000000000', '+2250000000000',
    'E00060', 'P00060'
);

-- Étudiant 61: N’GOUAN KOMENAN HENOCK
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'N’GOUAN KOMENAN', 'HENOCK', 'M',
    '22732513D', 'onsite',
    'Parent N’GOUAN KOMENAN', 'de HENOCK', '+2250000000000', '+2250000000000',
    'E00061', 'P00061'
);

-- Étudiant 62: OUEDRAOGO MARIAM ESTHER DONATIENNE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'OUEDRAOGO MARIAM ESTHER', 'DONATIENNE', 'F',
    '22646871B', 'onsite',
    'Parent OUEDRAOGO MARIAM ESTHER', 'de DONATIENNE', '+2250000000000', '+2250000000000',
    'E00062', 'P00062'
);

-- Étudiant 63: TAH LOU FEWI SEPHORA PRUNELLE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'TAH LOU FEWI SEPHORA', 'PRUNELLE', 'F',
    '22887866X', 'onsite',
    'Parent TAH LOU FEWI SEPHORA', 'de PRUNELLE', '+2250000000000', '+2250000000000',
    'E00063', 'P00063'
);

-- Étudiant 64: TCHEA ERICK ANTIKA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'TCHEA ERICK', 'ANTIKA', 'M',
    '21717365S', 'onsite',
    'Parent TCHEA ERICK', 'de ANTIKA', '+2250000000000', '+2250000000000',
    'E00064', 'P00064'
);

-- Étudiant 65: TIA MISSEMOND ANGE JOEL OBED
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'TIA MISSEMOND ANGE JOEL', 'OBED', 'M',
    '22732509F', 'onsite',
    'Parent TIA MISSEMOND ANGE JOEL', 'de OBED', '+2250000000000', '+2250000000000',
    'E00065', 'P00065'
);

-- Étudiant 66: TODOZAN AKOTO MARIE LIESSE DELICE
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'TODOZAN AKOTO MARIE LIESSE', 'DELICE', 'F',
    '21803197C', 'onsite',
    'Parent TODOZAN AKOTO MARIE LIESSE', 'de DELICE', '+2250000000000', '+2250000000000',
    'E00066', 'P00066'
);

-- Étudiant 67: YAPI ADOU MARC
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'YAPI ADOU', 'MARC', 'M',
    '22732548S', 'onsite',
    'Parent YAPI ADOU', 'de MARC', '+2250000000000', '+2250000000000',
    'E00067', 'P00067'
);

-- Étudiant 68: YOUZONLOU MAIRA ESTHER
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'YOUZONLOU MAIRA', 'ESTHER', 'F',
    '20464310A', 'onsite',
    'Parent YOUZONLOU MAIRA', 'de ESTHER', '+2250000000000', '+2250000000000',
    'E00068', 'P00068'
);

-- Étudiant 69: ZEKA ZEBIDA ABIGAEL LESLIE CARMEL
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ZEKA ZEBIDA ABIGAEL LESLIE', 'CARMEL', 'F',
    '22841215M', 'onsite',
    'Parent ZEKA ZEBIDA ABIGAEL LESLIE', 'de CARMEL', '+2250000000000', '+2250000000000',
    'E00069', 'P00069'
);

-- Étudiant 70: ZOUZOUA GRACE EMMANUELLA
INSERT INTO students (
    first_name, last_name, gender,
    registration_number, registration_mode,
    parent_first_name, parent_last_name, parent_phone, parent_contact,
    student_code, parent_code
) VALUES (
    'ZOUZOUA GRACE', 'EMMANUELLA', 'F',
    '20551588L', 'onsite',
    'Parent ZOUZOUA GRACE', 'de EMMANUELLA', '+2250000000000', '+2250000000000',
    'E00070', 'P00070'
);
-- ============================================
-- 4. CRÉATION DES INSCRIPTIONS (ENROLLMENTS)
-- ============================================
-- Inscription 1: 19618935P -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '19618935P'
LIMIT 1;

-- Inscription 2: 21929727K -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21929727K'
LIMIT 1;

-- Inscription 3: 22732530L -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732530L'
LIMIT 1;

-- Inscription 4: 21940569M -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21940569M'
LIMIT 1;

-- Inscription 5: 22732529D -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732529D'
LIMIT 1;

-- Inscription 6: 22900283A -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22900283A'
LIMIT 1;

-- Inscription 7: 22732543S -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732543S'
LIMIT 1;

-- Inscription 8: 22391107F -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22391107F'
LIMIT 1;

-- Inscription 9: 22279020Q -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22279020Q'
LIMIT 1;

-- Inscription 10: 22841080A -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22841080A'
LIMIT 1;

-- Inscription 11: 20494795J -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '20494795J'
LIMIT 1;

-- Inscription 12: 21541044D -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21541044D'
LIMIT 1;

-- Inscription 13: 21759689G -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21759689G'
LIMIT 1;

-- Inscription 14: 21913741K -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21913741K'
LIMIT 1;

-- Inscription 15: 21327563M -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21327563M'
LIMIT 1;

-- Inscription 16: 22841209D -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22841209D'
LIMIT 1;

-- Inscription 17: 22732525N -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732525N'
LIMIT 1;

-- Inscription 18: 20436764V -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '20436764V'
LIMIT 1;

-- Inscription 19: 22841024H -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22841024H'
LIMIT 1;

-- Inscription 20: 19013270K -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '19013270K'
LIMIT 1;

-- Inscription 21: 22841220K -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22841220K'
LIMIT 1;

-- Inscription 22: 22732534C -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732534C'
LIMIT 1;

-- Inscription 23: 22732507C -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732507C'
LIMIT 1;

-- Inscription 24: 22731744E -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22731744E'
LIMIT 1;

-- Inscription 25: 22870154L -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22870154L'
LIMIT 1;

-- Inscription 26: 21717637L -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21717637L'
LIMIT 1;

-- Inscription 27: 21541010Y -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21541010Y'
LIMIT 1;

-- Inscription 28: 21906712R -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21906712R'
LIMIT 1;

-- Inscription 29: 22841216E -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22841216E'
LIMIT 1;

-- Inscription 30: 22384664S -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22384664S'
LIMIT 1;

-- Inscription 31: 22278957B -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22278957B'
LIMIT 1;

-- Inscription 32: 22940573K -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22940573K'
LIMIT 1;

-- Inscription 33: 22278952C -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22278952C'
LIMIT 1;

-- Inscription 34: 22278968B -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22278968B'
LIMIT 1;

-- Inscription 35: 21770289R -> class_id 1
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 1, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21770289R'
LIMIT 1;

-- Inscription 36: 22841731N -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22841731N'
LIMIT 1;

-- Inscription 37: 21541038M -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21541038M'
LIMIT 1;

-- Inscription 38: 21940558N -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21940558N'
LIMIT 1;

-- Inscription 39: 21540713P -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21540713P'
LIMIT 1;

-- Inscription 40: 22732546V -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732546V'
LIMIT 1;

-- Inscription 41: 22647862W -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22647862W'
LIMIT 1;

-- Inscription 42: 22841196U -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22841196U'
LIMIT 1;

-- Inscription 43: 21540982H -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21540982H'
LIMIT 1;

-- Inscription 44: 20614764P -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '20614764P'
LIMIT 1;

-- Inscription 45: 22732541A -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732541A'
LIMIT 1;

-- Inscription 46: 22732540B -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732540B'
LIMIT 1;

-- Inscription 47: 21926901U -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21926901U'
LIMIT 1;

-- Inscription 48: 21947192Z -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21947192Z'
LIMIT 1;

-- Inscription 49: 21541033M -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21541033M'
LIMIT 1;

-- Inscription 50: 21964057L -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21964057L'
LIMIT 1;

-- Inscription 51: 20494776M -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '20494776M'
LIMIT 1;

-- Inscription 52: 24061621J -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '24061621J'
LIMIT 1;

-- Inscription 53: 22166393V -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22166393V'
LIMIT 1;

-- Inscription 54: 22844442S -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22844442S'
LIMIT 1;

-- Inscription 55: 20495180V -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '20495180V'
LIMIT 1;

-- Inscription 56: 22732537H -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732537H'
LIMIT 1;

-- Inscription 57: 22906378F -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22906378F'
LIMIT 1;

-- Inscription 58: 20530030H -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '20530030H'
LIMIT 1;

-- Inscription 59: 21956498R -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21956498R'
LIMIT 1;

-- Inscription 60: 22388458G -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22388458G'
LIMIT 1;

-- Inscription 61: 22732513D -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732513D'
LIMIT 1;

-- Inscription 62: 22646871B -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22646871B'
LIMIT 1;

-- Inscription 63: 22887866X -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22887866X'
LIMIT 1;

-- Inscription 64: 21717365S -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21717365S'
LIMIT 1;

-- Inscription 65: 22732509F -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732509F'
LIMIT 1;

-- Inscription 66: 21803197C -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '21803197C'
LIMIT 1;

-- Inscription 67: 22732548S -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22732548S'
LIMIT 1;

-- Inscription 68: 20464310A -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '20464310A'
LIMIT 1;

-- Inscription 69: 22841215M -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '22841215M'
LIMIT 1;

-- Inscription 70: 20551588L -> class_id 2
INSERT INTO enrollments (student_id, class_id, enrollment_date, status, school_year, created_by)
SELECT s.id, 2, NOW(), 'active', '2025-2026', 2
FROM students s
WHERE s.registration_number = '20551588L'
LIMIT 1;

-- ============================================
-- 5. CRÉATION DES ASSIGNATIONS D'ÉTUDIANTS
-- ============================================

-- Par défaut, tous les étudiants sont non affectés (is_assigned = 0)
INSERT INTO student_assignments (student_id, school_year, is_assigned, assigned_date, assigned_by)
SELECT s.id, '2025-2026', 0, NOW(), 2
FROM students s
WHERE s.registration_number IN (
    '19618935P',
    '21929727K',
    '22732530L',
    '21940569M',
    '22732529D',
    '22900283A',
    '22732543S',
    '22391107F',
    '22279020Q',
    '22841080A',
    '20494795J',
    '21541044D',
    '21759689G',
    '21913741K',
    '21327563M',
    '22841209D',
    '22732525N',
    '20436764V',
    '22841024H',
    '19013270K',
    '22841220K',
    '22732534C',
    '22732507C',
    '22731744E',
    '22870154L',
    '21717637L',
    '21541010Y',
    '21906712R',
    '22841216E',
    '22384664S',
    '22278957B',
    '22940573K',
    '22278952C',
    '22278968B',
    '21770289R',
    '22841731N',
    '21541038M',
    '21940558N',
    '21540713P',
    '22732546V',
    '22647862W',
    '22841196U',
    '21540982H',
    '20614764P',
    '22732541A',
    '22732540B',
    '21926901U',
    '21947192Z',
    '21541033M',
    '21964057L',
    '20494776M',
    '24061621J',
    '22166393V',
    '22844442S',
    '20495180V',
    '22732537H',
    '22906378F',
    '20530030H',
    '21956498R',
    '22388458G',
    '22732513D',
    '22646871B',
    '22887866X',
    '21717365S',
    '22732509F',
    '21803197C',
    '22732548S',
    '20464310A',
    '22841215M',
    '20551588L'
);

-- ============================================
-- 6. CRÉATION DES COMPTES UTILISATEURS
-- ============================================
-- Compte élève 1: E00001
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00001@baptisteshalom.ci',
    'TRAORE SIAKA DJENE',
    'CHEICK',
    '$2a$10$6xpvms6LMZM1mP.iq4TH2OwpGB9E453AAwM9c8Ht5yoXszp586U8G',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00001@baptisteshalom.ci',
    first_name = 'TRAORE SIAKA DJENE',
    last_name = 'CHEICK',
    updated_at = NOW();

-- Compte parent 1: P00001
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00001@baptisteshalom.ci',
    'Parent TRAORE SIAKA DJENE',
    'de CHEICK',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00001@baptisteshalom.ci',
    first_name = 'Parent TRAORE SIAKA DJENE',
    last_name = 'de CHEICK',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 2: E00002
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00002@baptisteshalom.ci',
    'ABROU LOIS OTHINIEL N''GBAMOU',
    'AYMARD',
    '$2a$10$8lBATvIF3BfkMuQ3O3iEbeHZIFeKeRd16FJkTAQ/CBLcLRJdkmO1u',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00002@baptisteshalom.ci',
    first_name = 'ABROU LOIS OTHINIEL N''GBAMOU',
    last_name = 'AYMARD',
    updated_at = NOW();

-- Compte parent 2: P00002
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00002@baptisteshalom.ci',
    'Parent ABROU LOIS OTHINIEL N''GBAMOU',
    'de AYMARD',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00002@baptisteshalom.ci',
    first_name = 'Parent ABROU LOIS OTHINIEL N''GBAMOU',
    last_name = 'de AYMARD',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 3: E00003
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00003@baptisteshalom.ci',
    'ALLABE ARIIEL',
    'ITAMA',
    '$2a$10$GEkYxI9zQBIPOh6rE8QO/OauyOLmeSeGYOvPHM0tY2bBID51wujNS',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00003@baptisteshalom.ci',
    first_name = 'ALLABE ARIIEL',
    last_name = 'ITAMA',
    updated_at = NOW();

-- Compte parent 3: P00003
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00003@baptisteshalom.ci',
    'Parent ALLABE ARIIEL',
    'de ITAMA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00003@baptisteshalom.ci',
    first_name = 'Parent ALLABE ARIIEL',
    last_name = 'de ITAMA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 4: E00004
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00004@baptisteshalom.ci',
    'AMAYETE',
    'DAVID',
    '$2a$10$wrYMCRMUilzjKmKzB5xyD.faziGVVQvEekVleQG/DYjrk42FeXp3e',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00004@baptisteshalom.ci',
    first_name = 'AMAYETE',
    last_name = 'DAVID',
    updated_at = NOW();

-- Compte parent 4: P00004
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00004@baptisteshalom.ci',
    'Parent AMAYETE',
    'de DAVID',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00004@baptisteshalom.ci',
    first_name = 'Parent AMAYETE',
    last_name = 'de DAVID',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 5: E00005
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00005@baptisteshalom.ci',
    'AMIN TCHIMOU MARIE',
    'JEANNE',
    '$2a$10$YNy..kOQgilqPlJnD3tomuB8uW4/5AoyO6lXSqFV7jVpCViW/u25e',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00005@baptisteshalom.ci',
    first_name = 'AMIN TCHIMOU MARIE',
    last_name = 'JEANNE',
    updated_at = NOW();

-- Compte parent 5: P00005
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00005@baptisteshalom.ci',
    'Parent AMIN TCHIMOU MARIE',
    'de JEANNE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00005@baptisteshalom.ci',
    first_name = 'Parent AMIN TCHIMOU MARIE',
    last_name = 'de JEANNE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 6: E00006
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00006@baptisteshalom.ci',
    'ATIOGBE YANNE KEVIN',
    'ELIEL',
    '$2a$10$RQ.T2Ptp6aMRLlpq3mz25ex89vphh0ybMHQuRTQhElNIkU39oxgnW',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00006@baptisteshalom.ci',
    first_name = 'ATIOGBE YANNE KEVIN',
    last_name = 'ELIEL',
    updated_at = NOW();

-- Compte parent 6: P00006
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00006@baptisteshalom.ci',
    'Parent ATIOGBE YANNE KEVIN',
    'de ELIEL',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00006@baptisteshalom.ci',
    first_name = 'Parent ATIOGBE YANNE KEVIN',
    last_name = 'de ELIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 7: E00007
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00007@baptisteshalom.ci',
    'BOKA SESS MESSIE',
    'FOX',
    '$2a$10$Mr0.v/hpfTjqI9mb/Vg56.keZ4uA0DDZ1VANsxrc6BV7wYApN9SQq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00007@baptisteshalom.ci',
    first_name = 'BOKA SESS MESSIE',
    last_name = 'FOX',
    updated_at = NOW();

-- Compte parent 7: P00007
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00007@baptisteshalom.ci',
    'Parent BOKA SESS MESSIE',
    'de FOX',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00007@baptisteshalom.ci',
    first_name = 'Parent BOKA SESS MESSIE',
    last_name = 'de FOX',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 8: E00008
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00008@baptisteshalom.ci',
    'COULIBALY OTHNIEL AMOUR',
    'MESSI',
    '$2a$10$37GFZ/9Y2JVYrrPyPBfiUOMeTghCav2CvD13MMMDBPWKJJtvP4cxW',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00008@baptisteshalom.ci',
    first_name = 'COULIBALY OTHNIEL AMOUR',
    last_name = 'MESSI',
    updated_at = NOW();

-- Compte parent 8: P00008
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00008@baptisteshalom.ci',
    'Parent COULIBALY OTHNIEL AMOUR',
    'de MESSI',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00008@baptisteshalom.ci',
    first_name = 'Parent COULIBALY OTHNIEL AMOUR',
    last_name = 'de MESSI',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 9: E00009
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00009@baptisteshalom.ci',
    'COULIBALY',
    'SAMIRA',
    '$2a$10$HttUuYLiH5r6jVdBGg9K6enHda0QpkGYfEOXOhh0T9wc0GGKsjcw.',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00009@baptisteshalom.ci',
    first_name = 'COULIBALY',
    last_name = 'SAMIRA',
    updated_at = NOW();

-- Compte parent 9: P00009
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00009@baptisteshalom.ci',
    'Parent COULIBALY',
    'de SAMIRA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00009@baptisteshalom.ci',
    first_name = 'Parent COULIBALY',
    last_name = 'de SAMIRA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 10: E00010
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00010@baptisteshalom.ci',
    'DABONE YASMINE',
    'BERNICE',
    '$2a$10$n5M4ZYqo2WhgLfufNn34L.NbdO4ttYSaessYopNYEKo.ikJhvW4TC',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00010@baptisteshalom.ci',
    first_name = 'DABONE YASMINE',
    last_name = 'BERNICE',
    updated_at = NOW();

-- Compte parent 10: P00010
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00010@baptisteshalom.ci',
    'Parent DABONE YASMINE',
    'de BERNICE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00010@baptisteshalom.ci',
    first_name = 'Parent DABONE YASMINE',
    last_name = 'de BERNICE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 11: E00011
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00011@baptisteshalom.ci',
    'DAGBEZOUKOU GRACE',
    'NAOMI',
    '$2a$10$bb2MKsyihx2wAGPQEoPSwui4c5JBvpJHK1vh2SQplmjhwOlb..D72',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00011@baptisteshalom.ci',
    first_name = 'DAGBEZOUKOU GRACE',
    last_name = 'NAOMI',
    updated_at = NOW();

-- Compte parent 11: P00011
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00011@baptisteshalom.ci',
    'Parent DAGBEZOUKOU GRACE',
    'de NAOMI',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00011@baptisteshalom.ci',
    first_name = 'Parent DAGBEZOUKOU GRACE',
    last_name = 'de NAOMI',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 12: E00012
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00012@baptisteshalom.ci',
    'DJADJI',
    'PRINCE',
    '$2a$10$XrkFcccib6w16fgCawMIHOsexEIr.ZnSxCBpXxOmbvMPHkZwVL2mC',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00012@baptisteshalom.ci',
    first_name = 'DJADJI',
    last_name = 'PRINCE',
    updated_at = NOW();

-- Compte parent 12: P00012
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00012@baptisteshalom.ci',
    'Parent DJADJI',
    'de PRINCE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00012@baptisteshalom.ci',
    first_name = 'Parent DJADJI',
    last_name = 'de PRINCE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 13: E00013
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00013@baptisteshalom.ci',
    'DJIBOKE',
    'KOUADIO',
    '$2a$10$LvUfyeDroZB9pp6Vjaj27eCqKhOh2tKGAE2a39srNXRsP3C/CaPLK',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00013@baptisteshalom.ci',
    first_name = 'DJIBOKE',
    last_name = 'KOUADIO',
    updated_at = NOW();

-- Compte parent 13: P00013
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00013@baptisteshalom.ci',
    'Parent DJIBOKE',
    'de KOUADIO',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00013@baptisteshalom.ci',
    first_name = 'Parent DJIBOKE',
    last_name = 'de KOUADIO',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 14: E00014
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00014@baptisteshalom.ci',
    'DOUA MARIE OPHIR',
    'SYNTICHE',
    '$2a$10$sVSLUgb3VmU/FFD8BfA2fu3WIkVmy6fkO8vQ991HBBaZSLmiFn9y6',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00014@baptisteshalom.ci',
    first_name = 'DOUA MARIE OPHIR',
    last_name = 'SYNTICHE',
    updated_at = NOW();

-- Compte parent 14: P00014
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00014@baptisteshalom.ci',
    'Parent DOUA MARIE OPHIR',
    'de SYNTICHE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00014@baptisteshalom.ci',
    first_name = 'Parent DOUA MARIE OPHIR',
    last_name = 'de SYNTICHE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 15: E00015
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00015@baptisteshalom.ci',
    'EFFOLY ADJO MARIE',
    'ORNELLA',
    '$2a$10$8Cg3.Xt5LQ6LHok7QpDZ3.u9CBqUbqk/KLNyL3.2qohWtvUoc45XO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00015@baptisteshalom.ci',
    first_name = 'EFFOLY ADJO MARIE',
    last_name = 'ORNELLA',
    updated_at = NOW();

-- Compte parent 15: P00015
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00015@baptisteshalom.ci',
    'Parent EFFOLY ADJO MARIE',
    'de ORNELLA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00015@baptisteshalom.ci',
    first_name = 'Parent EFFOLY ADJO MARIE',
    last_name = 'de ORNELLA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 16: E00016
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00016@baptisteshalom.ci',
    'ELOLA SAMUEL',
    'EBENEZER',
    '$2a$10$ArMt0MbB43pQmD3Cn0VLm.FBWeZL3.YJYoQduwAZJ0e7PLBzBVrlm',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00016@baptisteshalom.ci',
    first_name = 'ELOLA SAMUEL',
    last_name = 'EBENEZER',
    updated_at = NOW();

-- Compte parent 16: P00016
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00016@baptisteshalom.ci',
    'Parent ELOLA SAMUEL',
    'de EBENEZER',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00016@baptisteshalom.ci',
    first_name = 'Parent ELOLA SAMUEL',
    last_name = 'de EBENEZER',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 17: E00017
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00017@baptisteshalom.ci',
    'ESSAN BOUADI AFFIBA MARIE',
    'ANGELLE',
    '$2a$10$5r1IqtSJNZVUFcM16DLcqORYhYMAxA.6ltxPoeXdTiXHcmUC9sy8u',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00017@baptisteshalom.ci',
    first_name = 'ESSAN BOUADI AFFIBA MARIE',
    last_name = 'ANGELLE',
    updated_at = NOW();

-- Compte parent 17: P00017
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00017@baptisteshalom.ci',
    'Parent ESSAN BOUADI AFFIBA MARIE',
    'de ANGELLE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00017@baptisteshalom.ci',
    first_name = 'Parent ESSAN BOUADI AFFIBA MARIE',
    last_name = 'de ANGELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 18: E00018
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00018@baptisteshalom.ci',
    'ETTE AKA JEAN',
    'ELIEL',
    '$2a$10$fBFr1e0QAuJZrmIsHr4A3OhQ.RF5h6LljIMvEu8Fp60uapGB7st7q',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00018@baptisteshalom.ci',
    first_name = 'ETTE AKA JEAN',
    last_name = 'ELIEL',
    updated_at = NOW();

-- Compte parent 18: P00018
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00018@baptisteshalom.ci',
    'Parent ETTE AKA JEAN',
    'de ELIEL',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00018@baptisteshalom.ci',
    first_name = 'Parent ETTE AKA JEAN',
    last_name = 'de ELIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 19: E00019
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00019@baptisteshalom.ci',
    'GAHO GBERON JOANNA',
    'DJIRO',
    '$2a$10$0Y.Ug.1ZljHxZOZguAvr.Oghjj7z6vQO6gXa88Uos66DX4N68Zm.C',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00019@baptisteshalom.ci',
    first_name = 'GAHO GBERON JOANNA',
    last_name = 'DJIRO',
    updated_at = NOW();

-- Compte parent 19: P00019
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00019@baptisteshalom.ci',
    'Parent GAHO GBERON JOANNA',
    'de DJIRO',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00019@baptisteshalom.ci',
    first_name = 'Parent GAHO GBERON JOANNA',
    last_name = 'de DJIRO',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 20: E00020
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00020@baptisteshalom.ci',
    'KARENE',
    'YAYA',
    '$2a$10$SPufR2Wlt9W2IvkMiCuj/.1msYKhxGfyNyI5C.Xz6nNGf5o6Xz0Bq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00020@baptisteshalom.ci',
    first_name = 'KARENE',
    last_name = 'YAYA',
    updated_at = NOW();

-- Compte parent 20: P00020
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00020@baptisteshalom.ci',
    'Parent KARENE',
    'de YAYA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00020@baptisteshalom.ci',
    first_name = 'Parent KARENE',
    last_name = 'de YAYA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 21: E00021
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00021@baptisteshalom.ci',
    'KEITA ABENAN NAOMIE',
    'DANIELLA',
    '$2a$10$ElG.2o5za.kxGPnTQupDNubhRnungZ2xCeCG7LOnNhQVBvzarZzG2',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00021@baptisteshalom.ci',
    first_name = 'KEITA ABENAN NAOMIE',
    last_name = 'DANIELLA',
    updated_at = NOW();

-- Compte parent 21: P00021
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00021@baptisteshalom.ci',
    'Parent KEITA ABENAN NAOMIE',
    'de DANIELLA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00021@baptisteshalom.ci',
    first_name = 'Parent KEITA ABENAN NAOMIE',
    last_name = 'de DANIELLA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 22: E00022
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00022@baptisteshalom.ci',
    'KONATE',
    'AFFOUSSATOU',
    '$2a$10$bIuQIJJMRMQitUsY7oeaVu46G5PhbXFC5N0SJ0q.FA44qBwPeW3H.',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00022@baptisteshalom.ci',
    first_name = 'KONATE',
    last_name = 'AFFOUSSATOU',
    updated_at = NOW();

-- Compte parent 22: P00022
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00022@baptisteshalom.ci',
    'Parent KONATE',
    'de AFFOUSSATOU',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00022@baptisteshalom.ci',
    first_name = 'Parent KONATE',
    last_name = 'de AFFOUSSATOU',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 23: E00023
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00023@baptisteshalom.ci',
    'KONE MIRIAM SALI',
    'KIFNELLE',
    '$2a$10$IKEIE9xmi0644vYcKlgtfeKDJAzt7eailagf5M/9CG.VJVQpIHIvK',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00023@baptisteshalom.ci',
    first_name = 'KONE MIRIAM SALI',
    last_name = 'KIFNELLE',
    updated_at = NOW();

-- Compte parent 23: P00023
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00023@baptisteshalom.ci',
    'Parent KONE MIRIAM SALI',
    'de KIFNELLE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00023@baptisteshalom.ci',
    first_name = 'Parent KONE MIRIAM SALI',
    last_name = 'de KIFNELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 24: E00024
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00024@baptisteshalom.ci',
    'KOUACOU N’DEDE',
    'HANNIELLE',
    '$2a$10$iMlLTIUyuXckvACfJpzjM.zBlvCXtWCje90Ln5hLVYZlkopt84gTO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00024@baptisteshalom.ci',
    first_name = 'KOUACOU N’DEDE',
    last_name = 'HANNIELLE',
    updated_at = NOW();

-- Compte parent 24: P00024
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00024@baptisteshalom.ci',
    'Parent KOUACOU N’DEDE',
    'de HANNIELLE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00024@baptisteshalom.ci',
    first_name = 'Parent KOUACOU N’DEDE',
    last_name = 'de HANNIELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 25: E00025
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00025@baptisteshalom.ci',
    'KOUADIO AMON ANNE',
    'LESLIE',
    '$2a$10$4j/dPUqtA5zOEojwTAvfHu4fYj48O1PP9OqyyB6xGgtvsHMjy4CdG',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00025@baptisteshalom.ci',
    first_name = 'KOUADIO AMON ANNE',
    last_name = 'LESLIE',
    updated_at = NOW();

-- Compte parent 25: P00025
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00025@baptisteshalom.ci',
    'Parent KOUADIO AMON ANNE',
    'de LESLIE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00025@baptisteshalom.ci',
    first_name = 'Parent KOUADIO AMON ANNE',
    last_name = 'de LESLIE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 26: E00026
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00026@baptisteshalom.ci',
    'KOUAKOU SOURALEY BEREKIA',
    'PRISCILLE',
    '$2a$10$JNgoM2IcrUPwfa7LLdU2kO7Q2aeQMh/vEvnrQ3BexQ7c3LijPfOiu',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00026@baptisteshalom.ci',
    first_name = 'KOUAKOU SOURALEY BEREKIA',
    last_name = 'PRISCILLE',
    updated_at = NOW();

-- Compte parent 26: P00026
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00026@baptisteshalom.ci',
    'Parent KOUAKOU SOURALEY BEREKIA',
    'de PRISCILLE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00026@baptisteshalom.ci',
    first_name = 'Parent KOUAKOU SOURALEY BEREKIA',
    last_name = 'de PRISCILLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 27: E00027
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00027@baptisteshalom.ci',
    'KOUAME AHOU',
    'REBECCA',
    '$2a$10$SqpUnaGl/0pMDGp.FcF.7.GvsW0myvdHme7PNQd.IPM1rlQVwUBzK',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00027@baptisteshalom.ci',
    first_name = 'KOUAME AHOU',
    last_name = 'REBECCA',
    updated_at = NOW();

-- Compte parent 27: P00027
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00027@baptisteshalom.ci',
    'Parent KOUAME AHOU',
    'de REBECCA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00027@baptisteshalom.ci',
    first_name = 'Parent KOUAME AHOU',
    last_name = 'de REBECCA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 28: E00028
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00028@baptisteshalom.ci',
    'LATH ILHANE',
    'CHRIS',
    '$2a$10$ZNe9KGaM1IpI5OZ./NUOaeZailadJ44EIhlK2ZI/N8a5/YRu5Ph.2',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00028@baptisteshalom.ci',
    first_name = 'LATH ILHANE',
    last_name = 'CHRIS',
    updated_at = NOW();

-- Compte parent 28: P00028
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00028@baptisteshalom.ci',
    'Parent LATH ILHANE',
    'de CHRIS',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00028@baptisteshalom.ci',
    first_name = 'Parent LATH ILHANE',
    last_name = 'de CHRIS',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 29: E00029
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00029@baptisteshalom.ci',
    'OUATTARA SANATA',
    'SAMIRA',
    '$2a$10$XNdprfXkoISEPMFCjWQwk.JqV62kLPQaksXnCCH6gKl6FlSE7eu7K',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00029@baptisteshalom.ci',
    first_name = 'OUATTARA SANATA',
    last_name = 'SAMIRA',
    updated_at = NOW();

-- Compte parent 29: P00029
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00029@baptisteshalom.ci',
    'Parent OUATTARA SANATA',
    'de SAMIRA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00029@baptisteshalom.ci',
    first_name = 'Parent OUATTARA SANATA',
    last_name = 'de SAMIRA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 30: E00030
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00030@baptisteshalom.ci',
    'SOHOU KOBLY JEAN',
    'JERIEL',
    '$2a$10$2YPn5MG1d.Ves.HJWbRdSeWArkbzAqrjFfsq8hp6LNN6dU8yE0NfG',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00030@baptisteshalom.ci',
    first_name = 'SOHOU KOBLY JEAN',
    last_name = 'JERIEL',
    updated_at = NOW();

-- Compte parent 30: P00030
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00030@baptisteshalom.ci',
    'Parent SOHOU KOBLY JEAN',
    'de JERIEL',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00030@baptisteshalom.ci',
    first_name = 'Parent SOHOU KOBLY JEAN',
    last_name = 'de JERIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 31: E00031
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00031@baptisteshalom.ci',
    'SOTCHOUME',
    'JUNIOR',
    '$2a$10$WItgO0nF4VuKWck0.SKuMOKhjZ7PoOPJiocVmBIVJMsNat2Cr1.WK',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00031@baptisteshalom.ci',
    first_name = 'SOTCHOUME',
    last_name = 'JUNIOR',
    updated_at = NOW();

-- Compte parent 31: P00031
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00031@baptisteshalom.ci',
    'Parent SOTCHOUME',
    'de JUNIOR',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00031@baptisteshalom.ci',
    first_name = 'Parent SOTCHOUME',
    last_name = 'de JUNIOR',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 32: E00032
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00032@baptisteshalom.ci',
    'TAGNI GRACE',
    'THERESE',
    '$2a$10$CK8.xGsHk3Cz82oIojwCo.yQB30u.5nkEHXYs2ZAFw59/SuzrmiLm',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00032@baptisteshalom.ci',
    first_name = 'TAGNI GRACE',
    last_name = 'THERESE',
    updated_at = NOW();

-- Compte parent 32: P00032
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00032@baptisteshalom.ci',
    'Parent TAGNI GRACE',
    'de THERESE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00032@baptisteshalom.ci',
    first_name = 'Parent TAGNI GRACE',
    last_name = 'de THERESE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 33: E00033
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00033@baptisteshalom.ci',
    'YEBOUA KELLY',
    'PRINCESSE',
    '$2a$10$63Ah9NL82/219NG/IkYPueryupSQNjUsGXKbzVqh8xQKM7La/u1N2',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00033@baptisteshalom.ci',
    first_name = 'YEBOUA KELLY',
    last_name = 'PRINCESSE',
    updated_at = NOW();

-- Compte parent 33: P00033
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00033@baptisteshalom.ci',
    'Parent YEBOUA KELLY',
    'de PRINCESSE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00033@baptisteshalom.ci',
    first_name = 'Parent YEBOUA KELLY',
    last_name = 'de PRINCESSE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 34: E00034
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00034@baptisteshalom.ci',
    'ZAOSSON MONNEMAGNON',
    'MURELLE',
    '$2a$10$vaBfc/fvP2Slwafb2d3JHeFTHWEtffGbRYKoueGfoyHDvERtksvre',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00034@baptisteshalom.ci',
    first_name = 'ZAOSSON MONNEMAGNON',
    last_name = 'MURELLE',
    updated_at = NOW();

-- Compte parent 34: P00034
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00034@baptisteshalom.ci',
    'Parent ZAOSSON MONNEMAGNON',
    'de MURELLE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00034@baptisteshalom.ci',
    first_name = 'Parent ZAOSSON MONNEMAGNON',
    last_name = 'de MURELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 35: E00035
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00035@baptisteshalom.ci',
    'KABI UZUMA',
    'INNOCENT',
    '$2a$10$hw9vGH/vIcMZ0vXP8raVFezIAvc8yc6nWSj4jS5kXuu5KwMMqTl8G',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00035@baptisteshalom.ci',
    first_name = 'KABI UZUMA',
    last_name = 'INNOCENT',
    updated_at = NOW();

-- Compte parent 35: P00035
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00035@baptisteshalom.ci',
    'Parent KABI UZUMA',
    'de INNOCENT',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00035@baptisteshalom.ci',
    first_name = 'Parent KABI UZUMA',
    last_name = 'de INNOCENT',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 36: E00036
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00036@baptisteshalom.ci',
    'ABOLE OPELY',
    'ARTHONNE',
    '$2a$10$e7xBmcFLSpSKCL6rTO5/RuGiIEN/QNhZn4zix6RJMUIRYE.ghg3Ty',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00036@baptisteshalom.ci',
    first_name = 'ABOLE OPELY',
    last_name = 'ARTHONNE',
    updated_at = NOW();

-- Compte parent 36: P00036
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00036@baptisteshalom.ci',
    'Parent ABOLE OPELY',
    'de ARTHONNE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00036@baptisteshalom.ci',
    first_name = 'Parent ABOLE OPELY',
    last_name = 'de ARTHONNE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 37: E00037
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00037@baptisteshalom.ci',
    'ACOSSI CHRIST',
    'ARON',
    '$2a$10$RKpjUzbOkHwsOclXA/o3N.s6nQl/LZRIrT3RZ5i4cdc2LnJS.z2Ay',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00037@baptisteshalom.ci',
    first_name = 'ACOSSI CHRIST',
    last_name = 'ARON',
    updated_at = NOW();

-- Compte parent 37: P00037
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00037@baptisteshalom.ci',
    'Parent ACOSSI CHRIST',
    'de ARON',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00037@baptisteshalom.ci',
    first_name = 'Parent ACOSSI CHRIST',
    last_name = 'de ARON',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 38: E00038
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00038@baptisteshalom.ci',
    'AKA ADJENIN RUTH JANINE',
    'PRINCESSE',
    '$2a$10$.9.0D7LTYHUJp24qc1nGfu6/3bqPhop5BdLBn6RfE/VYeWGsBC0s2',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00038@baptisteshalom.ci',
    first_name = 'AKA ADJENIN RUTH JANINE',
    last_name = 'PRINCESSE',
    updated_at = NOW();

-- Compte parent 38: P00038
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00038@baptisteshalom.ci',
    'Parent AKA ADJENIN RUTH JANINE',
    'de PRINCESSE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00038@baptisteshalom.ci',
    first_name = 'Parent AKA ADJENIN RUTH JANINE',
    last_name = 'de PRINCESSE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 39: E00039
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00039@baptisteshalom.ci',
    'AKA ADOUKO FRASER CHRIST',
    'JONATHAN',
    '$2a$10$S8XOFx/iClm5EOkdBNmfFeQ7d1UXNlR5DmkEIDx0cv50NQtHXeLUS',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00039@baptisteshalom.ci',
    first_name = 'AKA ADOUKO FRASER CHRIST',
    last_name = 'JONATHAN',
    updated_at = NOW();

-- Compte parent 39: P00039
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00039@baptisteshalom.ci',
    'Parent AKA ADOUKO FRASER CHRIST',
    'de JONATHAN',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00039@baptisteshalom.ci',
    first_name = 'Parent AKA ADOUKO FRASER CHRIST',
    last_name = 'de JONATHAN',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 40: E00040
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00040@baptisteshalom.ci',
    'AMIN ANNE',
    'NOHEMIE',
    '$2a$10$xTr7kgB/qO.HtKNKOllhJOeW6GF/PLdpgOAPY2ClWAg9uUK7jA9iS',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00040@baptisteshalom.ci',
    first_name = 'AMIN ANNE',
    last_name = 'NOHEMIE',
    updated_at = NOW();

-- Compte parent 40: P00040
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00040@baptisteshalom.ci',
    'Parent AMIN ANNE',
    'de NOHEMIE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00040@baptisteshalom.ci',
    first_name = 'Parent AMIN ANNE',
    last_name = 'de NOHEMIE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 41: E00041
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00041@baptisteshalom.ci',
    'ATCHIN AMENAN ANE EUNICE',
    'JEMIMA',
    '$2a$10$Tslz4K80Dp8GwC/wMXNowOfblK8ZvNIKEKL6aCm5iRXBJaS9esfFm',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00041@baptisteshalom.ci',
    first_name = 'ATCHIN AMENAN ANE EUNICE',
    last_name = 'JEMIMA',
    updated_at = NOW();

-- Compte parent 41: P00041
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00041@baptisteshalom.ci',
    'Parent ATCHIN AMENAN ANE EUNICE',
    'de JEMIMA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00041@baptisteshalom.ci',
    first_name = 'Parent ATCHIN AMENAN ANE EUNICE',
    last_name = 'de JEMIMA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 42: E00042
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00042@baptisteshalom.ci',
    'BANKOLE',
    'ABRAHAM',
    '$2a$10$XHLsoGuooq533YumpwC69./74xi/uQ/MeWMf2GWO1XK3.R6Xxg44a',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00042@baptisteshalom.ci',
    first_name = 'BANKOLE',
    last_name = 'ABRAHAM',
    updated_at = NOW();

-- Compte parent 42: P00042
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00042@baptisteshalom.ci',
    'Parent BANKOLE',
    'de ABRAHAM',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00042@baptisteshalom.ci',
    first_name = 'Parent BANKOLE',
    last_name = 'de ABRAHAM',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 43: E00043
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00043@baptisteshalom.ci',
    'BAYOULOU KOUASSI',
    'MARCUS',
    '$2a$10$oOqZAX732nf1iBMFsChTQumkbwyMOQy4xIYN8Gku9GNHYxQ1SyCUO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00043@baptisteshalom.ci',
    first_name = 'BAYOULOU KOUASSI',
    last_name = 'MARCUS',
    updated_at = NOW();

-- Compte parent 43: P00043
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00043@baptisteshalom.ci',
    'Parent BAYOULOU KOUASSI',
    'de MARCUS',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00043@baptisteshalom.ci',
    first_name = 'Parent BAYOULOU KOUASSI',
    last_name = 'de MARCUS',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 44: E00044
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00044@baptisteshalom.ci',
    'DAGRI',
    'SAM',
    '$2a$10$nYf/KXq8j5RuiSq5kF16oeICrdnOgbo9Y8mfMe9Yyg6fwuljbCbpC',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00044@baptisteshalom.ci',
    first_name = 'DAGRI',
    last_name = 'SAM',
    updated_at = NOW();

-- Compte parent 44: P00044
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00044@baptisteshalom.ci',
    'Parent DAGRI',
    'de SAM',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00044@baptisteshalom.ci',
    first_name = 'Parent DAGRI',
    last_name = 'de SAM',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 45: E00045
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00045@baptisteshalom.ci',
    'DJEDJE ANGE',
    'OTHNEL',
    '$2a$10$mPHrJOc8Rgf71ouxgLdQnOqUwO9EhRBRLzWlPF8HSxLW1CLkSM4e2',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00045@baptisteshalom.ci',
    first_name = 'DJEDJE ANGE',
    last_name = 'OTHNEL',
    updated_at = NOW();

-- Compte parent 45: P00045
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00045@baptisteshalom.ci',
    'Parent DJEDJE ANGE',
    'de OTHNEL',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00045@baptisteshalom.ci',
    first_name = 'Parent DJEDJE ANGE',
    last_name = 'de OTHNEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 46: E00046
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00046@baptisteshalom.ci',
    'ESSAN BOUADI N’GESSAN',
    'MARIE',
    '$2a$10$aSoKudIQPy1vAIvDsyQLXegM5/cfTE4z0BQRhutTK3zGUlr571QLS',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00046@baptisteshalom.ci',
    first_name = 'ESSAN BOUADI N’GESSAN',
    last_name = 'MARIE',
    updated_at = NOW();

-- Compte parent 46: P00046
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00046@baptisteshalom.ci',
    'Parent ESSAN BOUADI N’GESSAN',
    'de MARIE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00046@baptisteshalom.ci',
    first_name = 'Parent ESSAN BOUADI N’GESSAN',
    last_name = 'de MARIE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 47: E00047
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00047@baptisteshalom.ci',
    'GOURE BI GOURE JEAN',
    'DANIEL',
    '$2a$10$.x0bt40HWOj3q/iEm05J9.RRaHEEpyvSjyTig1i5FIWJ4vAFzIUHa',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00047@baptisteshalom.ci',
    first_name = 'GOURE BI GOURE JEAN',
    last_name = 'DANIEL',
    updated_at = NOW();

-- Compte parent 47: P00047
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00047@baptisteshalom.ci',
    'Parent GOURE BI GOURE JEAN',
    'de DANIEL',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00047@baptisteshalom.ci',
    first_name = 'Parent GOURE BI GOURE JEAN',
    last_name = 'de DANIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 48: E00048
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00048@baptisteshalom.ci',
    'GRAH MARIE',
    'OCEANE',
    '$2a$10$G5gI8Jh.Xfo7JPwKqqRAs.Lv1Vq53cY2LXz2g4jUK7h2MIl/G9Qxu',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00048@baptisteshalom.ci',
    first_name = 'GRAH MARIE',
    last_name = 'OCEANE',
    updated_at = NOW();

-- Compte parent 48: P00048
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00048@baptisteshalom.ci',
    'Parent GRAH MARIE',
    'de OCEANE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00048@baptisteshalom.ci',
    first_name = 'Parent GRAH MARIE',
    last_name = 'de OCEANE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 49: E00049
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00049@baptisteshalom.ci',
    'GUEI PEAN',
    'MERVEILLE',
    '$2a$10$h8jXIEmiEClD8zs1BtFVVOG3r7rsa6z5BEn9MWJOcg8NP2RQ6c3Sm',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00049@baptisteshalom.ci',
    first_name = 'GUEI PEAN',
    last_name = 'MERVEILLE',
    updated_at = NOW();

-- Compte parent 49: P00049
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00049@baptisteshalom.ci',
    'Parent GUEI PEAN',
    'de MERVEILLE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00049@baptisteshalom.ci',
    first_name = 'Parent GUEI PEAN',
    last_name = 'de MERVEILLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 50: E00050
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00050@baptisteshalom.ci',
    'HOUEZO RODNEY OSCAREL',
    'EDEM',
    '$2a$10$1mDwY956aq0wWWdg0Sx59uloGxcUZM0NsrShS5c09GhfitOTCnvke',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00050@baptisteshalom.ci',
    first_name = 'HOUEZO RODNEY OSCAREL',
    last_name = 'EDEM',
    updated_at = NOW();

-- Compte parent 50: P00050
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00050@baptisteshalom.ci',
    'Parent HOUEZO RODNEY OSCAREL',
    'de EDEM',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00050@baptisteshalom.ci',
    first_name = 'Parent HOUEZO RODNEY OSCAREL',
    last_name = 'de EDEM',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 51: E00051
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00051@baptisteshalom.ci',
    'KAMENAN AMA AUDE',
    'AMBROISINE',
    '$2a$10$HXOqnU1SI2enAQnIyhrbquibsDRwlMKNRZ1YbVV/KHf3ru7NsWBMq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00051@baptisteshalom.ci',
    first_name = 'KAMENAN AMA AUDE',
    last_name = 'AMBROISINE',
    updated_at = NOW();

-- Compte parent 51: P00051
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00051@baptisteshalom.ci',
    'Parent KAMENAN AMA AUDE',
    'de AMBROISINE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00051@baptisteshalom.ci',
    first_name = 'Parent KAMENAN AMA AUDE',
    last_name = 'de AMBROISINE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 52: E00052
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00052@baptisteshalom.ci',
    'KOFFI AMOIN DIVINE',
    'ROXANE',
    '$2a$10$qSpFEYON7uCjkgEy2TtHP.PyXLr4WJ9s.9YvG0IjWi8CF3casrxkG',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00052@baptisteshalom.ci',
    first_name = 'KOFFI AMOIN DIVINE',
    last_name = 'ROXANE',
    updated_at = NOW();

-- Compte parent 52: P00052
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00052@baptisteshalom.ci',
    'Parent KOFFI AMOIN DIVINE',
    'de ROXANE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00052@baptisteshalom.ci',
    first_name = 'Parent KOFFI AMOIN DIVINE',
    last_name = 'de ROXANE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 53: E00053
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00053@baptisteshalom.ci',
    'KONAN AKISSI ANGE',
    'PRUNELLE',
    '$2a$10$VuI/stbaLuh/aVQOgkMKGuqWCzUC9O5DNMGR2IaBKtMB0Z2nUPLPi',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00053@baptisteshalom.ci',
    first_name = 'KONAN AKISSI ANGE',
    last_name = 'PRUNELLE',
    updated_at = NOW();

-- Compte parent 53: P00053
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00053@baptisteshalom.ci',
    'Parent KONAN AKISSI ANGE',
    'de PRUNELLE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00053@baptisteshalom.ci',
    first_name = 'Parent KONAN AKISSI ANGE',
    last_name = 'de PRUNELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 54: E00054
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00054@baptisteshalom.ci',
    'KONAN ISAAC CHRIS',
    'ELISE',
    '$2a$10$/bxAL57/Gl2ITfRLqk2q2usp9BUSl1/DTOJ9LAww80X4vZvf0A6.G',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00054@baptisteshalom.ci',
    first_name = 'KONAN ISAAC CHRIS',
    last_name = 'ELISE',
    updated_at = NOW();

-- Compte parent 54: P00054
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00054@baptisteshalom.ci',
    'Parent KONAN ISAAC CHRIS',
    'de ELISE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00054@baptisteshalom.ci',
    first_name = 'Parent KONAN ISAAC CHRIS',
    last_name = 'de ELISE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 55: E00055
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00055@baptisteshalom.ci',
    'KOUADIO AFFOUE SARAH',
    'SERAPHINE',
    '$2a$10$N7Sp93jp69MzsU/0evgpkOYcDRxkFU8/DpWoyAWbHd6SdNlnNXdvq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00055@baptisteshalom.ci',
    first_name = 'KOUADIO AFFOUE SARAH',
    last_name = 'SERAPHINE',
    updated_at = NOW();

-- Compte parent 55: P00055
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00055@baptisteshalom.ci',
    'Parent KOUADIO AFFOUE SARAH',
    'de SERAPHINE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00055@baptisteshalom.ci',
    first_name = 'Parent KOUADIO AFFOUE SARAH',
    last_name = 'de SERAPHINE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 56: E00056
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00056@baptisteshalom.ci',
    'KOUADIO GEORGES',
    'MEMEL',
    '$2a$10$aYXHztTp9RZ3YTjYtYB4w.jeTPCqrS3cvgRBMvOymzvMblFWbWUii',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00056@baptisteshalom.ci',
    first_name = 'KOUADIO GEORGES',
    last_name = 'MEMEL',
    updated_at = NOW();

-- Compte parent 56: P00056
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00056@baptisteshalom.ci',
    'Parent KOUADIO GEORGES',
    'de MEMEL',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00056@baptisteshalom.ci',
    first_name = 'Parent KOUADIO GEORGES',
    last_name = 'de MEMEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 57: E00057
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00057@baptisteshalom.ci',
    'KOUADIO M’LISS ANGE',
    'MIRABELLE',
    '$2a$10$wmJRfN8p9J9SMTYG.g7fle7ExNoW.KWiRqtPcZcZkFjGquxCGveuO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00057@baptisteshalom.ci',
    first_name = 'KOUADIO M’LISS ANGE',
    last_name = 'MIRABELLE',
    updated_at = NOW();

-- Compte parent 57: P00057
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00057@baptisteshalom.ci',
    'Parent KOUADIO M’LISS ANGE',
    'de MIRABELLE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00057@baptisteshalom.ci',
    first_name = 'Parent KOUADIO M’LISS ANGE',
    last_name = 'de MIRABELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 58: E00058
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00058@baptisteshalom.ci',
    'KOUAKOU BECANTIE',
    'PAUL',
    '$2a$10$8B9ev3bGHGCAkkyjZQji7OEFoS8aZ7yTYSS6K/X4yKiMOWdcBQnOW',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00058@baptisteshalom.ci',
    first_name = 'KOUAKOU BECANTIE',
    last_name = 'PAUL',
    updated_at = NOW();

-- Compte parent 58: P00058
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00058@baptisteshalom.ci',
    'Parent KOUAKOU BECANTIE',
    'de PAUL',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00058@baptisteshalom.ci',
    first_name = 'Parent KOUAKOU BECANTIE',
    last_name = 'de PAUL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 59: E00059
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00059@baptisteshalom.ci',
    'KPOMBLAWOU AFFI MIRA ANGE',
    'PENIEL',
    '$2a$10$5z7S2ODF5abF0F1gMJ5p3uqeLllq7rB/roibnyap5hEuk7tFlwCTO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00059@baptisteshalom.ci',
    first_name = 'KPOMBLAWOU AFFI MIRA ANGE',
    last_name = 'PENIEL',
    updated_at = NOW();

-- Compte parent 59: P00059
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00059@baptisteshalom.ci',
    'Parent KPOMBLAWOU AFFI MIRA ANGE',
    'de PENIEL',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00059@baptisteshalom.ci',
    first_name = 'Parent KPOMBLAWOU AFFI MIRA ANGE',
    last_name = 'de PENIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 60: E00060
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00060@baptisteshalom.ci',
    'MELESS MELAM KETIA',
    'CHANCELLA',
    '$2a$10$x/RcE0nauPItSVcYivwuxOl8mqZBFkOEIXulrdoj/Z65KoqbhaAmO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00060@baptisteshalom.ci',
    first_name = 'MELESS MELAM KETIA',
    last_name = 'CHANCELLA',
    updated_at = NOW();

-- Compte parent 60: P00060
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00060@baptisteshalom.ci',
    'Parent MELESS MELAM KETIA',
    'de CHANCELLA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00060@baptisteshalom.ci',
    first_name = 'Parent MELESS MELAM KETIA',
    last_name = 'de CHANCELLA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 61: E00061
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00061@baptisteshalom.ci',
    'N’GOUAN KOMENAN',
    'HENOCK',
    '$2a$10$MCiaIw3MUVZTwGhz8EtgL.GIiDsusgSEojpOwNo7gRsZ2yQirBOJq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00061@baptisteshalom.ci',
    first_name = 'N’GOUAN KOMENAN',
    last_name = 'HENOCK',
    updated_at = NOW();

-- Compte parent 61: P00061
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00061@baptisteshalom.ci',
    'Parent N’GOUAN KOMENAN',
    'de HENOCK',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00061@baptisteshalom.ci',
    first_name = 'Parent N’GOUAN KOMENAN',
    last_name = 'de HENOCK',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 62: E00062
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00062@baptisteshalom.ci',
    'OUEDRAOGO MARIAM ESTHER',
    'DONATIENNE',
    '$2a$10$QbaWmLiLS6pZRdzJ2XlmUe79fg9hG2JhrhaILj4yPzp66tbHNUZom',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00062@baptisteshalom.ci',
    first_name = 'OUEDRAOGO MARIAM ESTHER',
    last_name = 'DONATIENNE',
    updated_at = NOW();

-- Compte parent 62: P00062
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00062@baptisteshalom.ci',
    'Parent OUEDRAOGO MARIAM ESTHER',
    'de DONATIENNE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00062@baptisteshalom.ci',
    first_name = 'Parent OUEDRAOGO MARIAM ESTHER',
    last_name = 'de DONATIENNE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 63: E00063
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00063@baptisteshalom.ci',
    'TAH LOU FEWI SEPHORA',
    'PRUNELLE',
    '$2a$10$rU1XsW7Ohx5goKTW6BI36uMWjEo2ZciM5lLfnE.Pi5KkbZAZ//90m',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00063@baptisteshalom.ci',
    first_name = 'TAH LOU FEWI SEPHORA',
    last_name = 'PRUNELLE',
    updated_at = NOW();

-- Compte parent 63: P00063
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00063@baptisteshalom.ci',
    'Parent TAH LOU FEWI SEPHORA',
    'de PRUNELLE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00063@baptisteshalom.ci',
    first_name = 'Parent TAH LOU FEWI SEPHORA',
    last_name = 'de PRUNELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 64: E00064
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00064@baptisteshalom.ci',
    'TCHEA ERICK',
    'ANTIKA',
    '$2a$10$oqvWYklIOjnGWSu//PWMleZwc52bYvb7R8E7X8K4EuC3JuMPZcZJ2',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00064@baptisteshalom.ci',
    first_name = 'TCHEA ERICK',
    last_name = 'ANTIKA',
    updated_at = NOW();

-- Compte parent 64: P00064
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00064@baptisteshalom.ci',
    'Parent TCHEA ERICK',
    'de ANTIKA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00064@baptisteshalom.ci',
    first_name = 'Parent TCHEA ERICK',
    last_name = 'de ANTIKA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 65: E00065
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00065@baptisteshalom.ci',
    'TIA MISSEMOND ANGE JOEL',
    'OBED',
    '$2a$10$CCrTCaZS3yrllHZr7Sb62uil5.cAgcywLC1nE4v9E5UbfbJdOOw2y',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00065@baptisteshalom.ci',
    first_name = 'TIA MISSEMOND ANGE JOEL',
    last_name = 'OBED',
    updated_at = NOW();

-- Compte parent 65: P00065
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00065@baptisteshalom.ci',
    'Parent TIA MISSEMOND ANGE JOEL',
    'de OBED',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00065@baptisteshalom.ci',
    first_name = 'Parent TIA MISSEMOND ANGE JOEL',
    last_name = 'de OBED',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 66: E00066
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00066@baptisteshalom.ci',
    'TODOZAN AKOTO MARIE LIESSE',
    'DELICE',
    '$2a$10$U4JnRSmH7aSAqwqG4oCsbO7FvKEINstgd5pnTVUxwazJKWmkMvuF2',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00066@baptisteshalom.ci',
    first_name = 'TODOZAN AKOTO MARIE LIESSE',
    last_name = 'DELICE',
    updated_at = NOW();

-- Compte parent 66: P00066
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00066@baptisteshalom.ci',
    'Parent TODOZAN AKOTO MARIE LIESSE',
    'de DELICE',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00066@baptisteshalom.ci',
    first_name = 'Parent TODOZAN AKOTO MARIE LIESSE',
    last_name = 'de DELICE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 67: E00067
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00067@baptisteshalom.ci',
    'YAPI ADOU',
    'MARC',
    '$2a$10$L39YhaIUYsMITDLBdkThM.f/iqOIWhc4zYH7qgr8iNH0C.IUSf09G',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00067@baptisteshalom.ci',
    first_name = 'YAPI ADOU',
    last_name = 'MARC',
    updated_at = NOW();

-- Compte parent 67: P00067
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00067@baptisteshalom.ci',
    'Parent YAPI ADOU',
    'de MARC',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00067@baptisteshalom.ci',
    first_name = 'Parent YAPI ADOU',
    last_name = 'de MARC',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 68: E00068
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00068@baptisteshalom.ci',
    'YOUZONLOU MAIRA',
    'ESTHER',
    '$2a$10$jrU3kHKC6i0m27y0rsAvxuwm8Yz9ocPiV7Zo0NTQ7kAF6AasntUBS',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00068@baptisteshalom.ci',
    first_name = 'YOUZONLOU MAIRA',
    last_name = 'ESTHER',
    updated_at = NOW();

-- Compte parent 68: P00068
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00068@baptisteshalom.ci',
    'Parent YOUZONLOU MAIRA',
    'de ESTHER',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00068@baptisteshalom.ci',
    first_name = 'Parent YOUZONLOU MAIRA',
    last_name = 'de ESTHER',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 69: E00069
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00069@baptisteshalom.ci',
    'ZEKA ZEBIDA ABIGAEL LESLIE',
    'CARMEL',
    '$2a$10$PTktdKI0DMKFtOA2BXQoqeRpP2cvsY3gbBFbtiPncEEbBqIE2iXCS',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00069@baptisteshalom.ci',
    first_name = 'ZEKA ZEBIDA ABIGAEL LESLIE',
    last_name = 'CARMEL',
    updated_at = NOW();

-- Compte parent 69: P00069
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00069@baptisteshalom.ci',
    'Parent ZEKA ZEBIDA ABIGAEL LESLIE',
    'de CARMEL',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00069@baptisteshalom.ci',
    first_name = 'Parent ZEKA ZEBIDA ABIGAEL LESLIE',
    last_name = 'de CARMEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève 70: E00070
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00070@baptisteshalom.ci',
    'ZOUZOUA GRACE',
    'EMMANUELLA',
    '$2a$10$zzazR0AIINnPpYvcBM89feIb6uQetEzi9b52EcjnutONl79Z5dlQq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00070@baptisteshalom.ci',
    first_name = 'ZOUZOUA GRACE',
    last_name = 'EMMANUELLA',
    updated_at = NOW();

-- Compte parent 70: P00070
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00070@baptisteshalom.ci',
    'Parent ZOUZOUA GRACE',
    'de EMMANUELLA',
    '+2250000000000',
    '$2a$10$OJhV5VQBYSVeg2wwBmV1iu.G1DvXtB0AiOEA.liAcuENWC9cIrV8e',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00070@baptisteshalom.ci',
    first_name = 'Parent ZOUZOUA GRACE',
    last_name = 'de EMMANUELLA',
    contact = '+2250000000000',
    updated_at = NOW();

-- ============================================
-- Lier les comptes utilisateur étudiants aux enregistrements students
-- ============================================
UPDATE students s
JOIN users u ON LOWER(s.student_code) = SUBSTRING_INDEX(SUBSTRING_INDEX(u.email, '@', 1), '.', -1)
SET s.user_id = u.id
WHERE u.role = 'student' AND s.user_id IS NULL;

COMMIT;

-- ============================================
-- FIN DU SCRIPT
-- ============================================
