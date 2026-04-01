-- Script SQL pour créer un administrateur par défaut - Collège Baptiste Shalom
-- Exécutez cette requête dans votre base de données MySQL
-- Le hash du mot de passe est généré avec bcryptjs (10 rounds), comme le backend.
-- Mot de passe : Admin123!

-- Vérifier si l'admin existe déjà
SELECT COUNT(*) as count FROM users WHERE email = 'admin@baptisteshalom.ci';

-- Insérer l'administrateur par défaut (colonnes sans created_at/updated_at = valeurs par défaut)
INSERT INTO users (
    email,
    first_name,
    last_name,
    contact,
    civilité,
    password,
    role
) VALUES (
    'admin@baptisteshalom.ci',
    'Admin',
    'Principal',
    '+2250708022424',
    'M.',
    '$2a$10$S44S7zXUW/1DWyD7pudpQeHhQ/jLdu8k3eEEnbCxWhUuEbU6zIF4.',
    'admin'
);

-- Vérifier que l'insertion a réussi
SELECT 
    id,
    email,
    first_name,
    last_name,
    contact,
    civilité,
    role,
    created_at
FROM users 
WHERE email = 'admin@baptisteshalom.ci';

-- Afficher un message de confirmation
SELECT 'Administrateur créé avec succès!' as message;

-- Si l'admin existe déjà avec un mauvais mot de passe, exécutez ceci pour le corriger :
-- UPDATE users SET password = '$2a$10$S44S7zXUW/1DWyD7pudpQeHhQ/jLdu8k3eEEnbCxWhUuEbU6zIF4.' WHERE email = 'admin@baptisteshalom.ci';
