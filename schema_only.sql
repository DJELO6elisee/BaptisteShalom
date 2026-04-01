-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost:3306
-- Généré le : lun. 15 déc. 2025 à 09:44
-- Version du serveur : 10.11.14-MariaDB-cll-lve
-- Version de PHP : 8.4.15

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `isegroup_gestionscolaire`
--

DELIMITER $$
--
-- Procédures
--
$$

$$

$$

$$

$$

$$

DELIMITER ;

-- --------------------------------------------------------

--
-- Structure de la table `absences`
--

DROP TABLE IF EXISTS `absences`;
CREATE TABLE `absences` (
  `id` int(11) NOT NULL,
  `student_id` int(11) DEFAULT NULL,
  `class_id` int(11) NOT NULL,
  `subject_id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `date` date DEFAULT NULL,
  `reason` text DEFAULT NULL,
  `status` enum('excused','unexcused') DEFAULT 'unexcused',
  `duration_hours` decimal(4,2) NOT NULL DEFAULT 1.00,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `school_year` varchar(20) DEFAULT NULL,
  `semester` varchar(20) DEFAULT NULL,
  `trimester_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `absences`
--


-- --------------------------------------------------------

--
-- Structure de la table `annex_fee_level_amounts`
--

DROP TABLE IF EXISTS `annex_fee_level_amounts`;
CREATE TABLE `annex_fee_level_amounts` (
  `id` int(11) NOT NULL,
  `fee_type_id` int(11) NOT NULL,
  `level_id` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

--
-- Déchargement des données de la table `annex_fee_level_amounts`
--


-- --------------------------------------------------------

--
-- Structure de la table `annex_fee_payments`
--

DROP TABLE IF EXISTS `annex_fee_payments`;
CREATE TABLE `annex_fee_payments` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `fee_type_id` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_date` date NOT NULL,
  `payment_method` enum('cash','check','transfer','mobile_money') DEFAULT 'cash',
  `reference_number` varchar(255) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `status` enum('pending','paid','cancelled') DEFAULT 'pending',
  `school_year` varchar(20) NOT NULL,
  `trimester` varchar(50) DEFAULT NULL,
  `installment_number` int(11) DEFAULT 1,
  `installment_period` varchar(50) DEFAULT NULL,
  `due_date` date DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

--
-- Déchargement des données de la table `annex_fee_payments`
--


-- --------------------------------------------------------

--
-- Structure de la table `annex_fee_refunds`
--

DROP TABLE IF EXISTS `annex_fee_refunds`;
CREATE TABLE `annex_fee_refunds` (
  `id` int(11) NOT NULL,
  `payment_id` int(11) NOT NULL,
  `refund_amount` decimal(10,2) NOT NULL,
  `refund_date` date NOT NULL,
  `refund_reason` text DEFAULT NULL,
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `approved_by` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `annex_fee_types`
--

DROP TABLE IF EXISTS `annex_fee_types`;
CREATE TABLE `annex_fee_types` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL DEFAULT 0.00,
  `is_installment` tinyint(1) DEFAULT 0,
  `installment_period` enum('monthly','weekly','daily','custom') DEFAULT 'monthly',
  `total_installments` int(11) DEFAULT 1,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `is_level_based` tinyint(1) DEFAULT 0 COMMENT 'Indique si le montant dépend du niveau'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

--
-- Déchargement des données de la table `annex_fee_types`
--


-- --------------------------------------------------------

--
-- Structure de la table `check_payments`
--

DROP TABLE IF EXISTS `check_payments`;
CREATE TABLE `check_payments` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `school_year` varchar(20) DEFAULT '2024-2025',
  `amount` decimal(10,2) NOT NULL,
  `check_number` varchar(50) NOT NULL,
  `bank_name` varchar(100) NOT NULL,
  `issue_date` date NOT NULL,
  `payment_type` enum('check','transfer') DEFAULT 'check',
  `status` enum('pending','approved','rejected') DEFAULT 'pending',
  `notes` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `check_payments`
--


-- --------------------------------------------------------

--
-- Structure de la table `classes`
--

DROP TABLE IF EXISTS `classes`;
CREATE TABLE `classes` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `level_id` int(11) DEFAULT NULL,
  `academic_year` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `main_teacher_id` int(11) DEFAULT NULL,
  `timetable_published` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `classes`
--


-- --------------------------------------------------------

--
-- Structure de la table `class_subjects`
--

DROP TABLE IF EXISTS `class_subjects`;
CREATE TABLE `class_subjects` (
  `id` int(11) NOT NULL,
  `class_id` int(11) NOT NULL,
  `subject_id` int(11) NOT NULL,
  `coefficient` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `class_subjects`
--


-- --------------------------------------------------------

--
-- Structure de la table `discount_types`
--

DROP TABLE IF EXISTS `discount_types`;
CREATE TABLE `discount_types` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `percentage` decimal(5,2) DEFAULT 0.00,
  `fixed_amount` decimal(10,2) DEFAULT 0.00,
  `is_percentage` tinyint(1) DEFAULT 1,
  `is_active` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `discount_types`
--


-- --------------------------------------------------------

--
-- Structure de la table `enrollments`
--

DROP TABLE IF EXISTS `enrollments`;
CREATE TABLE `enrollments` (
  `id` int(11) NOT NULL,
  `student_id` int(11) DEFAULT NULL,
  `class_id` int(11) DEFAULT NULL,
  `enrollment_date` date DEFAULT NULL,
  `status` varchar(20) DEFAULT NULL,
  `school_year` varchar(20) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `enrollments`
--


-- --------------------------------------------------------

--
-- Structure de la table `french_sub_subjects`
--

DROP TABLE IF EXISTS `french_sub_subjects`;
CREATE TABLE `french_sub_subjects` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

--
-- Déchargement des données de la table `french_sub_subjects`
--


-- --------------------------------------------------------

--
-- Structure de la table `grades`
--

DROP TABLE IF EXISTS `grades`;
CREATE TABLE `grades` (
  `id` int(11) NOT NULL,
  `student_id` int(11) DEFAULT NULL,
  `class_id` int(11) DEFAULT NULL,
  `grade` decimal(5,2) NOT NULL,
  `semester` varchar(20) DEFAULT NULL,
  `academic_year` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `coefficient` int(11) NOT NULL DEFAULT 1,
  `subject_id` int(11) DEFAULT NULL,
  `is_published` tinyint(1) DEFAULT 0,
  `school_year` varchar(20) DEFAULT NULL,
  `trimester_id` int(11) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `sub_subject_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `grades`
--


-- --------------------------------------------------------

--
-- Structure de la table `installments`
--

DROP TABLE IF EXISTS `installments`;
CREATE TABLE `installments` (
  `id` int(11) NOT NULL,
  `class_id` int(11) NOT NULL,
  `payment_type` enum('assigned','non_assigned') NOT NULL,
  `installment_number` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `due_date` date NOT NULL,
  `percentage` decimal(5,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Structure de la table `installment_payments`
--

DROP TABLE IF EXISTS `installment_payments`;
CREATE TABLE `installment_payments` (
  `id` int(11) NOT NULL,
  `installment_id` int(11) DEFAULT NULL,
  `level_installment_id` int(11) DEFAULT NULL,
  `student_id` int(11) NOT NULL,
  `amount_paid` decimal(10,2) NOT NULL,
  `payment_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `payment_method` varchar(50) DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL,
  `school_year` varchar(20) DEFAULT NULL,
  `balance_carried_forward` decimal(10,2) DEFAULT 0.00,
  `carried_to_installment_id` int(11) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `installment_payments`
--


-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `installment_summary`
-- (Voir ci-dessous la vue réelle)
--
DROP TABLE IF EXISTS `installment_summary`;
DROP VIEW IF EXISTS `installment_summary`;

-- --------------------------------------------------------

--
-- Structure de la table `levels`
--

DROP TABLE IF EXISTS `levels`;
CREATE TABLE `levels` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `display_name` varchar(100) NOT NULL,
  `order_index` int(11) NOT NULL DEFAULT 0,
  `amount` decimal(10,2) DEFAULT NULL COMMENT 'Montant de scolarité pour les étudiants affectés',
  `amount_non_assigned` decimal(10,2) DEFAULT NULL COMMENT 'Montant de scolarité pour les étudiants non affectés',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `registration_fee_assigned` decimal(10,2) DEFAULT NULL COMMENT 'Frais d''inscription pour les étudiants affectés',
  `registration_fee_non_assigned` decimal(10,2) DEFAULT NULL COMMENT 'Frais d''inscription pour les étudiants non affectés'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `levels`
--


-- --------------------------------------------------------

--
-- Structure de la table `level_installments`
--

DROP TABLE IF EXISTS `level_installments`;
CREATE TABLE `level_installments` (
  `id` int(11) NOT NULL,
  `level_id` int(11) NOT NULL,
  `payment_type` varchar(20) DEFAULT NULL,
  `installment_number` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `due_date` date NOT NULL,
  `percentage` decimal(5,2) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `level_installments`
--


-- --------------------------------------------------------

--
-- Structure de la table `notifications`
--

DROP TABLE IF EXISTS `notifications`;
CREATE TABLE `notifications` (
  `id` int(11) NOT NULL,
  `title` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `type` enum('public','class','private') NOT NULL,
  `student_id` int(11) DEFAULT NULL,
  `class_id` int(11) DEFAULT NULL,
  `sender_id` int(11) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `event_date` datetime DEFAULT NULL,
  `subject_id` int(11) DEFAULT NULL,
  `school_year` varchar(9) DEFAULT '2024-2025'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `notifications`
--


-- --------------------------------------------------------

--
-- Structure de la table `payments`
--

DROP TABLE IF EXISTS `payments`;
CREATE TABLE `payments` (
  `id` int(11) NOT NULL,
  `student_id` int(11) DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `original_amount` decimal(10,2) DEFAULT NULL,
  `discount_amount` decimal(10,2) DEFAULT 0.00,
  `payment_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `payment_type` enum('tuition','registration','other') DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `date` datetime NOT NULL DEFAULT current_timestamp(),
  `transaction_id` varchar(255) DEFAULT NULL,
  `payment_method` varchar(50) DEFAULT NULL,
  `school_year` varchar(20) DEFAULT NULL,
  `class_id` int(11) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `payments`
--


--
-- Déclencheurs `payments`
--
DELIMITER $$
CREATE TRIGGER `tr_after_payment_insert_simple` AFTER INSERT ON `payments` FOR EACH ROW BEGIN
    DECLARE v_class_id INT DEFAULT 0;
    DECLARE v_is_assigned TINYINT DEFAULT 0;
    DECLARE v_payment_type VARCHAR(20) DEFAULT '';
    DECLARE v_registration_fee DECIMAL(10,2) DEFAULT 0;
    DECLARE v_total_payments DECIMAL(10,2) DEFAULT 0;
    DECLARE v_surplus_amount DECIMAL(10,2) DEFAULT 0;
    DECLARE v_remaining_surplus DECIMAL(10,2) DEFAULT 0;
    DECLARE v_installment_id INT DEFAULT 0;
    DECLARE v_installment_number INT DEFAULT 0;
    DECLARE v_installment_amount DECIMAL(10,2) DEFAULT 0;
    DECLARE v_amount_to_apply DECIMAL(10,2) DEFAULT 0;
    DECLARE done INT DEFAULT FALSE;
    
    -- Curseur pour parcourir les versements dans l'ordre
    DECLARE installment_cursor CURSOR FOR
        SELECT li.id, li.installment_number, li.amount
        FROM level_installments li
        JOIN classes c ON li.level_id = c.level_id
        WHERE c.id = v_class_id AND li.payment_type = v_payment_type
        ORDER BY li.installment_number;
    
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;

    -- Vérifier si c'est un paiement d'inscription
    IF NEW.status = 'completed' AND NEW.payment_type = 'cash' THEN
        
        -- Récupérer les informations de l'étudiant
        SELECT
            e.class_id,
            COALESCE(sa.is_assigned, 0),
            CASE WHEN COALESCE(sa.is_assigned, 0) = 1 THEN 'assigned' ELSE 'non_assigned' END,
            CASE WHEN COALESCE(sa.is_assigned, 0) = 1 THEN l.registration_fee_assigned ELSE l.registration_fee_non_assigned END
        INTO v_class_id, v_is_assigned, v_payment_type, v_registration_fee
        FROM enrollments e
        JOIN classes c ON e.class_id = c.id
        JOIN levels l ON c.level_id = l.id
        LEFT JOIN student_assignments sa ON e.student_id = sa.student_id AND sa.school_year = e.school_year
        WHERE e.student_id = NEW.student_id
        AND e.status = 'active'
        AND e.school_year = NEW.school_year
        LIMIT 1;

        -- Vérifier si les données ont été trouvées
        IF v_class_id > 0 THEN

            -- Créer les versements selon le statut d'affectation

            -- Calculer le surplus
            SELECT COALESCE(SUM(amount), 0) INTO v_total_payments
            FROM payments
            WHERE student_id = NEW.student_id
            AND school_year = NEW.school_year
            AND status = 'completed';

            SET v_surplus_amount = v_total_payments - v_registration_fee;

            -- Appliquer le surplus sur un ou plusieurs versements si positif
            IF v_surplus_amount > 0 THEN
                SET v_remaining_surplus = v_surplus_amount;

                OPEN installment_cursor;

                surplus_loop: LOOP
                    FETCH installment_cursor INTO v_installment_id, v_installment_number, v_installment_amount;
                    IF done OR v_remaining_surplus <= 0 THEN
                        LEAVE surplus_loop;
                    END IF;

                    -- LOGIQUE CORRIGÉE : 
                    -- 1. Si le surplus peut couvrir entièrement ce versement
                    -- 2. OU si c'est le premier versement et qu'il y a un surplus partiel
                    IF v_remaining_surplus >= v_installment_amount OR v_installment_number = 1 THEN
                        
                        -- Calculer le montant à appliquer sur ce versement
                        SET v_amount_to_apply = LEAST(v_remaining_surplus, v_installment_amount);

                        -- Insérer UN SEUL paiement de surplus pour ce versement

                        -- Mettre à jour le solde du versement
                        UPDATE student_installment_balances
                        SET amount_paid = v_amount_to_apply,
                            balance = total_amount - v_amount_to_apply,
                            last_payment_date = NOW()
                        WHERE student_id = NEW.student_id
                        AND level_installment_id = v_installment_id
                        AND school_year = NEW.school_year;

                        -- Réduire le surplus restant
                        SET v_remaining_surplus = v_remaining_surplus - v_amount_to_apply;

                        -- Si c'est le premier versement et qu'il y a un surplus partiel, arrêter
                        IF v_installment_number = 1 AND v_amount_to_apply < v_installment_amount THEN
                            LEAVE surplus_loop;
                        END IF;
                    ELSE
                        -- Si le surplus ne peut pas couvrir entièrement ce versement, arrêter
                        LEAVE surplus_loop;
                    END IF;

                END LOOP;

                CLOSE installment_cursor;
            END IF;

        END IF;
    END IF;
END
$$
DELIMITER ;

-- --------------------------------------------------------

--
-- Structure de la table `payments_backup`
--

DROP TABLE IF EXISTS `payments_backup`;
CREATE TABLE `payments_backup` (
  `id` int(11) NOT NULL,
  `student_id` int(11) DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `original_amount` decimal(10,2) DEFAULT NULL,
  `discount_amount` decimal(10,2) DEFAULT 0.00,
  `payment_date` timestamp NOT NULL DEFAULT current_timestamp(),
  `payment_type` enum('tuition','registration','other') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `status` enum('pending','completed','failed') CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT 'pending',
  `description` text CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `date` datetime NOT NULL DEFAULT current_timestamp(),
  `transaction_id` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `payment_method` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `school_year` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci DEFAULT NULL,
  `class_id` int(11) DEFAULT NULL,
  `created_by` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

--
-- Déchargement des données de la table `payments_backup`
--


-- --------------------------------------------------------

--
-- Structure de la table `payment_discounts`
--

DROP TABLE IF EXISTS `payment_discounts`;
CREATE TABLE `payment_discounts` (
  `id` int(11) NOT NULL,
  `payment_id` int(11) NOT NULL,
  `student_discount_id` int(11) NOT NULL,
  `discount_amount` decimal(10,2) NOT NULL,
  `applied_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `payment_discounts`
--


-- --------------------------------------------------------

--
-- Structure de la table `published_bulletins`
--

DROP TABLE IF EXISTS `published_bulletins`;
CREATE TABLE `published_bulletins` (
  `id` int(11) NOT NULL,
  `class_id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `semester` varchar(50) NOT NULL,
  `school_year` varchar(20) NOT NULL,
  `published_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `status` enum('published','archived') DEFAULT 'published',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `push_subscriptions`
--

DROP TABLE IF EXISTS `push_subscriptions`;
CREATE TABLE `push_subscriptions` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `subscription_data` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Table pour stocker les abonnements aux notifications push';

-- --------------------------------------------------------

--
-- Structure de la table `report_card_publications`
--

DROP TABLE IF EXISTS `report_card_publications`;
CREATE TABLE `report_card_publications` (
  `id` int(11) NOT NULL,
  `class_id` int(11) NOT NULL,
  `trimester` varchar(32) NOT NULL,
  `school_year` varchar(16) NOT NULL,
  `published` tinyint(1) DEFAULT 0,
  `published_at` datetime DEFAULT NULL,
  `published_by` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `report_card_publications`
--


-- --------------------------------------------------------

--
-- Structure de la table `rooms`
--

DROP TABLE IF EXISTS `rooms`;
CREATE TABLE `rooms` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL COMMENT 'Nom de la salle (ex: Salle 101, Labo Informatique)',
  `capacity` int(11) DEFAULT NULL COMMENT 'Capacité maximale de la salle',
  `room_type` enum('classroom','laboratory','library','gym','auditorium','other') DEFAULT 'classroom' COMMENT 'Type de salle',
  `description` text DEFAULT NULL COMMENT 'Description de la salle',
  `is_active` tinyint(1) DEFAULT 1 COMMENT 'Salle active (1) ou inactive (0)',
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `rooms`
--


-- --------------------------------------------------------

--
-- Structure de la table `schedules`
--

DROP TABLE IF EXISTS `schedules`;
CREATE TABLE `schedules` (
  `id` int(11) NOT NULL,
  `class_id` int(11) DEFAULT NULL,
  `subject_id` int(11) DEFAULT NULL,
  `teacher_id` int(11) DEFAULT NULL,
  `day_of_week` enum('Monday','Tuesday','Wednesday','Thursday','Friday','Saturday') DEFAULT NULL,
  `start_time` time DEFAULT NULL,
  `end_time` time DEFAULT NULL,
  `school_year` varchar(9) DEFAULT '2024-2025',
  `room_id` int(11) NOT NULL COMMENT 'ID de la salle où se déroule le cours'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `schedules`
--


-- --------------------------------------------------------

--
-- Structure de la table `school_years`
--

DROP TABLE IF EXISTS `school_years`;
CREATE TABLE `school_years` (
  `id` int(11) NOT NULL,
  `name` varchar(20) NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `is_active` tinyint(1) DEFAULT 0,
  `is_current` tinyint(1) DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `school_years`
--


-- --------------------------------------------------------

--
-- Structure de la table `settings`
--

DROP TABLE IF EXISTS `settings`;
CREATE TABLE `settings` (
  `id` int(11) NOT NULL,
  `inscriptions_open` tinyint(1) NOT NULL DEFAULT 0,
  `school_year` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `settings`
--


-- --------------------------------------------------------

--
-- Structure de la table `students`
--

DROP TABLE IF EXISTS `students`;
CREATE TABLE `students` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `gender` varchar(10) DEFAULT NULL,
  `nationality` varchar(100) DEFAULT NULL,
  `birth_place` varchar(100) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `registration_number` varchar(50) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `previous_school` varchar(200) DEFAULT NULL,
  `previous_class` varchar(50) DEFAULT NULL,
  `special_needs` text DEFAULT NULL,
  `additional_info` text DEFAULT NULL,
  `registration_mode` varchar(20) DEFAULT NULL,
  `student_code` varchar(20) DEFAULT NULL,
  `parent_code` varchar(20) DEFAULT NULL,
  `parent_first_name` varchar(100) DEFAULT NULL,
  `parent_last_name` varchar(100) DEFAULT NULL,
  `parent_phone` varchar(20) DEFAULT NULL,
  `parent_email` varchar(200) DEFAULT NULL,
  `parent_contact` varchar(200) DEFAULT NULL,
  `photo_path` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `students`
--


-- --------------------------------------------------------

--
-- Structure de la table `student_assignments`
--

DROP TABLE IF EXISTS `student_assignments`;
CREATE TABLE `student_assignments` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `school_year` varchar(20) DEFAULT NULL,
  `is_assigned` tinyint(1) NOT NULL DEFAULT 0,
  `assigned_date` timestamp NULL DEFAULT current_timestamp(),
  `assigned_by` int(11) DEFAULT NULL,
  `notes` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `student_assignments`
--


-- --------------------------------------------------------

--
-- Structure de la table `student_discounts`
--

DROP TABLE IF EXISTS `student_discounts`;
CREATE TABLE `student_discounts` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `discount_type_id` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `percentage` decimal(5,2) DEFAULT 0.00,
  `reason` text DEFAULT NULL,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT 1,
  `approved_by` int(11) DEFAULT NULL,
  `approved_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `school_year` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `student_discounts`
--


-- --------------------------------------------------------

--
-- Structure de la table `student_installment_balances`
--

DROP TABLE IF EXISTS `student_installment_balances`;
CREATE TABLE `student_installment_balances` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `installment_id` int(11) DEFAULT NULL,
  `level_installment_id` int(11) DEFAULT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `amount_paid` decimal(10,2) NOT NULL DEFAULT 0.00,
  `balance` decimal(10,2) NOT NULL DEFAULT 0.00,
  `is_overdue` tinyint(1) NOT NULL DEFAULT 0,
  `last_payment_date` timestamp NULL DEFAULT NULL,
  `school_year` varchar(20) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `student_installment_balances`
--


-- --------------------------------------------------------

--
-- Structure de la table `subjects`
--

DROP TABLE IF EXISTS `subjects`;
CREATE TABLE `subjects` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `type` enum('LITTERAIRES','SCIENTIFIQUES','AUTRES') DEFAULT 'AUTRES'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `subjects`
--


-- --------------------------------------------------------

--
-- Structure de la table `teachers`
--

DROP TABLE IF EXISTS `teachers`;
CREATE TABLE `teachers` (
  `id` int(11) NOT NULL,
  `user_id` int(11) DEFAULT NULL,
  `code` varchar(20) DEFAULT NULL,
  `first_name` varchar(100) NOT NULL,
  `last_name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `hire_date` date DEFAULT NULL,
  `status` enum('active','inactive') DEFAULT 'active',
  `qualification` varchar(255) DEFAULT NULL,
  `address` text DEFAULT NULL,
  `city` varchar(255) DEFAULT NULL,
  `main_class_id` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `teachers`
--


-- --------------------------------------------------------

--
-- Structure de la table `teacher_classes`
--

DROP TABLE IF EXISTS `teacher_classes`;
CREATE TABLE `teacher_classes` (
  `id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `class_id` int(11) NOT NULL,
  `academic_year` varchar(20) DEFAULT NULL,
  `semester` varchar(20) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Structure de la table `teacher_subjects`
--

DROP TABLE IF EXISTS `teacher_subjects`;
CREATE TABLE `teacher_subjects` (
  `id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `subject_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `teacher_subjects`
--


-- --------------------------------------------------------

--
-- Structure de la table `trimesters`
--

DROP TABLE IF EXISTS `trimesters`;
CREATE TABLE `trimesters` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `is_open` tinyint(1) NOT NULL DEFAULT 0,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `trimesters`
--


-- --------------------------------------------------------

--
-- Structure de la table `users`
--

DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `email` varchar(255) NOT NULL,
  `first_name` varchar(100) DEFAULT NULL,
  `last_name` varchar(100) DEFAULT NULL,
  `contact` varchar(20) DEFAULT NULL,
  `civilité` enum('M.','Mme.','Mlle.') DEFAULT 'M.',
  `password` varchar(255) NOT NULL,
  `role` enum('student','secretary','admin','teacher','parent','éducateur','comptable','directeur_etudes','directeur_general','censeur','proviseur','principal','econome') DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `users`
--


-- --------------------------------------------------------

--
-- Structure de la table `user_notifications`
--

DROP TABLE IF EXISTS `user_notifications`;
CREATE TABLE `user_notifications` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `notification_id` int(11) NOT NULL,
  `is_read` tinyint(1) NOT NULL DEFAULT 0,
  `read_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `user_notifications`
--


-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_payment_result`
-- (Voir ci-dessous la vue réelle)
--
DROP TABLE IF EXISTS `v_payment_result`;
DROP VIEW IF EXISTS `v_payment_result`;

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_process_inscription_payment`
-- (Voir ci-dessous la vue réelle)
--
DROP TABLE IF EXISTS `v_process_inscription_payment`;
DROP VIEW IF EXISTS `v_process_inscription_payment`;

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_process_versement_payment`
-- (Voir ci-dessous la vue réelle)
--
DROP TABLE IF EXISTS `v_process_versement_payment`;
DROP VIEW IF EXISTS `v_process_versement_payment`;

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_student_payment_calculated`
-- (Voir ci-dessous la vue réelle)
--
DROP TABLE IF EXISTS `v_student_payment_calculated`;
DROP VIEW IF EXISTS `v_student_payment_calculated`;

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_student_payment_info`
-- (Voir ci-dessous la vue réelle)
--
DROP TABLE IF EXISTS `v_student_payment_info`;
DROP VIEW IF EXISTS `v_student_payment_info`;

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `annex_fee_level_amounts`
--
ALTER TABLE `annex_fee_level_amounts`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_fee_level` (`fee_type_id`,`level_id`),
  ADD KEY `idx_fee_type_id` (`fee_type_id`),
  ADD KEY `idx_level_id` (`level_id`);

--
-- Index pour la table `annex_fee_payments`
--
ALTER TABLE `annex_fee_payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `created_by` (`created_by`),
  ADD KEY `idx_student_id` (`student_id`),
  ADD KEY `idx_fee_type_id` (`fee_type_id`),
  ADD KEY `idx_payment_date` (`payment_date`),
  ADD KEY `idx_school_year` (`school_year`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_installment` (`installment_number`),
  ADD KEY `idx_due_date` (`due_date`);

--
-- Index pour la table `annex_fee_refunds`
--
ALTER TABLE `annex_fee_refunds`
  ADD PRIMARY KEY (`id`),
  ADD KEY `payment_id` (`payment_id`),
  ADD KEY `approved_by` (`approved_by`);

--
-- Index pour la table `annex_fee_types`
--
ALTER TABLE `annex_fee_types`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `check_payments`
--
ALTER TABLE `check_payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_check_payments_student_id` (`student_id`);

--
-- Index pour la table `classes`
--
ALTER TABLE `classes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_classes_level_id` (`level_id`);

--
-- Index pour la table `class_subjects`
--
ALTER TABLE `class_subjects`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_class_subject` (`class_id`,`subject_id`),
  ADD KEY `class_subjects_ibfk_2` (`subject_id`);

--
-- Index pour la table `enrollments`
--
ALTER TABLE `enrollments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `enrollments_created_by_fk` (`created_by`),
  ADD KEY `enrollments_class_id_fk` (`class_id`),
  ADD KEY `idx_enrollments_student_year` (`student_id`,`school_year`,`status`);

--
-- Index pour la table `french_sub_subjects`
--
ALTER TABLE `french_sub_subjects`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Index pour la table `grades`
--
ALTER TABLE `grades`
  ADD PRIMARY KEY (`id`),
  ADD KEY `grades_ibfk_2` (`class_id`),
  ADD KEY `idx_grades_sub_subject` (`sub_subject_id`);

--
-- Index pour la table `installments`
--
ALTER TABLE `installments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `class_id` (`class_id`),
  ADD KEY `payment_type` (`payment_type`),
  ADD KEY `due_date` (`due_date`),
  ADD KEY `idx_installments_class_type` (`class_id`,`payment_type`);

--
-- Index pour la table `installment_payments`
--
ALTER TABLE `installment_payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `installment_id` (`installment_id`),
  ADD KEY `student_id` (`student_id`),
  ADD KEY `payment_date` (`payment_date`),
  ADD KEY `school_year` (`school_year`),
  ADD KEY `installment_payments_ibfk_3` (`carried_to_installment_id`),
  ADD KEY `idx_installment_payments_student_year` (`student_id`,`school_year`),
  ADD KEY `idx_installment_payments_installment` (`installment_id`),
  ADD KEY `idx_level_installment_id` (`level_installment_id`);

--
-- Index pour la table `levels`
--
ALTER TABLE `levels`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uk_level_name` (`name`),
  ADD KEY `idx_levels_registration_fees` (`registration_fee_assigned`,`registration_fee_non_assigned`);

--
-- Index pour la table `level_installments`
--
ALTER TABLE `level_installments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `uk_level_installment` (`level_id`,`payment_type`,`installment_number`),
  ADD KEY `fk_level_installments_level` (`level_id`),
  ADD KEY `idx_level_installments_level_payment` (`level_id`,`payment_type`);

--
-- Index pour la table `notifications`
--
ALTER TABLE `notifications`
  ADD PRIMARY KEY (`id`),
  ADD KEY `notifications_sender_id_fk` (`sender_id`),
  ADD KEY `notifications_student_id_fk` (`student_id`),
  ADD KEY `notifications_class_id_fk` (`class_id`),
  ADD KEY `idx_notifications_school_year` (`school_year`);

--
-- Index pour la table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `payments_created_by_fk` (`created_by`),
  ADD KEY `idx_payments_student_year` (`student_id`,`school_year`,`status`);

--
-- Index pour la table `payment_discounts`
--
ALTER TABLE `payment_discounts`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `published_bulletins`
--
ALTER TABLE `published_bulletins`
  ADD KEY `published_bulletins_ibfk_1` (`class_id`);

--
-- Index pour la table `push_subscriptions`
--
ALTER TABLE `push_subscriptions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `user_id` (`user_id`),
  ADD KEY `created_at` (`created_at`),
  ADD KEY `idx_push_subscriptions_user_id` (`user_id`),
  ADD KEY `idx_push_subscriptions_updated_at` (`updated_at`);

--
-- Index pour la table `rooms`
--
ALTER TABLE `rooms`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_room_name` (`name`);

--
-- Index pour la table `schedules`
--
ALTER TABLE `schedules`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_schedules_room` (`room_id`);

--
-- Index pour la table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`id`),
  ADD KEY `students_user_id_fk` (`user_id`);

--
-- Index pour la table `student_assignments`
--
ALTER TABLE `student_assignments`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_student_year` (`student_id`,`school_year`),
  ADD KEY `student_assignments_student_id_fk` (`student_id`),
  ADD KEY `student_assignments_assigned_by_fk` (`assigned_by`),
  ADD KEY `idx_student_assignments_student_year` (`student_id`,`school_year`);

--
-- Index pour la table `student_discounts`
--
ALTER TABLE `student_discounts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `student_discounts_student_id_fk` (`student_id`),
  ADD KEY `student_discounts_discount_type_id_fk` (`discount_type_id`),
  ADD KEY `student_discounts_approved_by_fk` (`approved_by`);

--
-- Index pour la table `student_installment_balances`
--
ALTER TABLE `student_installment_balances`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_student_installment` (`student_id`,`installment_id`,`school_year`),
  ADD UNIQUE KEY `unique_student_level_installment_year` (`student_id`,`level_installment_id`,`school_year`),
  ADD KEY `installment_id` (`installment_id`),
  ADD KEY `school_year` (`school_year`),
  ADD KEY `is_overdue` (`is_overdue`),
  ADD KEY `idx_student_balances_overdue` (`is_overdue`,`school_year`),
  ADD KEY `idx_student_balances_student` (`student_id`,`school_year`),
  ADD KEY `idx_level_installment_id` (`level_installment_id`),
  ADD KEY `idx_student_installment_balances_student_year` (`student_id`,`school_year`);

--
-- Index pour la table `subjects`
--
ALTER TABLE `subjects`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `teachers`
--
ALTER TABLE `teachers`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `teacher_classes`
--
ALTER TABLE `teacher_classes`
  ADD KEY `teacher_classes_ibfk_2` (`class_id`);

--
-- Index pour la table `teacher_subjects`
--
ALTER TABLE `teacher_subjects`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `trimesters`
--
ALTER TABLE `trimesters`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `annex_fee_level_amounts`
--
ALTER TABLE `annex_fee_level_amounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `annex_fee_payments`
--
ALTER TABLE `annex_fee_payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `annex_fee_refunds`
--
ALTER TABLE `annex_fee_refunds`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `annex_fee_types`
--
ALTER TABLE `annex_fee_types`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `check_payments`
--
ALTER TABLE `check_payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `classes`
--
ALTER TABLE `classes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `class_subjects`
--
ALTER TABLE `class_subjects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `enrollments`
--
ALTER TABLE `enrollments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `french_sub_subjects`
--
ALTER TABLE `french_sub_subjects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `grades`
--
ALTER TABLE `grades`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `installments`
--
ALTER TABLE `installments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `installment_payments`
--
ALTER TABLE `installment_payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `levels`
--
ALTER TABLE `levels`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `level_installments`
--
ALTER TABLE `level_installments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `payment_discounts`
--
ALTER TABLE `payment_discounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `push_subscriptions`
--
ALTER TABLE `push_subscriptions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `rooms`
--
ALTER TABLE `rooms`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `schedules`
--
ALTER TABLE `schedules`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `student_assignments`
--
ALTER TABLE `student_assignments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `student_discounts`
--
ALTER TABLE `student_discounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `student_installment_balances`
--
ALTER TABLE `student_installment_balances`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `subjects`
--
ALTER TABLE `subjects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `teachers`
--
ALTER TABLE `teachers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `teacher_subjects`
--
ALTER TABLE `teacher_subjects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `trimesters`
--
ALTER TABLE `trimesters`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1;

-- --------------------------------------------------------

--
-- Structure de la vue `installment_summary`
--
DROP TABLE IF EXISTS `installment_summary`;
DROP VIEW IF EXISTS `installment_summary`;

CREATE ALGORITHM=UNDEFINED  SQL SECURITY INVOKER VIEW `installment_summary`  AS SELECT `i`.`id` AS `installment_id`, `i`.`class_id` AS `class_id`, `i`.`payment_type` AS `payment_type`, `i`.`installment_number` AS `installment_number`, `i`.`amount` AS `installment_amount`, `i`.`due_date` AS `due_date`, `i`.`percentage` AS `percentage`, `sib`.`student_id` AS `student_id`, `sib`.`total_amount` AS `total_amount`, `sib`.`amount_paid` AS `amount_paid`, `sib`.`balance` AS `balance`, `sib`.`is_overdue` AS `is_overdue`, `sib`.`last_payment_date` AS `last_payment_date`, `sib`.`school_year` AS `school_year`, `c`.`name` AS `class_name`, concat(`st`.`first_name`,' ',`st`.`last_name`) AS `student_name`, `st`.`registration_number` AS `registration_number` FROM (((`installments` `i` join `student_installment_balances` `sib` on(`i`.`id` = `sib`.`installment_id`)) join `classes` `c` on(`i`.`class_id` = `c`.`id`)) join `students` `st` on(`sib`.`student_id` = `st`.`id`)) ORDER BY `i`.`class_id` ASC, `i`.`installment_number` ASC, `st`.`first_name` ASC, `st`.`last_name` ASC ;

-- --------------------------------------------------------

-- Structure de la vue `v_student_payment_info`
--
DROP TABLE IF EXISTS `v_student_payment_info`;
DROP VIEW IF EXISTS `v_student_payment_info`;

CREATE ALGORITHM=UNDEFINED  SQL SECURITY INVOKER VIEW `v_student_payment_info`  AS SELECT `s`.`id` AS `student_id`, concat(`s`.`first_name`,' ',`s`.`last_name`) AS `student_name`, `c`.`name` AS `class_name`, `l`.`display_name` AS `level_name`, `sa`.`is_assigned` AS `student_status`, `l`.`registration_fee_assigned` AS `registration_fee_assigned`, `l`.`registration_fee_non_assigned` AS `registration_fee_non_assigned`, `l`.`amount` AS `amount`, `l`.`amount_non_assigned` AS `amount_non_assigned` FROM ((((`students` `s` join `enrollments` `e` on(`s`.`id` = `e`.`student_id`)) join `classes` `c` on(`e`.`class_id` = `c`.`id`)) join `levels` `l` on(`c`.`level_id` = `l`.`id`)) join `student_assignments` `sa` on(`s`.`id` = `sa`.`student_id` and `sa`.`school_year` = `e`.`school_year`)) WHERE `e`.`status` = 'active' ;

-- --------------------------------------------------------

--
-- Structure de la vue `v_student_payment_calculated`
--
DROP TABLE IF EXISTS `v_student_payment_calculated`;
DROP VIEW IF EXISTS `v_student_payment_calculated`;

CREATE ALGORITHM=UNDEFINED  SQL SECURITY INVOKER VIEW `v_student_payment_calculated`  AS
SELECT
    vspi.student_id AS `student_id`,
    vspi.student_name AS `student_name`,
    vspi.class_name AS `class_name`,
    vspi.level_name AS `level_name`,
    vspi.student_status AS `student_status`,
    COALESCE(vspi.registration_fee_assigned, vspi.registration_fee_non_assigned, 0) AS `minimum_required`,
    COALESCE(vspi.amount, 0) AS `total_tuition`,
    COALESCE(vspi.amount, 0) AS `installment_amount`
FROM `v_student_payment_info` vspi ;

--
-- Structure de la vue `v_payment_result`
--
DROP TABLE IF EXISTS `v_payment_result`;
DROP VIEW IF EXISTS `v_payment_result`;

CREATE ALGORITHM=UNDEFINED  SQL SECURITY INVOKER VIEW `v_payment_result`  AS SELECT 'SUCCESS' AS `status`, `p`.`id` AS `payment_id`, `vpi`.`minimum_required` AS `minimum_required`, CASE WHEN `p`.`amount` >= `vpi`.`minimum_required` THEN `p`.`amount`- `vpi`.`minimum_required` ELSE 0 END AS `surplus_applied`, `vpi`.`total_tuition` AS `total_tuition`, `vpi`.`installment_amount` AS `remaining_tuition` FROM (`payments` `p` join `v_student_payment_calculated` `vpi` on(`p`.`student_id` = `vpi`.`student_id`)) ;

-- --------------------------------------------------------

--
-- Structure de la vue `v_process_inscription_payment`
--
DROP TABLE IF EXISTS `v_process_inscription_payment`;
DROP VIEW IF EXISTS `v_process_inscription_payment`;

CREATE ALGORITHM=UNDEFINED  SQL SECURITY INVOKER VIEW `v_process_inscription_payment`  AS SELECT `p`.`id` AS `payment_id`, `p`.`student_id` AS `student_id`, `p`.`amount` AS `amount`, `p`.`payment_type` AS `payment_type`, `p`.`school_year` AS `school_year`, `vpi`.`minimum_required` AS `minimum_required`, `vpi`.`total_tuition` AS `total_tuition`, `vpi`.`installment_amount` AS `installment_amount`, CASE WHEN `p`.`amount` >= `vpi`.`minimum_required` THEN `p`.`amount`- `vpi`.`minimum_required` ELSE 0 END AS `surplus_amount` FROM (`payments` `p` join `v_student_payment_calculated` `vpi` on(`p`.`student_id` = `vpi`.`student_id`)) WHERE `p`.`payment_type` in ('inscription','finalisation','reinscription') ;

-- --------------------------------------------------------

--
-- Structure de la vue `v_process_versement_payment`
--
DROP TABLE IF EXISTS `v_process_versement_payment`;
DROP VIEW IF EXISTS `v_process_versement_payment`;

CREATE ALGORITHM=UNDEFINED  SQL SECURITY INVOKER VIEW `v_process_versement_payment`  AS SELECT `p`.`id` AS `payment_id`, `p`.`student_id` AS `student_id`, `p`.`amount` AS `amount`, `p`.`payment_type` AS `payment_type`, `p`.`school_year` AS `school_year`, `vpi`.`minimum_required` AS `minimum_required`, `vpi`.`total_tuition` AS `total_tuition`, `vpi`.`installment_amount` AS `installment_amount` FROM (`payments` `p` join `v_student_payment_calculated` `vpi` on(`p`.`student_id` = `vpi`.`student_id`)) WHERE `p`.`payment_type` = 'versement' ;

-- --------------------------------------------------------

--
-- Contraintes pour les tables déchargées
--

--
-- Contraintes pour la table `annex_fee_level_amounts`
--
ALTER TABLE `annex_fee_level_amounts`
  ADD CONSTRAINT `annex_fee_level_amounts_ibfk_1` FOREIGN KEY (`fee_type_id`) REFERENCES `annex_fee_types` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `annex_fee_level_amounts_ibfk_2` FOREIGN KEY (`level_id`) REFERENCES `levels` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `annex_fee_payments`
--
ALTER TABLE `annex_fee_payments`
  ADD CONSTRAINT `annex_fee_payments_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `annex_fee_payments_ibfk_2` FOREIGN KEY (`fee_type_id`) REFERENCES `annex_fee_types` (`id`),
  ADD CONSTRAINT `annex_fee_payments_ibfk_3` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `annex_fee_refunds`
--
ALTER TABLE `annex_fee_refunds`
  ADD CONSTRAINT `annex_fee_refunds_ibfk_1` FOREIGN KEY (`payment_id`) REFERENCES `annex_fee_payments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `annex_fee_refunds_ibfk_2` FOREIGN KEY (`approved_by`) REFERENCES `users` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `check_payments`
--
ALTER TABLE `check_payments`
  ADD CONSTRAINT `fk_check_payments_student_id` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `classes`
--
ALTER TABLE `classes`
  ADD CONSTRAINT `fk_classes_level` FOREIGN KEY (`level_id`) REFERENCES `levels` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Contraintes pour la table `class_subjects`
--
ALTER TABLE `class_subjects`
  ADD CONSTRAINT `class_subjects_ibfk_1` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `class_subjects_ibfk_2` FOREIGN KEY (`subject_id`) REFERENCES `subjects` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `enrollments`
--
ALTER TABLE `enrollments`
  ADD CONSTRAINT `enrollments_class_id_fk` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `enrollments_created_by_fk` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `enrollments_student_id_fk` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `grades`
--
ALTER TABLE `grades`
  ADD CONSTRAINT `fk_grades_french_sub_subject` FOREIGN KEY (`sub_subject_id`) REFERENCES `french_sub_subjects` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `grades_ibfk_2` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`);

--
-- Contraintes pour la table `installments`
--
ALTER TABLE `installments`
  ADD CONSTRAINT `installments_ibfk_1` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `installment_payments`
--
ALTER TABLE `installment_payments`
  ADD CONSTRAINT `installment_payments_ibfk_1` FOREIGN KEY (`installment_id`) REFERENCES `installments` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `installment_payments_ibfk_2` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `installment_payments_ibfk_3` FOREIGN KEY (`carried_to_installment_id`) REFERENCES `installments` (`id`) ON DELETE SET NULL;

--
-- Contraintes pour la table `level_installments`
--
ALTER TABLE `level_installments`
  ADD CONSTRAINT `fk_level_installments_level` FOREIGN KEY (`level_id`) REFERENCES `levels` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `notifications`
--
ALTER TABLE `notifications`
  ADD CONSTRAINT `notifications_class_id_fk` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `notifications_sender_id_fk` FOREIGN KEY (`sender_id`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `notifications_student_id_fk` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Contraintes pour la table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_created_by_fk` FOREIGN KEY (`created_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `payments_student_id_fk` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `published_bulletins`
--
ALTER TABLE `published_bulletins`
  ADD CONSTRAINT `published_bulletins_ibfk_1` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `push_subscriptions`
--
ALTER TABLE `push_subscriptions`
  ADD CONSTRAINT `push_subscriptions_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `schedules`
--
ALTER TABLE `schedules`
  ADD CONSTRAINT `fk_schedules_room` FOREIGN KEY (`room_id`) REFERENCES `rooms` (`id`) ON UPDATE CASCADE;

--
-- Contraintes pour la table `students`
--
ALTER TABLE `students`
  ADD CONSTRAINT `students_user_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `student_assignments`
--
ALTER TABLE `student_assignments`
  ADD CONSTRAINT `student_assignments_assigned_by_fk` FOREIGN KEY (`assigned_by`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `student_assignments_student_id_fk` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Contraintes pour la table `student_installment_balances`
--
ALTER TABLE `student_installment_balances`
  ADD CONSTRAINT `student_installment_balances_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `student_installment_balances_ibfk_2` FOREIGN KEY (`installment_id`) REFERENCES `installments` (`id`) ON DELETE CASCADE;

--
-- Contraintes pour la table `teacher_classes`
--
ALTER TABLE `teacher_classes`
  ADD CONSTRAINT `teacher_classes_ibfk_2` FOREIGN KEY (`class_id`) REFERENCES `classes` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
