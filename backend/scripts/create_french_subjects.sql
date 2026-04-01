-- Script pour créer les sous-matières de français
-- Ce script doit être exécuté dans la base de données

-- 1. Créer la table des sous-matières de français
CREATE TABLE IF NOT EXISTS french_sub_subjects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Insérer les sous-matières de français
INSERT INTO french_sub_subjects (name, description) VALUES
('Grammaire', 'Étude de la structure et des règles de la langue française'),
('Expression écrite', 'Développement des compétences rédactionnelles'),
('Orthographe', 'Maîtrise de l\'écriture correcte des mots')
ON DUPLICATE KEY UPDATE name = VALUES(name);

-- 3. Ajouter la colonne sub_subject_id à la table grades si elle n'existe pas
ALTER TABLE grades 
ADD COLUMN IF NOT EXISTS sub_subject_id INT NULL,
ADD CONSTRAINT fk_grades_french_sub_subject 
    FOREIGN KEY (sub_subject_id) REFERENCES french_sub_subjects(id) 
    ON DELETE SET NULL ON UPDATE CASCADE;

-- 4. Créer un index pour améliorer les performances
CREATE INDEX IF NOT EXISTS idx_grades_sub_subject ON grades(sub_subject_id);

-- 5. Afficher les sous-matières créées
SELECT * FROM french_sub_subjects;
