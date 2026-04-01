# Configuration .htaccess pour baptisteshalom.ci (Passenger)

## Pourquoi vous avez 404 sur /secretary/dashboard

Passenger envoie **toutes** les requêtes à Node (server.js). Les règles RewriteRule qui envoient vers `/index.html` ne s’exécutent pas avant Passenger. C’est donc le **backend Node** qui doit servir le frontend (dossier build React).

Pour que ça marche, il faut :
1. Que le **build React** soit bien présent sur le serveur.
2. Que le backend sache où il se trouve (variable `FRONTEND_BUILD_PATH` ou dossier `public`).

---

## 1. Où est votre build sur le serveur

Votre build React est dans **`public_html/baptisteshalom`** sur le serveur.

Il faut indiquer à Node le **chemin absolu** de ce dossier via la variable **`FRONTEND_BUILD_PATH`** dans le .htaccess (voir section 2).  
Sur un hébergement type cPanel/CloudLinux, le chemin absolu est en général :

```text
/home/VOTRE_UTILISATEUR/public_html/baptisteshalom
```

(Remplacez `VOTRE_UTILISATEUR` par votre vrai utilisateur, souvent `lapetite` d’après votre config Passenger.)

---

## 2. Variables à ajouter dans .htaccess

Dans la section **DO NOT REMOVE OR MODIFY. CLOUDLINUX ENV VARS CONFIGURATION**, ajoutez ces deux lignes (en plus de celles déjà présentes) :

```apache
# DO NOT REMOVE OR MODIFY. CLOUDLINUX ENV VARS CONFIGURATION BEGIN
<IfModule Litespeed>
SetEnv DB_HOST localhost
SetEnv DB_NAME lapetite_baptisteshalom
SetEnv DB_PASSWORD bleaguibahi123
SetEnv DB_USER lapetite_shalom
SetEnv JWT_SECRET Qw3rT!9zXy7pLk@2vB6mN1sDfGhJ8uIoP
# --- Frontend et emails ---
SetEnv FRONTEND_URL https://baptisteshalom.ci
SetEnv FRONTEND_BUILD_PATH /home/lapetite/public_html/baptisteshalom
</IfModule>
# DO NOT REMOVE OR MODIFY. CLOUDLINUX ENV VARS CONFIGURATION END
```

- **FRONTEND_URL** : liens dans les mails (connexion, etc.).
- **FRONTEND_BUILD_PATH** : chemin absolu du dossier qui contient `index.html`. Ici : **`public_html/baptisteshalom`** → `/home/lapetite/public_html/baptisteshalom` (remplacez `lapetite` par votre utilisateur si différent).

---

## 3. Vérifier et redémarrer

1. Vérifier que **`/home/lapetite/public_html/baptisteshalom`** (ou votre chemin) contient bien **`index.html`** et le dossier **`static/`**.
2. Redémarrer l’app Passenger pour recharger les variables d’environnement.
3. Tester : https://baptisteshalom.ci/secretary/dashboard (après connexion).

---

## 4. Règle .htaccess à retirer ou à laisser

La règle qui réécrit vers `index.html` :

```apache
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_URI} !^/api/
RewriteRule . /index.html [L]
```

avec Passenger ne sert pas pour les requêtes déjà prises en charge par Node. Vous pouvez la **laisser** : elle ne gêne pas. Le point critique est que le **dossier du build existe** et que Node le sert (via `./public` ou `FRONTEND_BUILD_PATH`).
