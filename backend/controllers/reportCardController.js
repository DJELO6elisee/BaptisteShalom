const pool = require('../config/database');

// Publier un bulletin
exports.publishReportCard = async(req, res) => {
    const { class_id, trimester, school_year } = req.body;
    const user_id = req.user.id;
    if (!class_id || !trimester || !school_year) {
        return res.status(400).json({ message: "Paramètres manquants." });
    }
    try {
        await pool.query(`
      INSERT INTO report_card_publications (class_id, trimester, school_year, published, published_at, published_by)
      VALUES (?, ?, ?, TRUE, NOW(), ?)
      ON DUPLICATE KEY UPDATE published = TRUE, published_at = NOW(), published_by = ?
    `, [class_id, trimester, school_year, user_id, user_id]);
        res.json({ message: "Bulletin publié avec succès." });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Vérifier si un bulletin est publié
exports.isReportCardPublished = async(req, res) => {
    const { class_id, trimester, school_year } = req.query;
    if (!class_id || !trimester || !school_year) {
        return res.status(400).json({ message: "Paramètres manquants." });
    }
    try {
        const [rows] = await pool.query(
            `SELECT published FROM report_card_publications WHERE class_id = ? AND trimester = ? AND school_year = ?`, [class_id, trimester, school_year]
        );
        res.json({ published: rows[0] && rows[0].published === 1 });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Obtenir les bulletins publiés pour un étudiant (pour les parents et étudiants)
exports.getStudentPublishedBulletins = async(req, res) => {
    const { student_id, school_year } = req.query;
    const user_id = req.user.id;
    const user_role = req.user.role;

    if (!student_id || !school_year) {
        return res.status(400).json({ message: "student_id et school_year sont requis." });
    }

    try {
        // Vérifier que l'utilisateur a le droit de voir les bulletins de cet étudiant
        let canView = false;

        if (user_role === 'student') {
            // L'étudiant ne peut voir que ses propres bulletins
            const [studentCheck] = await pool.query(
                'SELECT id FROM students WHERE id = ? AND user_id = ?', [student_id, user_id]
            );
            canView = studentCheck.length > 0;
        } else if (user_role === 'parent') {
            // Le parent peut voir les bulletins de ses enfants
            // Les parents sont identifiés par leur parent_code dans le token
            const parentCode = req.user.parent_code;
            if (!parentCode) {
                return res.status(403).json({ message: "Code parent non trouvé dans le token." });
            }
            const [parentCheck] = await pool.query(
                'SELECT id FROM students WHERE id = ? AND parent_code = ?', [student_id, parentCode]
            );
            canView = parentCheck.length > 0;
        } else if (user_role === 'admin' || user_role === 'secretary' || user_role === 'teacher') {
            // Les administrateurs, secrétaires et enseignants peuvent voir tous les bulletins
            canView = true;
        }

        if (!canView) {
            return res.status(403).json({ message: "Vous n'avez pas l'autorisation de voir ces bulletins." });
        }

        // Récupérer les bulletins publiés pour cet étudiant
        // D'abord, récupérer la classe de l'étudiant pour l'année scolaire
        const [studentClass] = await pool.query(`
            SELECT e.class_id, c.name as class_name
            FROM enrollments e
            JOIN classes c ON e.class_id = c.id
            WHERE e.student_id = ? AND e.school_year = ? AND e.status = 'active'
        `, [student_id, school_year]);

        if (studentClass.length === 0) {
            return res.json({ bulletins: [] });
        }

        const classId = studentClass[0].class_id;
        const className = studentClass[0].class_name;

        console.log(`[getStudentPublishedBulletins] Étudiant ${student_id}, Classe ${classId} (${className}), Année ${school_year}`);

        // Récupérer les trimestres publiés pour cette classe
        const [publishedTrimesters] = await pool.query(`
            SELECT 
                trimester as semester,
                published_at,
                published_by
            FROM report_card_publications 
            WHERE class_id = ? AND school_year = ? AND published = 1
            ORDER BY 
                CASE 
                    WHEN trimester = '1er trimestre' THEN 1
                    WHEN trimester = '2e trimestre' THEN 2
                    WHEN trimester = '3e trimestre' THEN 3
                    ELSE 4
                END
        `, [classId, school_year]);

        console.log(`[getStudentPublishedBulletins] Trimestres publiés trouvés:`, publishedTrimesters);

        // Formater les résultats pour correspondre à l'interface attendue
        const bulletins = publishedTrimesters.map((trimester) => ({
            id: `${student_id}_${trimester.semester}`,
            semester: trimester.semester,
            published_at: trimester.published_at,
            published_by: trimester.published_by,
            class_name: className,
            student_id: student_id,
            school_year: school_year
        }));

        console.log(`[getStudentPublishedBulletins] Bulletins formatés retournés:`, bulletins);
        res.json({ bulletins });
    } catch (err) {
        console.error('Erreur lors de la récupération des bulletins publiés:', err);
        res.status(500).json({ message: err.message });
    }
};

// Obtenir les détails d'un bulletin publié spécifique
exports.getPublishedBulletinDetails = async(req, res) => {
    const { student_id, semester, school_year } = req.query;
    const user_id = req.user.id;
    const user_role = req.user.role;

    if (!student_id || !semester || !school_year) {
        return res.status(400).json({ message: "student_id, semester et school_year sont requis." });
    }

    try {
        // Vérifier que l'utilisateur a le droit de voir ce bulletin
        let canView = false;

        if (user_role === 'student') {
            const [studentCheck] = await pool.query(
                'SELECT id FROM students WHERE id = ? AND user_id = ?', [student_id, user_id]
            );
            canView = studentCheck.length > 0;
        } else if (user_role === 'parent') {
            // Les parents sont identifiés par leur parent_code dans le token
            const parentCode = req.user.parent_code;
            if (!parentCode) {
                return res.status(403).json({ message: "Code parent non trouvé dans le token." });
            }
            const [parentCheck] = await pool.query(
                'SELECT id FROM students WHERE id = ? AND parent_code = ?', [student_id, parentCode]
            );
            canView = parentCheck.length > 0;
        } else if (user_role === 'admin' || user_role === 'secretary' || user_role === 'teacher') {
            canView = true;
        }

        if (!canView) {
            return res.status(403).json({ message: "Vous n'avez pas l'autorisation de voir ce bulletin." });
        }

        // Vérifier que le bulletin est publié
        const [publishedCheck] = await pool.query(`
            SELECT * FROM published_bulletins 
            WHERE student_id = ? AND semester = ? AND school_year = ? AND status = 'published'
        `, [student_id, semester, school_year]);

        if (publishedCheck.length === 0) {
            return res.status(404).json({ message: "Ce bulletin n'est pas encore publié." });
        }

        // Récupérer les détails du bulletin (notes, moyennes, etc.)
        const [student] = await pool.query(`
            SELECT s.*, c.name as class_name
            FROM students s
            JOIN classes c ON s.class_id = c.id
            WHERE s.id = ?
        `, [student_id]);

        if (student.length === 0) {
            return res.status(404).json({ message: "Étudiant non trouvé." });
        }

        // Récupérer les notes pour ce trimestre
        const [grades] = await pool.query(`
            SELECT 
                g.*,
                sub.name as subject_name,
                sub.coefficient,
                t.last_name as teacher_last_name,
                t.first_name as teacher_first_name
            FROM grades g
            JOIN subjects sub ON g.subject_id = sub.id
            LEFT JOIN teachers t ON sub.teacher_id = t.id
            WHERE g.student_id = ? AND g.semester = ? AND g.school_year = ?
            ORDER BY sub.name ASC
        `, [student_id, semester, school_year]);

        // Récupérer les absences pour ce trimestre
        const [absences] = await pool.query(`
            SELECT 
                COUNT(CASE WHEN is_justified = 1 THEN 1 END) as justified_count,
                COUNT(CASE WHEN is_justified = 0 THEN 1 END) as unjustified_count
            FROM absences 
            WHERE student_id = ? AND semester = ? AND school_year = ?
        `, [student_id, semester, school_year]);

        // Calculer la moyenne trimestrielle
        let totalCoefficient = 0;
        let totalMoyenneCoefficient = 0;
        grades.forEach(grade => {
            const coef = grade.coefficient || 1;
            totalCoefficient += coef;
            totalMoyenneCoefficient += (grade.grade || 0) * coef;
        });
        const moyenneTrimestrielle = totalCoefficient > 0 ? totalMoyenneCoefficient / totalCoefficient : 0;

        // Récupérer le rang de l'étudiant dans la classe pour ce trimestre
        const [rankResult] = await pool.query(`
            SELECT 
                COUNT(*) + 1 as rank,
                (SELECT COUNT(*) FROM students WHERE class_id = ? AND is_active = 1) as total_students
            FROM students s1
            WHERE s1.class_id = ? AND s1.is_active = 1
            AND (
                SELECT AVG(g1.grade * COALESCE(sub1.coefficient, 1))
                FROM grades g1
                JOIN subjects sub1 ON g1.subject_id = sub1.id
                WHERE g1.student_id = s1.id AND g1.semester = ? AND g1.school_year = ?
            ) > (
                SELECT AVG(g2.grade * COALESCE(sub2.coefficient, 1))
                FROM grades g2
                JOIN subjects sub2 ON g2.subject_id = sub2.id
                WHERE g2.student_id = ? AND g2.semester = ? AND g2.school_year = ?
            )
        `, [student[0].class_id, student[0].class_id, semester, school_year, student_id, semester, school_year]);

        const bulletinDetails = {
            student: student[0],
            grades: grades,
            absences: absences[0] || { justified_count: 0, unjustified_count: 0 },
            moyenneTrimestrielle: moyenneTrimestrielle,
            rank: rankResult[0] || { rank: 0, total_students: 0 },
            semester: semester,
            school_year: school_year,
            published_at: publishedCheck[0].published_at
        };

        res.json(bulletinDetails);
    } catch (err) {
        console.error('Erreur lors de la récupération des détails du bulletin:', err);
        res.status(500).json({ message: err.message });
    }
};