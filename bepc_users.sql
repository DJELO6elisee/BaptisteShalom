-- Compte élève BEPC 1: E00636
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00636@baptisteshalom.ci',
    'TRAORE SIAKA DJENE',
    'CHEICK',
    '$2a$10$YmaY0jpXX8UwOp3lk.MRRuN5gnIPMlKsjkCYn3d/M./GjSmGYaoc6',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00636@baptisteshalom.ci',
    first_name = 'TRAORE SIAKA DJENE',
    last_name = 'CHEICK',
    updated_at = NOW();

-- Compte parent BEPC 1: P00636
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00636@baptisteshalom.ci',
    'Parent TRAORE SIAKA DJENE',
    'de CHEICK',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00636@baptisteshalom.ci',
    first_name = 'Parent TRAORE SIAKA DJENE',
    last_name = 'de CHEICK',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 2: E00637
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00637@baptisteshalom.ci',
    'ABROU LOIS OTHINIEL N''GBAMOU',
    'AYMARD',
    '$2a$10$/yDVKvx1sDa3RBNHYqyWY.nc7pM4SqZFV4VMWqHaMMGFh3XZaG0H6',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00637@baptisteshalom.ci',
    first_name = 'ABROU LOIS OTHINIEL N''GBAMOU',
    last_name = 'AYMARD',
    updated_at = NOW();

-- Compte parent BEPC 2: P00637
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00637@baptisteshalom.ci',
    'Parent ABROU LOIS OTHINIEL N''GBAMOU',
    'de AYMARD',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00637@baptisteshalom.ci',
    first_name = 'Parent ABROU LOIS OTHINIEL N''GBAMOU',
    last_name = 'de AYMARD',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 3: E00638
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00638@baptisteshalom.ci',
    'ALLABE ARIIEL',
    'ITAMA',
    '$2a$10$VF4HC6a4gIj4t2.o4ZRHK.YR8KzllppMHrVhzRgjX9Kp7izEk.eRy',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00638@baptisteshalom.ci',
    first_name = 'ALLABE ARIIEL',
    last_name = 'ITAMA',
    updated_at = NOW();

-- Compte parent BEPC 3: P00638
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00638@baptisteshalom.ci',
    'Parent ALLABE ARIIEL',
    'de ITAMA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00638@baptisteshalom.ci',
    first_name = 'Parent ALLABE ARIIEL',
    last_name = 'de ITAMA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 4: E00639
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00639@baptisteshalom.ci',
    'AMAYETE',
    'DAVID',
    '$2a$10$3wcgP2ccpfKUa2eD2kWe4ee.T4vnBY0dRvmiFZlrECYT/HYemCCTC',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00639@baptisteshalom.ci',
    first_name = 'AMAYETE',
    last_name = 'DAVID',
    updated_at = NOW();

-- Compte parent BEPC 4: P00639
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00639@baptisteshalom.ci',
    'Parent AMAYETE',
    'de DAVID',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00639@baptisteshalom.ci',
    first_name = 'Parent AMAYETE',
    last_name = 'de DAVID',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 5: E00640
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00640@baptisteshalom.ci',
    'AMIN TCHIMOU MARIE',
    'JEANNE',
    '$2a$10$pRoKr2TZaWxkkj08tmb0auc7f3MRi/wb7OC.NJ1XsrcvrWS1yxpJe',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00640@baptisteshalom.ci',
    first_name = 'AMIN TCHIMOU MARIE',
    last_name = 'JEANNE',
    updated_at = NOW();

-- Compte parent BEPC 5: P00640
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00640@baptisteshalom.ci',
    'Parent AMIN TCHIMOU MARIE',
    'de JEANNE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00640@baptisteshalom.ci',
    first_name = 'Parent AMIN TCHIMOU MARIE',
    last_name = 'de JEANNE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 6: E00641
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00641@baptisteshalom.ci',
    'ATIOGBE YANNE KEVIN',
    'ELIEL',
    '$2a$10$2xTjmZUJUPM03utw5cLJIuZGQWzRvjywuilQGz4xJAY7uXS5Dd5au',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00641@baptisteshalom.ci',
    first_name = 'ATIOGBE YANNE KEVIN',
    last_name = 'ELIEL',
    updated_at = NOW();

-- Compte parent BEPC 6: P00641
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00641@baptisteshalom.ci',
    'Parent ATIOGBE YANNE KEVIN',
    'de ELIEL',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00641@baptisteshalom.ci',
    first_name = 'Parent ATIOGBE YANNE KEVIN',
    last_name = 'de ELIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 7: E00642
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00642@baptisteshalom.ci',
    'BOKA SESS MESSIE',
    'FOX',
    '$2a$10$vDIFrNa/mQB99LXbLy.I7OD/nwn3reXPvMKO1TnPWgHSXRJPKrnGi',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00642@baptisteshalom.ci',
    first_name = 'BOKA SESS MESSIE',
    last_name = 'FOX',
    updated_at = NOW();

-- Compte parent BEPC 7: P00642
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00642@baptisteshalom.ci',
    'Parent BOKA SESS MESSIE',
    'de FOX',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00642@baptisteshalom.ci',
    first_name = 'Parent BOKA SESS MESSIE',
    last_name = 'de FOX',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 8: E00643
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00643@baptisteshalom.ci',
    'COULIBALY OTHNIEL AMOUR',
    'MESSI',
    '$2a$10$gQ7JTy3PZZYLs97ul1U4pet3EA/QkRvkRRGnSYa7MQUHrCJaaEbwa',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00643@baptisteshalom.ci',
    first_name = 'COULIBALY OTHNIEL AMOUR',
    last_name = 'MESSI',
    updated_at = NOW();

-- Compte parent BEPC 8: P00643
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00643@baptisteshalom.ci',
    'Parent COULIBALY OTHNIEL AMOUR',
    'de MESSI',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00643@baptisteshalom.ci',
    first_name = 'Parent COULIBALY OTHNIEL AMOUR',
    last_name = 'de MESSI',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 9: E00644
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00644@baptisteshalom.ci',
    'COULIBALY',
    'SAMIRA',
    '$2a$10$Wdi3aYPushQc58oaMnwYW.uH7qnurkypVZHEsyODuBHUUytTM8m9q',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00644@baptisteshalom.ci',
    first_name = 'COULIBALY',
    last_name = 'SAMIRA',
    updated_at = NOW();

-- Compte parent BEPC 9: P00644
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00644@baptisteshalom.ci',
    'Parent COULIBALY',
    'de SAMIRA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00644@baptisteshalom.ci',
    first_name = 'Parent COULIBALY',
    last_name = 'de SAMIRA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 10: E00645
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00645@baptisteshalom.ci',
    'DABONE YASMINE',
    'BERNICE',
    '$2a$10$VDF399gGBSkxOvDtVbjFm.KbW40pLub4NLLSZQ/k8wydffdQsjFAG',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00645@baptisteshalom.ci',
    first_name = 'DABONE YASMINE',
    last_name = 'BERNICE',
    updated_at = NOW();

-- Compte parent BEPC 10: P00645
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00645@baptisteshalom.ci',
    'Parent DABONE YASMINE',
    'de BERNICE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00645@baptisteshalom.ci',
    first_name = 'Parent DABONE YASMINE',
    last_name = 'de BERNICE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 11: E00646
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00646@baptisteshalom.ci',
    'DAGBEZOUKOU GRACE',
    'NAOMI',
    '$2a$10$TpEC9clYRwz6LvNqRre8QuQXKf9MgbghAhQjGQvqLtvPMK.ynLwbu',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00646@baptisteshalom.ci',
    first_name = 'DAGBEZOUKOU GRACE',
    last_name = 'NAOMI',
    updated_at = NOW();

-- Compte parent BEPC 11: P00646
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00646@baptisteshalom.ci',
    'Parent DAGBEZOUKOU GRACE',
    'de NAOMI',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00646@baptisteshalom.ci',
    first_name = 'Parent DAGBEZOUKOU GRACE',
    last_name = 'de NAOMI',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 12: E00647
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00647@baptisteshalom.ci',
    'DJADJI',
    'PRINCE',
    '$2a$10$gIlfQx8IZX6vKssTS1MhAu4cRfr7JBNE2vnWlpwi4wV/zuTJHD4w.',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00647@baptisteshalom.ci',
    first_name = 'DJADJI',
    last_name = 'PRINCE',
    updated_at = NOW();

-- Compte parent BEPC 12: P00647
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00647@baptisteshalom.ci',
    'Parent DJADJI',
    'de PRINCE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00647@baptisteshalom.ci',
    first_name = 'Parent DJADJI',
    last_name = 'de PRINCE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 13: E00648
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00648@baptisteshalom.ci',
    'DJIBOKE',
    'KOUADIO',
    '$2a$10$XnTcBCwd88GjRMGhC9vJ3eKbRkkDDpGSGEHcdSy/iU3fZ1ClDe.Iy',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00648@baptisteshalom.ci',
    first_name = 'DJIBOKE',
    last_name = 'KOUADIO',
    updated_at = NOW();

-- Compte parent BEPC 13: P00648
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00648@baptisteshalom.ci',
    'Parent DJIBOKE',
    'de KOUADIO',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00648@baptisteshalom.ci',
    first_name = 'Parent DJIBOKE',
    last_name = 'de KOUADIO',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 14: E00649
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00649@baptisteshalom.ci',
    'DOUA MARIE OPHIR',
    'SYNTICHE',
    '$2a$10$EX53Q.hjrjkrm8cFSCukMeXQXsuDEOPLhLmYNFjd1IGexPMzIQATC',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00649@baptisteshalom.ci',
    first_name = 'DOUA MARIE OPHIR',
    last_name = 'SYNTICHE',
    updated_at = NOW();

-- Compte parent BEPC 14: P00649
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00649@baptisteshalom.ci',
    'Parent DOUA MARIE OPHIR',
    'de SYNTICHE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00649@baptisteshalom.ci',
    first_name = 'Parent DOUA MARIE OPHIR',
    last_name = 'de SYNTICHE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 15: E00650
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00650@baptisteshalom.ci',
    'EFFOLY ADJO MARIE',
    'ORNELLA',
    '$2a$10$wL70FYgU7jhS5KDjtft3nOArbZVohUlAhxIikesXT0flMekBblL2W',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00650@baptisteshalom.ci',
    first_name = 'EFFOLY ADJO MARIE',
    last_name = 'ORNELLA',
    updated_at = NOW();

-- Compte parent BEPC 15: P00650
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00650@baptisteshalom.ci',
    'Parent EFFOLY ADJO MARIE',
    'de ORNELLA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00650@baptisteshalom.ci',
    first_name = 'Parent EFFOLY ADJO MARIE',
    last_name = 'de ORNELLA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 16: E00651
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00651@baptisteshalom.ci',
    'ELOLA SAMUEL',
    'EBENEZER',
    '$2a$10$QzRPoM.2hdCK/o7f.OH81ugCU1AcvCqqXrWiHm8/QKsoT5XJ7PVi2',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00651@baptisteshalom.ci',
    first_name = 'ELOLA SAMUEL',
    last_name = 'EBENEZER',
    updated_at = NOW();

-- Compte parent BEPC 16: P00651
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00651@baptisteshalom.ci',
    'Parent ELOLA SAMUEL',
    'de EBENEZER',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00651@baptisteshalom.ci',
    first_name = 'Parent ELOLA SAMUEL',
    last_name = 'de EBENEZER',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 17: E00652
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00652@baptisteshalom.ci',
    'ESSAN BOUADI AFFIBA MARIE',
    'ANGELLE',
    '$2a$10$r1cb/Q.MWa2LOjoNtFwri.mtRKYR4Z5hXtp21UAxem5DRC.uwTzUe',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00652@baptisteshalom.ci',
    first_name = 'ESSAN BOUADI AFFIBA MARIE',
    last_name = 'ANGELLE',
    updated_at = NOW();

-- Compte parent BEPC 17: P00652
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00652@baptisteshalom.ci',
    'Parent ESSAN BOUADI AFFIBA MARIE',
    'de ANGELLE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00652@baptisteshalom.ci',
    first_name = 'Parent ESSAN BOUADI AFFIBA MARIE',
    last_name = 'de ANGELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 18: E00653
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00653@baptisteshalom.ci',
    'ETTE AKA JEAN',
    'ELIEL',
    '$2a$10$5ZJWou4NaTOiQRfghbzY6.ewp.WvqdJaUbdUo27rpYI2Oox7l2xGG',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00653@baptisteshalom.ci',
    first_name = 'ETTE AKA JEAN',
    last_name = 'ELIEL',
    updated_at = NOW();

-- Compte parent BEPC 18: P00653
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00653@baptisteshalom.ci',
    'Parent ETTE AKA JEAN',
    'de ELIEL',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00653@baptisteshalom.ci',
    first_name = 'Parent ETTE AKA JEAN',
    last_name = 'de ELIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 19: E00654
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00654@baptisteshalom.ci',
    'GAHO GBERON JOANNA',
    'DJIRO',
    '$2a$10$CX0WtNhqCXjEwni9.WFE0entosh.OF0MrlVcIiy/vQBBiWLz.6a22',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00654@baptisteshalom.ci',
    first_name = 'GAHO GBERON JOANNA',
    last_name = 'DJIRO',
    updated_at = NOW();

-- Compte parent BEPC 19: P00654
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00654@baptisteshalom.ci',
    'Parent GAHO GBERON JOANNA',
    'de DJIRO',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00654@baptisteshalom.ci',
    first_name = 'Parent GAHO GBERON JOANNA',
    last_name = 'de DJIRO',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 20: E00655
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00655@baptisteshalom.ci',
    'KARENE',
    'YAYA',
    '$2a$10$6huFOGqXU3ku0CMG/LAob.7FKbfsO9FNhAAFGxgGtmR4VjIBaRqoG',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00655@baptisteshalom.ci',
    first_name = 'KARENE',
    last_name = 'YAYA',
    updated_at = NOW();

-- Compte parent BEPC 20: P00655
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00655@baptisteshalom.ci',
    'Parent KARENE',
    'de YAYA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00655@baptisteshalom.ci',
    first_name = 'Parent KARENE',
    last_name = 'de YAYA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 21: E00656
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00656@baptisteshalom.ci',
    'KEITA ABENAN NAOMIE',
    'DANIELLA',
    '$2a$10$E5DUdCVoytT95veSXgd9ZeZH1a8IgOyrgqG4BmUqKqJprWrQGUj6e',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00656@baptisteshalom.ci',
    first_name = 'KEITA ABENAN NAOMIE',
    last_name = 'DANIELLA',
    updated_at = NOW();

-- Compte parent BEPC 21: P00656
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00656@baptisteshalom.ci',
    'Parent KEITA ABENAN NAOMIE',
    'de DANIELLA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00656@baptisteshalom.ci',
    first_name = 'Parent KEITA ABENAN NAOMIE',
    last_name = 'de DANIELLA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 22: E00657
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00657@baptisteshalom.ci',
    'KONATE',
    'AFFOUSSATOU',
    '$2a$10$CPZaFQChHxqsMTr0hQei2e6HosW/EUH/rHlR1TwVsSTHpW9UEML72',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00657@baptisteshalom.ci',
    first_name = 'KONATE',
    last_name = 'AFFOUSSATOU',
    updated_at = NOW();

-- Compte parent BEPC 22: P00657
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00657@baptisteshalom.ci',
    'Parent KONATE',
    'de AFFOUSSATOU',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00657@baptisteshalom.ci',
    first_name = 'Parent KONATE',
    last_name = 'de AFFOUSSATOU',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 23: E00658
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00658@baptisteshalom.ci',
    'KONE MIRIAM SALI',
    'KIFNELLE',
    '$2a$10$JjSJCjGN6gX7T4FYQJws/.2NmfEvpBBmSCps3WBOKzmJM1Y7p2byC',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00658@baptisteshalom.ci',
    first_name = 'KONE MIRIAM SALI',
    last_name = 'KIFNELLE',
    updated_at = NOW();

-- Compte parent BEPC 23: P00658
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00658@baptisteshalom.ci',
    'Parent KONE MIRIAM SALI',
    'de KIFNELLE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00658@baptisteshalom.ci',
    first_name = 'Parent KONE MIRIAM SALI',
    last_name = 'de KIFNELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 24: E00659
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00659@baptisteshalom.ci',
    'KOUACOU N’DEDE',
    'HANNIELLE',
    '$2a$10$R6Ubh/P86XqsQsl9v9q2ne3g/GNYqSQUL94CdX3aAoOjqmKog4N3u',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00659@baptisteshalom.ci',
    first_name = 'KOUACOU N’DEDE',
    last_name = 'HANNIELLE',
    updated_at = NOW();

-- Compte parent BEPC 24: P00659
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00659@baptisteshalom.ci',
    'Parent KOUACOU N’DEDE',
    'de HANNIELLE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00659@baptisteshalom.ci',
    first_name = 'Parent KOUACOU N’DEDE',
    last_name = 'de HANNIELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 25: E00660
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00660@baptisteshalom.ci',
    'KOUADIO AMON ANNE',
    'LESLIE',
    '$2a$10$LYSOeUVmSSKlyidXa66gZuq8VTM1LFeCElqOhiSgL1mUWNJ0Vesda',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00660@baptisteshalom.ci',
    first_name = 'KOUADIO AMON ANNE',
    last_name = 'LESLIE',
    updated_at = NOW();

-- Compte parent BEPC 25: P00660
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00660@baptisteshalom.ci',
    'Parent KOUADIO AMON ANNE',
    'de LESLIE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00660@baptisteshalom.ci',
    first_name = 'Parent KOUADIO AMON ANNE',
    last_name = 'de LESLIE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 26: E00661
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00661@baptisteshalom.ci',
    'KOUAKOU SOURALEY BEREKIA',
    'PRISCILLE',
    '$2a$10$sAwQa48EpMKk3.ckDB6hrO5hV2AvKLZBjE9VGTTgXun.lzkBwmGO.',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00661@baptisteshalom.ci',
    first_name = 'KOUAKOU SOURALEY BEREKIA',
    last_name = 'PRISCILLE',
    updated_at = NOW();

-- Compte parent BEPC 26: P00661
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00661@baptisteshalom.ci',
    'Parent KOUAKOU SOURALEY BEREKIA',
    'de PRISCILLE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00661@baptisteshalom.ci',
    first_name = 'Parent KOUAKOU SOURALEY BEREKIA',
    last_name = 'de PRISCILLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 27: E00662
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00662@baptisteshalom.ci',
    'KOUAME AHOU',
    'REBECCA',
    '$2a$10$G642kpF2djMIoZyv/jf0O.3wrTjvxy1bYECXAbSEaT2MYzGw.cMGe',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00662@baptisteshalom.ci',
    first_name = 'KOUAME AHOU',
    last_name = 'REBECCA',
    updated_at = NOW();

-- Compte parent BEPC 27: P00662
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00662@baptisteshalom.ci',
    'Parent KOUAME AHOU',
    'de REBECCA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00662@baptisteshalom.ci',
    first_name = 'Parent KOUAME AHOU',
    last_name = 'de REBECCA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 28: E00663
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00663@baptisteshalom.ci',
    'LATH ILHANE',
    'CHRIS',
    '$2a$10$SQzDftEeH2bfGdCXyRodBuxay3kWUd/pkxtCgGpHlR7y5iETAKn42',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00663@baptisteshalom.ci',
    first_name = 'LATH ILHANE',
    last_name = 'CHRIS',
    updated_at = NOW();

-- Compte parent BEPC 28: P00663
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00663@baptisteshalom.ci',
    'Parent LATH ILHANE',
    'de CHRIS',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00663@baptisteshalom.ci',
    first_name = 'Parent LATH ILHANE',
    last_name = 'de CHRIS',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 29: E00664
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00664@baptisteshalom.ci',
    'OUATTARA SANATA',
    'SAMIRA',
    '$2a$10$9.vamGMs4ADfPgW8QOYUTOruY4tsKk/ydpxwK2HQTGte/eHrMh3.W',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00664@baptisteshalom.ci',
    first_name = 'OUATTARA SANATA',
    last_name = 'SAMIRA',
    updated_at = NOW();

-- Compte parent BEPC 29: P00664
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00664@baptisteshalom.ci',
    'Parent OUATTARA SANATA',
    'de SAMIRA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00664@baptisteshalom.ci',
    first_name = 'Parent OUATTARA SANATA',
    last_name = 'de SAMIRA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 30: E00665
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00665@baptisteshalom.ci',
    'SOHOU KOBLY JEAN',
    'JERIEL',
    '$2a$10$ZJ.G/plfvsOJn5tEge28me4baVpkUGCkNbJ5QG4F9AQZBkyHZ4lva',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00665@baptisteshalom.ci',
    first_name = 'SOHOU KOBLY JEAN',
    last_name = 'JERIEL',
    updated_at = NOW();

-- Compte parent BEPC 30: P00665
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00665@baptisteshalom.ci',
    'Parent SOHOU KOBLY JEAN',
    'de JERIEL',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00665@baptisteshalom.ci',
    first_name = 'Parent SOHOU KOBLY JEAN',
    last_name = 'de JERIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 31: E00666
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00666@baptisteshalom.ci',
    'SOTCHOUME',
    'JUNIOR',
    '$2a$10$2C0d7cyP.txeUQt0Bd7dtO/jL6zzYY3KBBST2YGBr2UC2mHBchAdu',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00666@baptisteshalom.ci',
    first_name = 'SOTCHOUME',
    last_name = 'JUNIOR',
    updated_at = NOW();

-- Compte parent BEPC 31: P00666
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00666@baptisteshalom.ci',
    'Parent SOTCHOUME',
    'de JUNIOR',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00666@baptisteshalom.ci',
    first_name = 'Parent SOTCHOUME',
    last_name = 'de JUNIOR',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 32: E00667
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00667@baptisteshalom.ci',
    'TAGNI GRACE',
    'THERESE',
    '$2a$10$cqf3nTfOglaB0Kio6W5y6u8bNVjUpHaEBhHuCyLWBMuOKpZhssU2u',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00667@baptisteshalom.ci',
    first_name = 'TAGNI GRACE',
    last_name = 'THERESE',
    updated_at = NOW();

-- Compte parent BEPC 32: P00667
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00667@baptisteshalom.ci',
    'Parent TAGNI GRACE',
    'de THERESE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00667@baptisteshalom.ci',
    first_name = 'Parent TAGNI GRACE',
    last_name = 'de THERESE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 33: E00668
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00668@baptisteshalom.ci',
    'YEBOUA KELLY',
    'PRINCESSE',
    '$2a$10$CFMjLp/VBAyWERoqBeSLSOp.SJYu8G6SG.F9x0/zCzoYLl7J0v4ya',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00668@baptisteshalom.ci',
    first_name = 'YEBOUA KELLY',
    last_name = 'PRINCESSE',
    updated_at = NOW();

-- Compte parent BEPC 33: P00668
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00668@baptisteshalom.ci',
    'Parent YEBOUA KELLY',
    'de PRINCESSE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00668@baptisteshalom.ci',
    first_name = 'Parent YEBOUA KELLY',
    last_name = 'de PRINCESSE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 34: E00669
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00669@baptisteshalom.ci',
    'ZAOSSON MONNEMAGNON',
    'MURELLE',
    '$2a$10$VaCBkfr9vK.YqzA9ryEZRu03UTaptI4rnSALreN.lR1D66fZIo1dy',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00669@baptisteshalom.ci',
    first_name = 'ZAOSSON MONNEMAGNON',
    last_name = 'MURELLE',
    updated_at = NOW();

-- Compte parent BEPC 34: P00669
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00669@baptisteshalom.ci',
    'Parent ZAOSSON MONNEMAGNON',
    'de MURELLE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00669@baptisteshalom.ci',
    first_name = 'Parent ZAOSSON MONNEMAGNON',
    last_name = 'de MURELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 35: E00670
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00670@baptisteshalom.ci',
    'KABI UZUMA',
    'INNOCENT',
    '$2a$10$VIYFJrG0MoI3yfzTo5Q0xuy1bxclnW048TWiZ.kNaKr6pGIfVDq3C',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00670@baptisteshalom.ci',
    first_name = 'KABI UZUMA',
    last_name = 'INNOCENT',
    updated_at = NOW();

-- Compte parent BEPC 35: P00670
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00670@baptisteshalom.ci',
    'Parent KABI UZUMA',
    'de INNOCENT',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00670@baptisteshalom.ci',
    first_name = 'Parent KABI UZUMA',
    last_name = 'de INNOCENT',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 36: E00671
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00671@baptisteshalom.ci',
    'ABOLE OPELY',
    'ARTHONNE',
    '$2a$10$27r8tjHv3KD..i/mZDFlHeOP74h.VlnJvc8qykb5YTzwCi4mcw8xq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00671@baptisteshalom.ci',
    first_name = 'ABOLE OPELY',
    last_name = 'ARTHONNE',
    updated_at = NOW();

-- Compte parent BEPC 36: P00671
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00671@baptisteshalom.ci',
    'Parent ABOLE OPELY',
    'de ARTHONNE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00671@baptisteshalom.ci',
    first_name = 'Parent ABOLE OPELY',
    last_name = 'de ARTHONNE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 37: E00672
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00672@baptisteshalom.ci',
    'ACOSSI CHRIST',
    'ARON',
    '$2a$10$Ax73B1qBz0IWtD0UG1T41O.G3VXWmw1rH9j87UjWWQiyjRNAq88/y',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00672@baptisteshalom.ci',
    first_name = 'ACOSSI CHRIST',
    last_name = 'ARON',
    updated_at = NOW();

-- Compte parent BEPC 37: P00672
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00672@baptisteshalom.ci',
    'Parent ACOSSI CHRIST',
    'de ARON',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00672@baptisteshalom.ci',
    first_name = 'Parent ACOSSI CHRIST',
    last_name = 'de ARON',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 38: E00673
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00673@baptisteshalom.ci',
    'AKA ADJENIN RUTH JANINE',
    'PRINCESSE',
    '$2a$10$7/hHtZ1DzWJsbdoa6SRQ1uxX8hBLnOVoiTcNt8z1BNQcfCGFOwSpi',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00673@baptisteshalom.ci',
    first_name = 'AKA ADJENIN RUTH JANINE',
    last_name = 'PRINCESSE',
    updated_at = NOW();

-- Compte parent BEPC 38: P00673
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00673@baptisteshalom.ci',
    'Parent AKA ADJENIN RUTH JANINE',
    'de PRINCESSE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00673@baptisteshalom.ci',
    first_name = 'Parent AKA ADJENIN RUTH JANINE',
    last_name = 'de PRINCESSE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 39: E00674
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00674@baptisteshalom.ci',
    'AKA ADOUKO FRASER CHRIST',
    'JONATHAN',
    '$2a$10$Os4LyNeHlpa/cEF/4yrbxOx8.jLZF.zQi9JBeK2AgFE3kEg6EthdK',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00674@baptisteshalom.ci',
    first_name = 'AKA ADOUKO FRASER CHRIST',
    last_name = 'JONATHAN',
    updated_at = NOW();

-- Compte parent BEPC 39: P00674
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00674@baptisteshalom.ci',
    'Parent AKA ADOUKO FRASER CHRIST',
    'de JONATHAN',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00674@baptisteshalom.ci',
    first_name = 'Parent AKA ADOUKO FRASER CHRIST',
    last_name = 'de JONATHAN',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 40: E00675
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00675@baptisteshalom.ci',
    'AMIN ANNE',
    'NOHEMIE',
    '$2a$10$LB8SOWWzIQQByIjm2.Uny.oArJr0c2tWNuQzMl5LLbjsZcFIIcsrO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00675@baptisteshalom.ci',
    first_name = 'AMIN ANNE',
    last_name = 'NOHEMIE',
    updated_at = NOW();

-- Compte parent BEPC 40: P00675
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00675@baptisteshalom.ci',
    'Parent AMIN ANNE',
    'de NOHEMIE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00675@baptisteshalom.ci',
    first_name = 'Parent AMIN ANNE',
    last_name = 'de NOHEMIE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 41: E00676
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00676@baptisteshalom.ci',
    'ATCHIN AMENAN ANE EUNICE',
    'JEMIMA',
    '$2a$10$tnYRQVNzuOKvGdN7tpxIV.ywackIsCWnjC9KSVTBCruKlRxNb8QkO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00676@baptisteshalom.ci',
    first_name = 'ATCHIN AMENAN ANE EUNICE',
    last_name = 'JEMIMA',
    updated_at = NOW();

-- Compte parent BEPC 41: P00676
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00676@baptisteshalom.ci',
    'Parent ATCHIN AMENAN ANE EUNICE',
    'de JEMIMA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00676@baptisteshalom.ci',
    first_name = 'Parent ATCHIN AMENAN ANE EUNICE',
    last_name = 'de JEMIMA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 42: E00677
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00677@baptisteshalom.ci',
    'BANKOLE',
    'ABRAHAM',
    '$2a$10$BFYmmZTYC3PIHTOi3AN5/ezRskAcGrc7amKQB/fnS8WartPmyH9hi',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00677@baptisteshalom.ci',
    first_name = 'BANKOLE',
    last_name = 'ABRAHAM',
    updated_at = NOW();

-- Compte parent BEPC 42: P00677
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00677@baptisteshalom.ci',
    'Parent BANKOLE',
    'de ABRAHAM',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00677@baptisteshalom.ci',
    first_name = 'Parent BANKOLE',
    last_name = 'de ABRAHAM',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 43: E00678
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00678@baptisteshalom.ci',
    'BAYOULOU KOUASSI',
    'MARCUS',
    '$2a$10$yTaftEMdRsTF9JNOs8TkfewKF8cTofVD9yQ0fyDVqei4HSR2gLGvO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00678@baptisteshalom.ci',
    first_name = 'BAYOULOU KOUASSI',
    last_name = 'MARCUS',
    updated_at = NOW();

-- Compte parent BEPC 43: P00678
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00678@baptisteshalom.ci',
    'Parent BAYOULOU KOUASSI',
    'de MARCUS',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00678@baptisteshalom.ci',
    first_name = 'Parent BAYOULOU KOUASSI',
    last_name = 'de MARCUS',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 44: E00679
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00679@baptisteshalom.ci',
    'DAGRI',
    'SAM',
    '$2a$10$77zrVO37jAB/VIGokUlGe.Ixl/h0Dx.v2gQCH58Ws60XvfvQkvHzq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00679@baptisteshalom.ci',
    first_name = 'DAGRI',
    last_name = 'SAM',
    updated_at = NOW();

-- Compte parent BEPC 44: P00679
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00679@baptisteshalom.ci',
    'Parent DAGRI',
    'de SAM',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00679@baptisteshalom.ci',
    first_name = 'Parent DAGRI',
    last_name = 'de SAM',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 45: E00680
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00680@baptisteshalom.ci',
    'DJEDJE ANGE',
    'OTHNEL',
    '$2a$10$UYT8t4Ap7R4NRmyRntwbd.nxYd0txxSF8hNWfJYLSHnV47wQPgkpK',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00680@baptisteshalom.ci',
    first_name = 'DJEDJE ANGE',
    last_name = 'OTHNEL',
    updated_at = NOW();

-- Compte parent BEPC 45: P00680
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00680@baptisteshalom.ci',
    'Parent DJEDJE ANGE',
    'de OTHNEL',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00680@baptisteshalom.ci',
    first_name = 'Parent DJEDJE ANGE',
    last_name = 'de OTHNEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 46: E00681
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00681@baptisteshalom.ci',
    'ESSAN BOUADI N’GESSAN',
    'MARIE',
    '$2a$10$.WLV0DeBiqs7Dc/7y8J81OIozR7j9dNvSl78JVM0NocZO2f0iMfA6',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00681@baptisteshalom.ci',
    first_name = 'ESSAN BOUADI N’GESSAN',
    last_name = 'MARIE',
    updated_at = NOW();

-- Compte parent BEPC 46: P00681
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00681@baptisteshalom.ci',
    'Parent ESSAN BOUADI N’GESSAN',
    'de MARIE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00681@baptisteshalom.ci',
    first_name = 'Parent ESSAN BOUADI N’GESSAN',
    last_name = 'de MARIE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 47: E00682
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00682@baptisteshalom.ci',
    'GOURE BI GOURE JEAN',
    'DANIEL',
    '$2a$10$V19PWTNjikloy8UMGaZ18OvvRJ0XAr2mpLLeeUlPEGZN./p8adhGK',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00682@baptisteshalom.ci',
    first_name = 'GOURE BI GOURE JEAN',
    last_name = 'DANIEL',
    updated_at = NOW();

-- Compte parent BEPC 47: P00682
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00682@baptisteshalom.ci',
    'Parent GOURE BI GOURE JEAN',
    'de DANIEL',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00682@baptisteshalom.ci',
    first_name = 'Parent GOURE BI GOURE JEAN',
    last_name = 'de DANIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 48: E00683
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00683@baptisteshalom.ci',
    'GRAH MARIE',
    'OCEANE',
    '$2a$10$ljZQCMsMrKKCr9z4VbqkBOJIehfmoFMRRUsb7fB4OGTKP4RqEP0h.',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00683@baptisteshalom.ci',
    first_name = 'GRAH MARIE',
    last_name = 'OCEANE',
    updated_at = NOW();

-- Compte parent BEPC 48: P00683
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00683@baptisteshalom.ci',
    'Parent GRAH MARIE',
    'de OCEANE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00683@baptisteshalom.ci',
    first_name = 'Parent GRAH MARIE',
    last_name = 'de OCEANE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 49: E00684
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00684@baptisteshalom.ci',
    'GUEI PEAN',
    'MERVEILLE',
    '$2a$10$uV18FkOi31CyVmd/Mu/8Q.dLhxa5X9tNYK892DwFDXE6.jIwWeR8q',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00684@baptisteshalom.ci',
    first_name = 'GUEI PEAN',
    last_name = 'MERVEILLE',
    updated_at = NOW();

-- Compte parent BEPC 49: P00684
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00684@baptisteshalom.ci',
    'Parent GUEI PEAN',
    'de MERVEILLE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00684@baptisteshalom.ci',
    first_name = 'Parent GUEI PEAN',
    last_name = 'de MERVEILLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 50: E00685
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00685@baptisteshalom.ci',
    'HOUEZO RODNEY OSCAREL',
    'EDEM',
    '$2a$10$sJQpfyb0sSQsEl/.LYPTvuj7RXTxM1l5wuVeuq5Pl2Qo.yL2YEIC6',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00685@baptisteshalom.ci',
    first_name = 'HOUEZO RODNEY OSCAREL',
    last_name = 'EDEM',
    updated_at = NOW();

-- Compte parent BEPC 50: P00685
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00685@baptisteshalom.ci',
    'Parent HOUEZO RODNEY OSCAREL',
    'de EDEM',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00685@baptisteshalom.ci',
    first_name = 'Parent HOUEZO RODNEY OSCAREL',
    last_name = 'de EDEM',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 51: E00686
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00686@baptisteshalom.ci',
    'KAMENAN AMA AUDE',
    'AMBROISINE',
    '$2a$10$eAUbMk253i3aXvQ7GFVbXecos2wSxB.s6idMZL.K2PcdddC0Uegve',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00686@baptisteshalom.ci',
    first_name = 'KAMENAN AMA AUDE',
    last_name = 'AMBROISINE',
    updated_at = NOW();

-- Compte parent BEPC 51: P00686
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00686@baptisteshalom.ci',
    'Parent KAMENAN AMA AUDE',
    'de AMBROISINE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00686@baptisteshalom.ci',
    first_name = 'Parent KAMENAN AMA AUDE',
    last_name = 'de AMBROISINE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 52: E00687
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00687@baptisteshalom.ci',
    'KOFFI AMOIN DIVINE',
    'ROXANE',
    '$2a$10$aKb0FtCxQzCucv.XhXyACOBd49Rae5adwsnW0RyuWksMQZuFGjI6O',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00687@baptisteshalom.ci',
    first_name = 'KOFFI AMOIN DIVINE',
    last_name = 'ROXANE',
    updated_at = NOW();

-- Compte parent BEPC 52: P00687
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00687@baptisteshalom.ci',
    'Parent KOFFI AMOIN DIVINE',
    'de ROXANE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00687@baptisteshalom.ci',
    first_name = 'Parent KOFFI AMOIN DIVINE',
    last_name = 'de ROXANE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 53: E00688
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00688@baptisteshalom.ci',
    'KONAN AKISSI ANGE',
    'PRUNELLE',
    '$2a$10$NFCDScOujIg9O3oapF9g3uxqSBJzJp6tn7s/zY5SnvzbKm/DVHREq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00688@baptisteshalom.ci',
    first_name = 'KONAN AKISSI ANGE',
    last_name = 'PRUNELLE',
    updated_at = NOW();

-- Compte parent BEPC 53: P00688
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00688@baptisteshalom.ci',
    'Parent KONAN AKISSI ANGE',
    'de PRUNELLE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00688@baptisteshalom.ci',
    first_name = 'Parent KONAN AKISSI ANGE',
    last_name = 'de PRUNELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 54: E00689
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00689@baptisteshalom.ci',
    'KONAN ISAAC CHRIS',
    'ELISE',
    '$2a$10$8Q8TtpH.FWEcdIFRAGs1FOp14VW/0o0LHcoFzUVPohC65TsWCj96O',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00689@baptisteshalom.ci',
    first_name = 'KONAN ISAAC CHRIS',
    last_name = 'ELISE',
    updated_at = NOW();

-- Compte parent BEPC 54: P00689
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00689@baptisteshalom.ci',
    'Parent KONAN ISAAC CHRIS',
    'de ELISE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00689@baptisteshalom.ci',
    first_name = 'Parent KONAN ISAAC CHRIS',
    last_name = 'de ELISE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 55: E00690
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00690@baptisteshalom.ci',
    'KOUADIO AFFOUE SARAH',
    'SERAPHINE',
    '$2a$10$bYPrTfprHN2d.sxqJ8A0d.x3A/JXl8stfAPMKm.WzXD9KUq.3HsS.',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00690@baptisteshalom.ci',
    first_name = 'KOUADIO AFFOUE SARAH',
    last_name = 'SERAPHINE',
    updated_at = NOW();

-- Compte parent BEPC 55: P00690
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00690@baptisteshalom.ci',
    'Parent KOUADIO AFFOUE SARAH',
    'de SERAPHINE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00690@baptisteshalom.ci',
    first_name = 'Parent KOUADIO AFFOUE SARAH',
    last_name = 'de SERAPHINE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 56: E00691
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00691@baptisteshalom.ci',
    'KOUADIO GEORGES',
    'MEMEL',
    '$2a$10$t7ldWY2UrLBUOBFTE8/ZqOHrpuYNwWK8qCb4kRofyQoqsFnbDXvNa',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00691@baptisteshalom.ci',
    first_name = 'KOUADIO GEORGES',
    last_name = 'MEMEL',
    updated_at = NOW();

-- Compte parent BEPC 56: P00691
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00691@baptisteshalom.ci',
    'Parent KOUADIO GEORGES',
    'de MEMEL',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00691@baptisteshalom.ci',
    first_name = 'Parent KOUADIO GEORGES',
    last_name = 'de MEMEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 57: E00692
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00692@baptisteshalom.ci',
    'KOUADIO M’LISS ANGE',
    'MIRABELLE',
    '$2a$10$NTAq41QwGnXo8i/mYYgo8u4ZxQNmEVtZ/kgWN9J8nBEq0/om4Svya',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00692@baptisteshalom.ci',
    first_name = 'KOUADIO M’LISS ANGE',
    last_name = 'MIRABELLE',
    updated_at = NOW();

-- Compte parent BEPC 57: P00692
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00692@baptisteshalom.ci',
    'Parent KOUADIO M’LISS ANGE',
    'de MIRABELLE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00692@baptisteshalom.ci',
    first_name = 'Parent KOUADIO M’LISS ANGE',
    last_name = 'de MIRABELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 58: E00693
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00693@baptisteshalom.ci',
    'KOUAKOU BECANTIE',
    'PAUL',
    '$2a$10$EfisU./WuFdVzxq/RlkI9uzH4.wTy97FUEaJbz9/Do8B9YkFJcsBO',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00693@baptisteshalom.ci',
    first_name = 'KOUAKOU BECANTIE',
    last_name = 'PAUL',
    updated_at = NOW();

-- Compte parent BEPC 58: P00693
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00693@baptisteshalom.ci',
    'Parent KOUAKOU BECANTIE',
    'de PAUL',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00693@baptisteshalom.ci',
    first_name = 'Parent KOUAKOU BECANTIE',
    last_name = 'de PAUL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 59: E00694
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00694@baptisteshalom.ci',
    'KPOMBLAWOU AFFI MIRA ANGE',
    'PENIEL',
    '$2a$10$sRsJmM9wlAYRW9U8QhC/quU0x1Ksu.O0Vs9SR8biiva6x5wmAbY/e',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00694@baptisteshalom.ci',
    first_name = 'KPOMBLAWOU AFFI MIRA ANGE',
    last_name = 'PENIEL',
    updated_at = NOW();

-- Compte parent BEPC 59: P00694
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00694@baptisteshalom.ci',
    'Parent KPOMBLAWOU AFFI MIRA ANGE',
    'de PENIEL',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00694@baptisteshalom.ci',
    first_name = 'Parent KPOMBLAWOU AFFI MIRA ANGE',
    last_name = 'de PENIEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 60: E00695
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00695@baptisteshalom.ci',
    'MELESS MELAM KETIA',
    'CHANCELLA',
    '$2a$10$8PZXKvzmr9dzaaN0CdsoD.8KSjRnZaCiBkHVMY5wxnQEWxNQZLSAK',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00695@baptisteshalom.ci',
    first_name = 'MELESS MELAM KETIA',
    last_name = 'CHANCELLA',
    updated_at = NOW();

-- Compte parent BEPC 60: P00695
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00695@baptisteshalom.ci',
    'Parent MELESS MELAM KETIA',
    'de CHANCELLA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00695@baptisteshalom.ci',
    first_name = 'Parent MELESS MELAM KETIA',
    last_name = 'de CHANCELLA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 61: E00696
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00696@baptisteshalom.ci',
    'N’GOUAN KOMENAN',
    'HENOCK',
    '$2a$10$criqmZxW7VVbPapZOu2GRO.CUjCDtzXKH7w1ik3STeM9vwYUHNTW2',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00696@baptisteshalom.ci',
    first_name = 'N’GOUAN KOMENAN',
    last_name = 'HENOCK',
    updated_at = NOW();

-- Compte parent BEPC 61: P00696
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00696@baptisteshalom.ci',
    'Parent N’GOUAN KOMENAN',
    'de HENOCK',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00696@baptisteshalom.ci',
    first_name = 'Parent N’GOUAN KOMENAN',
    last_name = 'de HENOCK',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 62: E00697
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00697@baptisteshalom.ci',
    'OUEDRAOGO MARIAM ESTHER',
    'DONATIENNE',
    '$2a$10$IrHh74NHox.WAc054GP1FenX5vpoGIowudJ3J4XxIwQHFXXQQMlcq',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00697@baptisteshalom.ci',
    first_name = 'OUEDRAOGO MARIAM ESTHER',
    last_name = 'DONATIENNE',
    updated_at = NOW();

-- Compte parent BEPC 62: P00697
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00697@baptisteshalom.ci',
    'Parent OUEDRAOGO MARIAM ESTHER',
    'de DONATIENNE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00697@baptisteshalom.ci',
    first_name = 'Parent OUEDRAOGO MARIAM ESTHER',
    last_name = 'de DONATIENNE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 63: E00698
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00698@baptisteshalom.ci',
    'TAH LOU FEWI SEPHORA',
    'PRUNELLE',
    '$2a$10$cAqn85kcmGWqTsZXbp3/y.NoEsUtBrm64PRfk5SPpP5Uek5Vw/aAa',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00698@baptisteshalom.ci',
    first_name = 'TAH LOU FEWI SEPHORA',
    last_name = 'PRUNELLE',
    updated_at = NOW();

-- Compte parent BEPC 63: P00698
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00698@baptisteshalom.ci',
    'Parent TAH LOU FEWI SEPHORA',
    'de PRUNELLE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00698@baptisteshalom.ci',
    first_name = 'Parent TAH LOU FEWI SEPHORA',
    last_name = 'de PRUNELLE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 64: E00699
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00699@baptisteshalom.ci',
    'TCHEA ERICK',
    'ANTIKA',
    '$2a$10$K.blCvAqUzn6/OFyobTa2uglzVRq0MPyYC5bfeTeo3ekzFnKU6z4q',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00699@baptisteshalom.ci',
    first_name = 'TCHEA ERICK',
    last_name = 'ANTIKA',
    updated_at = NOW();

-- Compte parent BEPC 64: P00699
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00699@baptisteshalom.ci',
    'Parent TCHEA ERICK',
    'de ANTIKA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00699@baptisteshalom.ci',
    first_name = 'Parent TCHEA ERICK',
    last_name = 'de ANTIKA',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 65: E00700
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00700@baptisteshalom.ci',
    'TIA MISSEMOND ANGE JOEL',
    'OBED',
    '$2a$10$ojluqJLDFac.UsczCJlE4.isZusuq8XaDFi62uRr61jdndty44SjG',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00700@baptisteshalom.ci',
    first_name = 'TIA MISSEMOND ANGE JOEL',
    last_name = 'OBED',
    updated_at = NOW();

-- Compte parent BEPC 65: P00700
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00700@baptisteshalom.ci',
    'Parent TIA MISSEMOND ANGE JOEL',
    'de OBED',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00700@baptisteshalom.ci',
    first_name = 'Parent TIA MISSEMOND ANGE JOEL',
    last_name = 'de OBED',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 66: E00701
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00701@baptisteshalom.ci',
    'TODOZAN AKOTO MARIE LIESSE',
    'DELICE',
    '$2a$10$DlFsYr/ywjGLjkDzXjVMReu024uWDeIGWgaXDc.lJkg4yRgEjjuuS',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00701@baptisteshalom.ci',
    first_name = 'TODOZAN AKOTO MARIE LIESSE',
    last_name = 'DELICE',
    updated_at = NOW();

-- Compte parent BEPC 66: P00701
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00701@baptisteshalom.ci',
    'Parent TODOZAN AKOTO MARIE LIESSE',
    'de DELICE',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00701@baptisteshalom.ci',
    first_name = 'Parent TODOZAN AKOTO MARIE LIESSE',
    last_name = 'de DELICE',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 67: E00702
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00702@baptisteshalom.ci',
    'YAPI ADOU',
    'MARC',
    '$2a$10$O9033upRlmws4z6D8vYFmu1UME3Zl3sz9hom57WQDndPrFsJLszba',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00702@baptisteshalom.ci',
    first_name = 'YAPI ADOU',
    last_name = 'MARC',
    updated_at = NOW();

-- Compte parent BEPC 67: P00702
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00702@baptisteshalom.ci',
    'Parent YAPI ADOU',
    'de MARC',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00702@baptisteshalom.ci',
    first_name = 'Parent YAPI ADOU',
    last_name = 'de MARC',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 68: E00703
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00703@baptisteshalom.ci',
    'YOUZONLOU MAIRA',
    'ESTHER',
    '$2a$10$IWdIK45eNq1XOS/9EAo.IeNNUKLaYChqsOMWCAdnWFgEsM6lbs2du',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00703@baptisteshalom.ci',
    first_name = 'YOUZONLOU MAIRA',
    last_name = 'ESTHER',
    updated_at = NOW();

-- Compte parent BEPC 68: P00703
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00703@baptisteshalom.ci',
    'Parent YOUZONLOU MAIRA',
    'de ESTHER',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00703@baptisteshalom.ci',
    first_name = 'Parent YOUZONLOU MAIRA',
    last_name = 'de ESTHER',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 69: E00704
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00704@baptisteshalom.ci',
    'ZEKA ZEBIDA ABIGAEL LESLIE',
    'CARMEL',
    '$2a$10$vFIS4pPZoDwSxHqf2isJAea3Xn8Ccae2PRX383LpgS143O0AeTVtu',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00704@baptisteshalom.ci',
    first_name = 'ZEKA ZEBIDA ABIGAEL LESLIE',
    last_name = 'CARMEL',
    updated_at = NOW();

-- Compte parent BEPC 69: P00704
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00704@baptisteshalom.ci',
    'Parent ZEKA ZEBIDA ABIGAEL LESLIE',
    'de CARMEL',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00704@baptisteshalom.ci',
    first_name = 'Parent ZEKA ZEBIDA ABIGAEL LESLIE',
    last_name = 'de CARMEL',
    contact = '+2250000000000',
    updated_at = NOW();

-- Compte élève BEPC 70: E00705
INSERT INTO users (email, first_name, last_name, password, role, created_at, updated_at)
VALUES (
    'eleve.e00705@baptisteshalom.ci',
    'ZOUZOUA GRACE',
    'EMMANUELLA',
    '$2a$10$JFl7SZKUPCfiCh.alNRk9eE9nf4B6n7OsJsQSxD7oxQOA/.iCyl3O',
    'student',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'eleve.e00705@baptisteshalom.ci',
    first_name = 'ZOUZOUA GRACE',
    last_name = 'EMMANUELLA',
    updated_at = NOW();

-- Compte parent BEPC 70: P00705
INSERT INTO users (email, first_name, last_name, contact, password, role, created_at, updated_at)
VALUES (
    'parent.p00705@baptisteshalom.ci',
    'Parent ZOUZOUA GRACE',
    'de EMMANUELLA',
    '+2250000000000',
    '$2a$10$7vINv2terjBl1Ryh3Oj3A.oeOIJyjp8W7n5FlqY41mFzhk0l.giG.',
    'parent',
    NOW(),
    NOW()
)
ON DUPLICATE KEY UPDATE
    email = 'parent.p00705@baptisteshalom.ci',
    first_name = 'Parent ZOUZOUA GRACE',
    last_name = 'de EMMANUELLA',
    contact = '+2250000000000',
    updated_at = NOW();