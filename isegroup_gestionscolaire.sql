-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Hôte : localhost:3306
-- Généré le : dim. 01 mars 2026 à 14:18
-- Version du serveur : 10.11.15-MariaDB-cll-lve
-- Version de PHP : 8.4.17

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

INSERT INTO `absences` (`id`, `student_id`, `class_id`, `subject_id`, `teacher_id`, `date`, `reason`, `status`, `duration_hours`, `created_at`, `school_year`, `semester`, `trimester_id`) VALUES
(52, 12, 7, 3, 1, '2025-07-11', 'maladie', 'excused', 2.00, '2025-07-11 13:22:55', '2024-2025', '3e trimestre', NULL),
(54, 12, 15, 3, 1, '2023-10-10', 'maladie', 'excused', 2.00, '2025-07-16 20:47:20', '2023-2024', '1er trimestre', NULL),
(72, 38, 7, 7, 5, '2025-08-03', '', 'unexcused', 2.00, '2025-08-03 20:26:28', '2024-2025', '1er trimestre', 1),
(73, 50, 7, 5, 8, '2025-08-03', '', 'unexcused', 3.00, '2025-08-03 22:43:57', '2024-2025', '1er trimestre', 1),
(74, 47, 7, 5, 8, '2025-08-03', '', 'unexcused', 2.00, '2025-08-03 22:44:11', '2024-2025', '1er trimestre', 1),
(75, 38, 7, 5, 8, '2025-08-03', '', 'unexcused', 2.00, '2025-08-03 22:44:22', '2024-2025', '1er trimestre', 1),
(76, 50, 7, 5, 8, '2025-08-03', 'malade', 'excused', 2.00, '2025-08-03 22:47:26', '2024-2025', '1er trimestre', 1),
(77, 38, 7, 5, 8, '2025-08-03', '', 'excused', 99.99, '2025-08-03 22:50:29', '2024-2025', '2 ème trimestre', 3),
(78, 50, 7, 5, 8, '2025-08-03', '', 'excused', 18.00, '2025-08-03 22:50:29', '2024-2025', '2 ème trimestre', 3),
(79, 47, 7, 5, 8, '2025-08-03', '', 'unexcused', 15.00, '2025-08-03 22:50:29', '2024-2025', '2 ème trimestre', 3),
(80, 38, 7, 5, 8, '2025-08-03', '', 'unexcused', 3.00, '2025-08-03 23:11:55', '2024-2025', '3 ème trimestre', 4),
(81, 50, 7, 5, 8, '2025-08-03', '', 'unexcused', 4.00, '2025-08-03 23:11:55', '2024-2025', '3 ème trimestre', 4),
(82, 47, 7, 5, 8, '2025-08-03', '', 'unexcused', 7.00, '2025-08-03 23:11:55', '2024-2025', '3 ème trimestre', 4),
(83, 38, 7, 1, 1, '2025-08-04', '', 'excused', 10.00, '2025-08-04 10:49:32', '2024-2025', '2 ème trimestre', 3),
(84, 38, 7, 1, 1, '2025-08-04', '', 'unexcused', 10.00, '2025-08-04 10:50:14', '2024-2025', '2 ème trimestre', 3),
(0, 38, 7, 1, 1, '2025-08-15', 'Voleur', 'unexcused', 13.00, '2025-08-15 15:28:13', '2024-2025', '1er trimestre', 1),
(0, 97, 15, 6, 7, '2025-08-22', '', 'unexcused', 1.00, '2025-08-22 21:58:48', '2024-2025', '1er trimestre', 1),
(0, 100, 15, 6, 7, '2025-08-22', 'embouteillage', 'excused', 2.00, '2025-08-22 21:58:48', '2024-2025', '1er trimestre', 1),
(0, 102, 15, 6, 7, '2025-08-22', '', 'unexcused', 1.00, '2025-08-22 21:58:48', '2024-2025', '1er trimestre', 1),
(0, 108, 15, 6, 7, '2025-08-22', 'embouteillage', 'excused', 1.00, '2025-08-22 21:58:48', '2024-2025', '1er trimestre', 1),
(0, 107, 15, 6, 7, '2025-08-22', '', 'excused', 2.00, '2025-08-22 21:58:48', '2024-2025', '1er trimestre', 1),
(0, 113, 15, 6, 7, '2025-08-22', '', 'unexcused', 2.00, '2025-08-22 21:58:50', '2024-2025', '1er trimestre', 1),
(0, 108, 15, 8, 6, '2025-08-24', '', 'unexcused', 1.00, '2025-08-24 21:05:53', '2024-2025', '1er trimestre', 1),
(0, 106, 15, 8, 6, '2025-08-24', '', 'unexcused', 1.00, '2025-08-24 21:05:53', '2024-2025', '1er trimestre', 1),
(0, 113, 15, 8, 6, '2025-08-24', 'embouteillage', 'excused', 1.00, '2025-08-24 21:05:53', '2024-2025', '1er trimestre', 1),
(0, 111, 15, 8, 6, '2025-08-24', '', 'unexcused', 1.00, '2025-08-24 21:05:53', '2024-2025', '1er trimestre', 1),
(0, 114, 15, 8, 6, '2025-08-24', 'embouteillage', 'excused', 1.00, '2025-08-24 21:05:53', '2024-2025', '1er trimestre', 1),
(0, 95, 15, 5, 8, '2025-08-24', '', 'excused', 1.00, '2025-08-24 21:56:09', '2024-2025', '1er trimestre', 1),
(0, 97, 15, 5, 8, '2025-08-24', '', 'excused', 1.00, '2025-08-24 21:56:09', '2024-2025', '1er trimestre', 1),
(0, 98, 15, 5, 8, '2025-08-24', '', 'unexcused', 1.00, '2025-08-24 21:56:09', '2024-2025', '1er trimestre', 1),
(0, 100, 15, 5, 8, '2025-08-24', '', 'excused', 1.00, '2025-08-24 21:56:09', '2024-2025', '1er trimestre', 1),
(0, 101, 15, 5, 8, '2025-08-24', '', 'unexcused', 1.00, '2025-08-24 21:56:09', '2024-2025', '1er trimestre', 1),
(0, 128, 7, 1, 1, '2025-09-23', 'Absence', 'unexcused', 2.00, '2025-09-23 17:25:38', '2024-2025', '1er trimestre', 1);

-- --------------------------------------------------------

--
-- Structure de la table `annex_fee_level_amounts`
--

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

INSERT INTO `annex_fee_level_amounts` (`id`, `fee_type_id`, `level_id`, `amount`, `created_at`, `updated_at`) VALUES
(1, 1, 4, 5500.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(2, 1, 3, 5000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(3, 1, 2, 4500.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(4, 1, 1, 4000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(5, 1, 6, 5000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(6, 1, 5, 5000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(7, 1, 7, 5000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(8, 2, 4, 3250.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(9, 2, 3, 3000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(10, 2, 2, 2750.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(11, 2, 1, 2500.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(12, 2, 6, 3000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(13, 2, 5, 3000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(14, 2, 7, 3000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(15, 4, 4, 4500.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(16, 4, 3, 4000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(17, 4, 2, 3500.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(18, 4, 1, 3000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(19, 4, 6, 4000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(20, 4, 5, 4000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01'),
(21, 4, 7, 4000.00, '2025-09-09 00:42:01', '2025-09-09 00:42:01');

-- --------------------------------------------------------

--
-- Structure de la table `annex_fee_payments`
--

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

INSERT INTO `annex_fee_payments` (`id`, `student_id`, `fee_type_id`, `amount`, `payment_date`, `payment_method`, `reference_number`, `description`, `status`, `school_year`, `trimester`, `installment_number`, `installment_period`, `due_date`, `created_by`, `created_at`, `updated_at`) VALUES
(3, 136, 8, 5000.00, '2025-09-09', 'cash', '0954121', 'poiujhfv', 'paid', '2025-2026', '1er trimestre', 1, '', '0000-00-00', 1, '2025-09-09 01:21:03', '2025-09-09 01:21:03'),
(4, 137, 8, 5000.00, '2025-09-09', 'cash', '21520', 'lkjhb', 'paid', '2025-2026', '1er trimestre', 1, '', '0000-00-00', 1, '2025-09-09 01:32:10', '2025-09-09 01:32:10');

-- --------------------------------------------------------

--
-- Structure de la table `annex_fee_refunds`
--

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

INSERT INTO `annex_fee_types` (`id`, `name`, `description`, `amount`, `is_installment`, `installment_period`, `total_installments`, `is_active`, `created_at`, `updated_at`, `is_level_based`) VALUES
(1, 'Frais de transport', 'Transport scolaire', 5000.00, 1, 'monthly', 10, 1, '2025-09-09 00:27:43', '2025-09-09 00:42:01', 1),
(2, 'Frais de cantine', 'Repas de midi', 3000.00, 1, 'monthly', 10, 1, '2025-09-09 00:27:43', '2025-09-09 00:42:01', 1),
(3, 'Frais de bibliothèque', 'Accès à la bibliothèque', 2000.00, 0, 'monthly', 1, 1, '2025-09-09 00:27:43', '2025-09-09 00:27:43', 0),
(4, 'Frais de laboratoire', 'Utilisation des laboratoires', 4000.00, 0, 'monthly', 1, 1, '2025-09-09 00:27:43', '2025-09-09 00:42:01', 1),
(5, 'Frais de sport', 'Activités sportives', 2500.00, 0, 'monthly', 1, 1, '2025-09-09 00:27:43', '2025-09-09 00:27:43', 0),
(6, 'Frais de sortie pédagogique', 'Sorties éducatives', 10000.00, 0, 'monthly', 1, 1, '2025-09-09 00:27:43', '2025-09-09 00:27:43', 0),
(8, 'Frais d\'examen', 'examen', 5000.00, 0, 'monthly', 1, 1, '2025-09-09 00:27:43', '2025-09-09 00:32:15', 0),
(10, 'Frais de diplôme', 'Frais de délivrance de diplôme', 8000.00, 0, 'monthly', 1, 1, '2025-09-09 00:27:43', '2025-09-09 00:27:43', 0);

-- --------------------------------------------------------

--
-- Structure de la table `check_payments`
--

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

INSERT INTO `check_payments` (`id`, `student_id`, `school_year`, `amount`, `check_number`, `bank_name`, `issue_date`, `payment_type`, `status`, `notes`, `created_at`, `updated_at`) VALUES
(5, 55, '2024-2025', 10000.00, 'gfrhgfhj755t', 'ergfhh', '2025-08-22', 'check', 'pending', NULL, '2025-08-04 17:32:13', '2025-08-04 17:32:13'),
(6, 56, '2024-2025', 20000.00, 'CH-5402144MN', 'BACI', '2025-08-04', 'check', 'pending', NULL, '2025-08-04 17:48:23', '2025-08-04 17:48:23'),
(9, 59, '2024-2025', 10000.00, 'C-0515452121Ml', 'BNI', '2025-08-04', 'check', 'pending', NULL, '2025-08-04 18:50:56', '2025-08-04 18:50:56'),
(10, 60, '2024-2025', 21000.00, 'hh', 'hh', '2025-08-27', 'check', 'pending', NULL, '2025-08-04 20:00:36', '2025-08-04 20:00:36'),
(16, 34, '2024-2025', 900.00, 'BC-gbhjuff1545', 'BACI', '2025-08-07', 'check', 'approved', '', '2025-08-07 14:23:54', '2025-08-07 14:24:39'),
(17, 38, '2024-2025', 50000.00, 'cb545451212', 'bni', '2025-08-07', 'transfer', 'approved', NULL, '2025-08-07 15:46:09', '2025-08-07 15:46:09'),
(19, 38, '2024-2025', 2000.00, 'gvv54546', 'bni', '2025-08-07', 'transfer', 'approved', NULL, '2025-08-07 15:54:23', '2025-08-07 15:54:23'),
(20, 38, '2024-2025', 2000.00, 'uyfyh556561', 'baci', '2025-08-07', 'check', 'approved', 'tellement ', '2025-08-07 15:55:03', '2025-08-07 15:58:17'),
(21, 38, '2024-2025', 50000.00, 'BC-0541587896112', 'NCIA', '2025-08-07', 'transfer', 'approved', NULL, '2025-08-07 15:59:28', '2025-08-07 15:59:28'),
(28, 34, '2024-2025', 12000.00, '2525', 'bni', '2025-08-08', 'transfer', 'approved', NULL, '2025-08-08 10:13:06', '2025-08-08 10:13:06'),
(29, 34, '2024-2025', 900.00, '4444', 'bni', '2025-08-08', 'transfer', 'approved', NULL, '2025-08-08 10:18:03', '2025-08-08 10:18:03'),
(33, 38, '2024-2025', 10000.00, '09888', 'BNI', '2025-08-12', 'check', 'approved', 'encaissé', '2025-08-12 21:14:07', '2025-08-12 21:14:43'),
(35, 63, '2024-2025', 20000.00, '010101', 'SIB', '2025-08-13', 'check', 'approved', 'CHEQUE ENCAISSE', '2025-08-13 12:15:22', '2025-08-13 12:17:05'),
(36, 63, '2024-2025', 30000.00, '050505', 'NSIA', '2025-08-13', 'transfer', 'approved', NULL, '2025-08-13 12:20:29', '2025-08-13 12:20:29'),
(37, 42, '2024-2025', 4000.00, 'jhdvs9656323', 'bni', '2025-08-13', 'transfer', 'approved', NULL, '2025-08-13 18:49:23', '2025-08-13 18:49:23'),
(38, 71, '2024-2025', 5000.00, 'bni', '050505', '2025-08-14', 'transfer', 'approved', NULL, '2025-08-14 17:49:17', '2025-08-14 17:49:17'),
(39, 39, '2024-2025', 5000.00, 'bni', '050505', '2025-08-14', 'transfer', 'approved', NULL, '2025-08-14 19:30:17', '2025-08-14 19:30:17'),
(40, 43, '2024-2025', 20000.00, '010101', 'SIB', '2025-08-13', 'check', 'approved', 'cheque ancaissé', '2025-08-14 19:32:26', '2025-08-14 19:33:26'),
(41, 44, '2024-2025', 10000.00, 'bc0518485', 'sdv', '2025-08-17', 'check', 'approved', 'cheque encaissé', '2025-08-17 15:02:56', '2025-08-17 15:06:10'),
(42, 44, '2024-2025', 10000.00, 'bc0154545', 'bni', '2025-08-17', 'transfer', 'approved', NULL, '2025-08-17 15:03:49', '2025-08-17 15:03:49'),
(43, 95, '2024-2025', 10000.00, 'bc5202', 'bni', '2025-08-19', 'check', 'approved', 'chèque encaissé', '2025-08-19 14:12:17', '2025-08-19 14:12:56'),
(44, 39, '2024-2025', 10000.00, 'bc031215', 'bni', '2025-08-19', 'check', 'pending', NULL, '2025-08-19 14:46:32', '2025-08-19 14:46:32'),
(45, 39, '2024-2025', 10000.00, 'bc0218545', 'bni', '2025-08-19', 'check', 'pending', NULL, '2025-08-19 14:48:38', '2025-08-19 14:48:38'),
(46, 12, '2024-2025', 15000.00, '2525', 'BNI', '2025-08-20', 'check', 'approved', 'cheque encaissé', '2025-08-20 13:55:19', '2025-08-20 13:56:37'),
(47, 115, '2024-2025', 30000.00, '123456789', 'SIB', '2025-08-21', 'check', 'approved', 'CHEQUE ENCAISSE', '2025-08-22 12:39:59', '2025-08-22 12:41:35'),
(51, 12, '2024-2025', 11000.00, '123654', 'coris', '2025-08-25', 'check', 'approved', 'encaisse', '2025-08-25 11:31:56', '2025-08-25 11:32:52'),
(59, 116, '2024-2025', 60000.00, 'BC052121313', 'SIB', '2025-08-27', 'check', 'approved', 'qghkbqh', '2025-08-26 22:41:57', '2025-08-26 22:42:50'),
(60, 177, '2025-2026', 10000.00, 'vdjnhbx415151', 'bni', '2025-09-02', 'check', 'approved', 'chèque encaissé', '2025-09-02 18:03:49', '2025-09-02 18:04:21'),
(61, 136, '2025-2026', 10000.00, 'B01242', 'BNI', '2025-09-05', 'check', 'pending', NULL, '2025-09-05 15:21:38', '2025-09-05 15:21:38');

-- --------------------------------------------------------

--
-- Structure de la table `classes`
--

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

INSERT INTO `classes` (`id`, `name`, `level_id`, `academic_year`, `created_at`, `main_teacher_id`, `timetable_published`) VALUES
(1, 'Terminal A1', 7, '2025', '2025-06-18 23:18:37', 67, 0),
(3, '6 éme 1', 1, '2025', '2025-06-18 23:23:33', NULL, 0),
(4, '5 ème1', 2, '2025', '2025-06-18 23:24:45', NULL, 0),
(5, '3ème1', 4, '2025', '2025-06-18 23:25:42', NULL, 0),
(6, '4 ème 1', 3, '2025', '2025-06-19 23:52:46', NULL, 1),
(7, 'seconde A1', 5, '2025', '2025-06-20 00:00:47', 1, 1),
(9, '5ème 2', 2, '2025', '2025-07-02 19:48:24', NULL, 0),
(10, '6 éme 2', 1, '2025', '2025-07-02 19:48:53', NULL, 0),
(11, '3ème 2', 4, '2025', '2025-07-02 19:49:13', NULL, 0),
(12, '4 ème 2', 3, '2025', '2025-07-02 19:49:36', NULL, 0),
(13, 'seconde C1', 5, '2025', '2025-07-02 19:50:14', 22, 0),
(14, 'Première A1', 6, '2025', '2025-07-02 19:58:02', NULL, 0),
(15, 'Première D1', 6, '2025', '2025-07-02 19:58:20', NULL, 0),
(16, '6 ème 5', 1, '2025', '2025-07-11 13:31:48', NULL, 0),
(17, '6 eme 8', 1, '2024-2025', '2025-08-24 02:15:25', 12, 0);

-- --------------------------------------------------------

--
-- Structure de la table `class_subjects`
--

CREATE TABLE `class_subjects` (
  `id` int(11) NOT NULL,
  `class_id` int(11) NOT NULL,
  `subject_id` int(11) NOT NULL,
  `coefficient` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `class_subjects`
--

INSERT INTO `class_subjects` (`id`, `class_id`, `subject_id`, `coefficient`) VALUES
(5, 3, 2, 1),
(6, 3, 1, 3),
(7, 3, 3, 1),
(8, 7, 2, 2),
(9, 7, 3, 2),
(10, 7, 1, 4),
(11, 11, 3, 1),
(12, 1, 5, 3),
(13, 1, 3, 2),
(14, 1, 8, 1),
(15, 7, 10, 2),
(16, 7, 6, 3),
(17, 7, 4, 3),
(18, 7, 8, 2),
(19, 7, 5, 2),
(20, 7, 7, 1),
(21, 14, 1, 3),
(22, 7, 13, 1),
(24, 7, 12, 1),
(26, 7, 11, 1),
(27, 10, 8, 2),
(28, 3, 6, 2),
(29, 3, 10, 2),
(30, 10, 6, 1);

-- --------------------------------------------------------

--
-- Structure de la table `discount_types`
--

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

INSERT INTO `discount_types` (`id`, `name`, `description`, `percentage`, `fixed_amount`, `is_percentage`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Bourse d\'étude', 'Bourse d\'étude pour étudiants méritants', 50.00, 0.00, 1, 1, '2025-07-06 22:46:52', '2025-07-06 22:46:52'),
(2, 'Réduction fratrie', 'Réduction pour les frères et sœurs', 25.00, 0.00, 1, 1, '2025-07-06 22:46:52', '2025-07-06 22:46:52'),
(3, 'Réduction orphelin', 'Réduction pour les orphelins', 100.00, 0.00, 1, 1, '2025-07-06 22:46:52', '2025-07-06 22:46:52'),
(4, 'Réduction handicap', 'Réduction pour les étudiants handicapés', 75.00, 0.00, 1, 1, '2025-07-06 22:46:52', '2025-07-06 22:46:52'),
(5, 'Réduction militaire', 'Réduction pour les enfants de militaires', 30.00, 0.00, 1, 1, '2025-07-06 22:46:52', '2025-07-06 22:46:52'),
(6, 'Réduction fonctionnaire', 'Réduction pour les enfants de fonctionnaires', 20.00, 0.00, 0, 1, '2025-07-06 22:46:52', '2025-08-12 09:30:23'),
(7, 'Prise en charge partielle', 'Prise en charge partielle par une organisation', 0.00, 0.00, 0, 1, '2025-07-06 22:46:52', '2025-07-06 22:46:52'),
(8, 'Prise en charge totale', 'Prise en charge totale par une organisation', 100.00, 0.00, 1, 1, '2025-07-06 22:46:52', '2025-07-06 22:46:52'),
(9, 'Mairie cocody', NULL, 0.00, 0.00, 0, 1, '2025-07-07 21:07:40', '2025-08-04 02:59:02');

-- --------------------------------------------------------

--
-- Structure de la table `enrollments`
--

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

INSERT INTO `enrollments` (`id`, `student_id`, `class_id`, `enrollment_date`, `status`, `school_year`, `created_by`) VALUES
(48, 12, 7, '2025-07-16', 'active', '2023-2024', 1),
(93, 34, 3, '2025-08-07', 'active', '2024-2025', 1),
(97, 38, 7, '2025-08-17', 'active', '2024-2025', 1),
(98, 39, 15, '2025-08-03', 'active', '2024-2025', 1),
(100, 41, 3, '2025-08-22', 'active', '2024-2025', 1),
(101, 42, 9, '2025-08-03', 'active', '2024-2025', 1),
(102, 43, 4, '2025-08-03', 'active', '2024-2025', 1),
(103, 44, 4, '2025-08-03', 'active', '2024-2025', 1),
(104, 45, 12, '2025-08-03', 'active', '2024-2025', 1),
(105, 46, 5, '2025-08-03', 'active', '2024-2025', 1),
(106, 47, 7, '2025-08-04', 'active', '2024-2025', 1),
(107, 48, 14, '2025-08-03', 'active', '2024-2025', 1),
(108, 49, 1, '2025-08-03', 'active', '2024-2025', 1),
(109, 50, 7, '2025-09-06', 'active', '2024-2025', 1),
(110, 51, 7, '2025-08-04', 'active', '2024-2025', 1),
(112, 53, 7, '2025-08-22', 'active', '2024-2025', 1),
(113, 54, 7, '2025-08-22', 'active', '2024-2025', 1),
(114, 55, 7, '2025-08-04', 'active', '2024-2025', 1),
(115, 56, 14, '2025-08-04', 'active', '2024-2025', 1),
(118, 59, 3, '2025-08-04', 'active', '2024-2025', 1),
(119, 60, 7, '2025-08-04', 'active', '2024-2025', 1),
(120, 61, 14, '2025-08-07', 'active', '2024-2025', 1),
(124, 62, 10, '2025-08-22', 'active', '2024-2025', 1),
(125, 63, 7, '2025-08-15', 'active', '2024-2025', 1),
(126, 64, 4, '2025-08-14', 'active', '2024-2025', 1),
(127, 70, 14, '2025-08-22', 'active', '2024-2025', 1),
(128, 71, 14, '2025-08-15', 'active', '2024-2025', 1),
(129, 73, 4, '2025-08-14', 'active', '2024-2025', 1),
(131, 72, 9, '2025-08-15', 'active', '2024-2025', 1),
(132, 74, 10, '2025-08-15', 'active', '2024-2025', 1),
(134, 76, 14, '2025-08-16', 'active', '2024-2025', 1),
(138, 79, 14, '2025-08-17', 'active', '2024-2025', 1),
(151, 95, 15, '2025-08-19', 'active', '2024-2025', 1),
(152, 96, 3, '2025-08-20', 'active', '2024-2025', 1),
(153, 97, 15, '2025-08-20', 'active', '2024-2025', 1),
(154, 98, 15, '2025-08-20', 'active', '2024-2025', 1),
(155, 99, 15, '2025-08-20', 'active', '2024-2025', 1),
(156, 100, 15, '2025-08-21', 'active', '2024-2025', 1),
(157, 101, 15, '2025-08-21', 'active', '2024-2025', 1),
(158, 102, 15, '2025-08-21', 'active', '2024-2025', 1),
(159, 103, 15, '2025-08-21', 'active', '2024-2025', 1),
(160, 104, 15, '2025-08-21', 'active', '2024-2025', 1),
(161, 105, 15, '2025-08-21', 'active', '2024-2025', 1),
(162, 106, 15, '2025-08-21', 'active', '2024-2025', 1),
(163, 107, 15, '2025-08-21', 'active', '2024-2025', 1),
(164, 108, 15, '2025-08-21', 'active', '2024-2025', 1),
(165, 109, 15, '2025-08-21', 'active', '2024-2025', 1),
(166, 110, 15, '2025-08-21', 'active', '2024-2025', 1),
(167, 111, 15, '2025-08-21', 'active', '2024-2025', 1),
(168, 112, 15, '2025-08-21', 'active', '2024-2025', 1),
(169, 113, 15, '2025-08-21', 'active', '2024-2025', 1),
(170, 114, 15, '2025-08-21', 'active', '2024-2025', 1),
(171, 115, 7, '2025-08-22', 'active', '2024-2025', 1),
(172, 116, 7, '2025-08-25', 'active', '2024-2025', 1),
(173, 117, 14, '2025-08-25', 'active', '2024-2025', 1),
(174, 118, 7, '2025-08-27', 'active', '2024-2025', 1),
(175, 119, 7, '2025-08-27', 'active', '2024-2025', 1),
(176, 120, 7, '2025-08-30', 'active', '2024-2025', 1),
(177, 121, 13, '2025-08-28', 'active', '2024-2025', 1),
(178, 122, 1, '2025-08-30', 'active', '2024-2025', 1),
(181, 12, 14, '2025-08-30', 'active', '2024-2025', 1),
(186, 123, 7, '2025-08-30', 'active', '2024-2025', 1),
(187, 124, 7, '2025-08-30', 'active', '2024-2025', 1),
(190, 127, 7, '2025-08-30', 'active', '2024-2025', 1),
(191, 128, 7, '2025-08-30', 'active', '2024-2025', 1),
(192, 129, 14, '2025-08-31', 'active', '2024-2025', 1),
(193, 130, 14, '2025-08-31', 'active', '2024-2025', 1),
(194, 132, 16, '2025-08-31', 'active', '2024-2025', 1),
(198, 136, 16, '2025-09-01', 'active', '2025-2026', 1),
(199, 137, 16, '2025-09-01', 'active', '2025-2026', 1),
(200, 138, 16, '2025-09-01', 'active', '2025-2026', 1),
(228, 166, 16, '2025-09-01', 'active', '2025-2026', 1),
(231, 167, 14, '2025-09-02', 'active', '2025-2026', 1),
(232, 168, 16, '2025-09-02', 'active', '2025-2026', 1),
(236, 172, 14, '2025-09-02', 'active', '2025-2026', 1),
(238, 174, 14, '2025-09-02', 'active', '2025-2026', 1),
(241, 177, 14, '2025-09-02', 'active', '2025-2026', 1),
(242, 178, 15, '2025-09-02', 'active', '2025-2026', 1),
(243, 179, 15, '2025-09-03', 'active', '2025-2026', 1),
(244, 180, 10, '2025-09-06', 'active', '2025-2026', 1),
(245, 181, 6, '2025-09-17', 'active', '2025-2026', 1),
(246, 182, 12, '2025-09-17', 'active', '2025-2026', 1),
(248, 184, 12, '2025-09-26', 'active', '2025-2026', 1);

-- --------------------------------------------------------

--
-- Structure de la table `french_sub_subjects`
--

CREATE TABLE `french_sub_subjects` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb3 COLLATE=utf8mb3_unicode_ci;

--
-- Déchargement des données de la table `french_sub_subjects`
--

INSERT INTO `french_sub_subjects` (`id`, `name`, `description`, `created_at`) VALUES
(1, 'Grammaire', 'Étude de la structure et des règles de la langue française', '2025-09-06 21:51:51'),
(2, 'Expression écrite', 'Développement des compétences rédactionnelles', '2025-09-06 21:51:51'),
(3, 'Orthographe', 'Maîtrise de l\'écriture correcte des mots', '2025-09-06 21:51:51');

-- --------------------------------------------------------

--
-- Structure de la table `grades`
--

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

INSERT INTO `grades` (`id`, `student_id`, `class_id`, `grade`, `semester`, `academic_year`, `created_at`, `coefficient`, `subject_id`, `is_published`, `school_year`, `trimester_id`, `created_by`, `sub_subject_id`) VALUES
(85, 12, 7, 14.00, '1er trimestre', '2023-2024', '2025-07-11 13:09:17', 2, 3, 1, '2023-2024', NULL, NULL, NULL),
(86, 12, 7, 10.00, '1er trimestre', '2023-2024', '2025-07-11 13:09:35', 1, 3, 1, '2023-2024', NULL, NULL, NULL),
(87, 12, 7, 13.00, '2e trimestre', '2023-2024', '2025-07-11 13:10:03', 2, 3, 1, '2023-2024', NULL, NULL, NULL),
(88, 12, 7, 12.00, '2e trimestre', '2023-2024', '2025-07-11 13:10:10', 1, 3, 1, '2023-2024', NULL, NULL, NULL),
(89, 12, 7, 14.00, '3e trimestre', '2023-2024', '2025-07-11 13:10:30', 2, 3, 1, '2023-2024', NULL, NULL, NULL),
(90, 12, 7, 15.00, '3e trimestre', '2023-2024', '2025-07-11 13:10:37', 1, 3, 1, '2023-2024', NULL, NULL, NULL),
(98, 12, 15, 14.00, '1er trimestre', '2023-2024', '2025-07-16 20:47:03', 2, 3, 1, '2023-2024', NULL, NULL, NULL),
(143, 38, 7, 15.50, '1er trimestre', '2024-2025', '2025-08-03 19:43:27', 2, 1, 1, '2024-2025', 1, NULL, NULL),
(144, 47, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-03 19:43:43', 2, 1, 1, '2024-2025', 1, NULL, NULL),
(145, 50, 7, 13.00, '1er trimestre', '2024-2025', '2025-08-03 19:43:52', 2, 1, 1, '2024-2025', 1, NULL, NULL),
(146, 38, 7, 16.00, '1er trimestre', '2024-2025', '2025-08-03 19:43:59', 1, 1, 1, '2024-2025', 1, NULL, NULL),
(147, 47, 7, 16.00, '1er trimestre', '2024-2025', '2025-08-03 19:44:06', 1, 1, 1, '2024-2025', 1, NULL, NULL),
(148, 50, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-03 19:44:12', 1, 1, 1, '2024-2025', 1, NULL, NULL),
(149, 38, 7, 17.00, '2 ème trimestre', '2024-2025', '2025-08-03 19:45:05', 1, 1, 1, '2024-2025', 3, NULL, NULL),
(150, 47, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-03 19:45:12', 1, 1, 1, '2024-2025', 3, NULL, NULL),
(152, 50, 7, 16.00, '2 ème trimestre', '2024-2025', '2025-08-03 19:45:43', 1, 1, 1, '2024-2025', 3, NULL, NULL),
(153, 38, 7, 12.00, '2 ème trimestre', '2024-2025', '2025-08-03 19:45:56', 2, 1, 1, '2024-2025', 3, NULL, NULL),
(154, 47, 7, 13.00, '2 ème trimestre', '2024-2025', '2025-08-03 19:46:06', 2, 1, 1, '2024-2025', 3, NULL, NULL),
(155, 50, 7, 12.50, '2 ème trimestre', '2024-2025', '2025-08-03 19:46:17', 2, 1, 1, '2024-2025', 3, NULL, NULL),
(156, 38, 7, 15.00, '3 ème trimestre', '2024-2025', '2025-08-03 19:46:36', 1, 1, 1, '2024-2025', 4, NULL, NULL),
(157, 47, 7, 14.50, '3 ème trimestre', '2024-2025', '2025-08-03 19:46:43', 1, 1, 1, '2024-2025', 4, NULL, NULL),
(158, 50, 7, 16.00, '3 ème trimestre', '2024-2025', '2025-08-03 19:46:51', 1, 1, 1, '2024-2025', 4, NULL, NULL),
(159, 38, 7, 14.00, '3 ème trimestre', '2024-2025', '2025-08-03 19:47:02', 2, 1, 1, '2024-2025', 4, NULL, NULL),
(160, 47, 7, 15.00, '3 ème trimestre', '2024-2025', '2025-08-03 19:47:11', 2, 1, 1, '2024-2025', 4, NULL, NULL),
(161, 50, 7, 14.50, '3 ème trimestre', '2024-2025', '2025-08-03 19:47:24', 2, 1, 1, '2024-2025', 4, NULL, NULL),
(162, 38, 7, 13.50, '1er trimestre', '2024-2025', '2025-08-03 19:54:14', 2, 4, 1, '2024-2025', 1, NULL, NULL),
(163, 47, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-03 19:54:23', 1, 4, 1, '2024-2025', 1, NULL, NULL),
(164, 50, 7, 17.00, '1er trimestre', '2024-2025', '2025-08-03 19:54:31', 1, 4, 1, '2024-2025', 1, NULL, NULL),
(165, 38, 7, 15.50, '1er trimestre', '2024-2025', '2025-08-03 19:54:50', 2, 4, 1, '2024-2025', 1, NULL, NULL),
(166, 47, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-03 19:55:03', 2, 4, 1, '2024-2025', 1, NULL, NULL),
(167, 50, 7, 16.50, '1er trimestre', '2024-2025', '2025-08-03 19:55:15', 2, 4, 1, '2024-2025', 1, NULL, NULL),
(168, 38, 7, 17.00, '2 ème trimestre', '2024-2025', '2025-08-03 19:55:41', 2, 4, 1, '2024-2025', 3, NULL, NULL),
(169, 47, 7, 18.00, '2 ème trimestre', '2024-2025', '2025-08-03 19:55:50', 2, 4, 1, '2024-2025', 3, NULL, NULL),
(170, 50, 7, 19.50, '2 ème trimestre', '2024-2025', '2025-08-03 19:56:29', 2, 4, 1, '2024-2025', 3, NULL, NULL),
(171, 38, 7, 14.50, '2 ème trimestre', '2024-2025', '2025-08-03 19:56:52', 1, 4, 1, '2024-2025', 3, NULL, NULL),
(172, 47, 7, 15.50, '2 ème trimestre', '2024-2025', '2025-08-03 19:57:11', 1, 4, 1, '2024-2025', 3, NULL, NULL),
(173, 50, 7, 12.50, '2 ème trimestre', '2024-2025', '2025-08-03 19:57:22', 1, 4, 1, '2024-2025', 3, NULL, NULL),
(174, 38, 7, 14.50, '3 ème trimestre', '2024-2025', '2025-08-03 19:57:40', 2, 4, 1, '2024-2025', 4, NULL, NULL),
(175, 47, 7, 17.00, '3 ème trimestre', '2024-2025', '2025-08-03 19:58:05', 2, 4, 1, '2024-2025', 4, NULL, NULL),
(176, 50, 7, 16.50, '3 ème trimestre', '2024-2025', '2025-08-03 19:58:15', 2, 4, 1, '2024-2025', 4, NULL, NULL),
(177, 38, 7, 10.50, '3 ème trimestre', '2024-2025', '2025-08-03 19:58:30', 1, 4, 1, '2024-2025', 4, NULL, NULL),
(178, 47, 7, 8.00, '3 ème trimestre', '2024-2025', '2025-08-03 19:58:41', 1, 4, 1, '2024-2025', 4, NULL, NULL),
(179, 50, 7, 7.00, '3 ème trimestre', '2024-2025', '2025-08-03 19:59:19', 1, 4, 1, '2024-2025', 4, NULL, NULL),
(180, 38, 7, 16.00, '1er trimestre', '2024-2025', '2025-08-03 20:25:23', 1, 7, 1, '2024-2025', 1, NULL, NULL),
(181, 47, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-03 20:25:32', 1, 7, 1, '2024-2025', 1, NULL, NULL),
(182, 50, 7, 16.00, '1er trimestre', '2024-2025', '2025-08-03 20:25:38', 1, 7, 1, '2024-2025', 1, NULL, NULL),
(183, 38, 7, 13.00, '1er trimestre', '2024-2025', '2025-08-03 20:25:58', 1, 7, 1, '2024-2025', 1, NULL, NULL),
(184, 47, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-03 20:26:06', 1, 7, 1, '2024-2025', 1, NULL, NULL),
(185, 50, 7, 16.00, '1er trimestre', '2024-2025', '2025-08-03 20:26:15', 1, 7, 1, '2024-2025', 1, NULL, NULL),
(186, 38, 7, 13.00, '2 ème trimestre', '2024-2025', '2025-08-03 20:26:39', 1, 7, 1, '2024-2025', 3, NULL, NULL),
(187, 47, 7, 19.00, '2 ème trimestre', '2024-2025', '2025-08-03 20:26:45', 1, 7, 1, '2024-2025', 3, NULL, NULL),
(188, 50, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-03 20:26:51', 1, 7, 1, '2024-2025', 3, NULL, NULL),
(189, 38, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-03 20:27:02', 2, 7, 1, '2024-2025', 3, NULL, NULL),
(190, 47, 7, 11.50, '2 ème trimestre', '2024-2025', '2025-08-03 20:27:14', 2, 7, 1, '2024-2025', 3, NULL, NULL),
(191, 50, 7, 13.00, '2 ème trimestre', '2024-2025', '2025-08-03 20:27:27', 2, 7, 1, '2024-2025', 3, NULL, NULL),
(192, 38, 7, 5.00, '3 ème trimestre', '2024-2025', '2025-08-03 20:27:50', 1, 7, 1, '2024-2025', 4, NULL, NULL),
(193, 47, 7, 13.00, '3 ème trimestre', '2024-2025', '2025-08-03 20:28:00', 1, 7, 1, '2024-2025', 4, NULL, NULL),
(194, 50, 7, 14.50, '3 ème trimestre', '2024-2025', '2025-08-03 20:28:08', 1, 7, 1, '2024-2025', 4, NULL, NULL),
(195, 38, 7, 7.00, '3 ème trimestre', '2024-2025', '2025-08-03 20:28:17', 1, 7, 1, '2024-2025', 4, NULL, NULL),
(196, 47, 7, 10.00, '3 ème trimestre', '2024-2025', '2025-08-03 20:28:26', 1, 7, 1, '2024-2025', 4, NULL, NULL),
(197, 50, 7, 16.00, '3 ème trimestre', '2024-2025', '2025-08-03 20:28:37', 1, 7, 1, '2024-2025', 4, NULL, NULL),
(198, 38, 7, 14.50, '1er trimestre', '2024-2025', '2025-08-03 21:53:54', 1, 8, 1, '2024-2025', 1, NULL, NULL),
(199, 47, 7, 11.00, '1er trimestre', '2024-2025', '2025-08-03 21:53:58', 1, 8, 1, '2024-2025', 1, NULL, NULL),
(200, 50, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-03 21:54:04', 1, 8, 1, '2024-2025', 1, NULL, NULL),
(201, 38, 7, 14.00, '1er trimestre', '2024-2025', '2025-08-03 21:54:12', 2, 8, 1, '2024-2025', 1, NULL, NULL),
(202, 47, 7, 13.00, '1er trimestre', '2024-2025', '2025-08-03 21:54:22', 2, 8, 1, '2024-2025', 1, NULL, NULL),
(203, 50, 7, 14.00, '1er trimestre', '2024-2025', '2025-08-03 21:54:29', 2, 8, 1, '2024-2025', 1, NULL, NULL),
(204, 38, 7, 12.00, '2 ème trimestre', '2024-2025', '2025-08-03 21:55:36', 1, 8, 1, '2024-2025', 3, NULL, NULL),
(205, 47, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-03 21:55:43', 1, 8, 1, '2024-2025', 3, NULL, NULL),
(206, 50, 7, 10.00, '2 ème trimestre', '2024-2025', '2025-08-03 21:55:47', 1, 8, 1, '2024-2025', 3, NULL, NULL),
(207, 38, 7, 17.00, '2 ème trimestre', '2024-2025', '2025-08-03 21:55:53', 1, 8, 1, '2024-2025', 3, NULL, NULL),
(208, 47, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-03 21:55:59', 1, 8, 1, '2024-2025', 3, NULL, NULL),
(209, 50, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-03 21:56:07', 1, 8, 1, '2024-2025', 3, NULL, NULL),
(210, 38, 7, 14.00, '3 ème trimestre', '2024-2025', '2025-08-03 21:56:23', 1, 8, 1, '2024-2025', 4, NULL, NULL),
(211, 47, 7, 14.00, '3 ème trimestre', '2024-2025', '2025-08-03 21:56:29', 1, 8, 1, '2024-2025', 4, NULL, NULL),
(212, 50, 7, 14.50, '3 ème trimestre', '2024-2025', '2025-08-03 21:56:36', 1, 8, 1, '2024-2025', 4, NULL, NULL),
(213, 38, 7, 14.00, '1er trimestre', '2024-2025', '2025-08-03 22:08:50', 2, 6, 1, '2024-2025', 1, NULL, NULL),
(214, 47, 7, 13.50, '1er trimestre', '2024-2025', '2025-08-03 22:09:02', 1, 6, 1, '2024-2025', 1, NULL, NULL),
(215, 50, 7, 15.50, '1er trimestre', '2024-2025', '2025-08-03 22:09:08', 1, 6, 1, '2024-2025', 1, NULL, NULL),
(216, 38, 7, 14.00, '1er trimestre', '2024-2025', '2025-08-03 22:09:16', 2, 6, 1, '2024-2025', 1, NULL, NULL),
(218, 50, 7, 16.50, '1er trimestre', '2024-2025', '2025-08-03 22:09:33', 2, 6, 1, '2024-2025', 1, NULL, NULL),
(219, 47, 7, 14.00, '1er trimestre', '2024-2025', '2025-08-03 22:10:44', 2, 6, 1, '2024-2025', 1, NULL, NULL),
(220, 38, 7, 14.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:11:24', 1, 6, 1, '2024-2025', 3, NULL, NULL),
(221, 47, 7, 14.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:11:29', 1, 6, 1, '2024-2025', 3, NULL, NULL),
(222, 50, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:11:35', 1, 6, 1, '2024-2025', 3, NULL, NULL),
(223, 38, 7, 11.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:11:38', 1, 6, 1, '2024-2025', 3, NULL, NULL),
(224, 47, 7, 13.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:11:44', 1, 6, 1, '2024-2025', 3, NULL, NULL),
(225, 50, 7, 14.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:11:49', 1, 6, 1, '2024-2025', 3, NULL, NULL),
(226, 38, 7, 13.00, '3 ème trimestre', '2024-2025', '2025-08-03 22:12:08', 1, 6, 1, '2024-2025', 4, NULL, NULL),
(227, 47, 7, 14.00, '3 ème trimestre', '2024-2025', '2025-08-03 22:12:13', 1, 6, 1, '2024-2025', 4, NULL, NULL),
(228, 50, 7, 15.00, '3 ème trimestre', '2024-2025', '2025-08-03 22:12:17', 1, 6, 1, '2024-2025', 4, NULL, NULL),
(229, 38, 7, 14.00, '3 ème trimestre', '2024-2025', '2025-08-03 22:12:25', 2, 6, 1, '2024-2025', 4, NULL, NULL),
(230, 47, 7, 13.50, '3 ème trimestre', '2024-2025', '2025-08-03 22:12:37', 2, 6, 1, '2024-2025', 4, NULL, NULL),
(231, 50, 7, 15.50, '3 ème trimestre', '2024-2025', '2025-08-03 22:12:47', 2, 6, 1, '2024-2025', 4, NULL, NULL),
(232, 50, 7, 14.00, '1er trimestre', '2024-2025', '2025-08-03 22:43:04', 1, 5, 1, '2024-2025', 1, NULL, NULL),
(233, 47, 7, 16.00, '1er trimestre', '2024-2025', '2025-08-03 22:43:10', 1, 5, 1, '2024-2025', 1, NULL, NULL),
(234, 38, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-03 22:43:18', 1, 5, 1, '2024-2025', 1, NULL, NULL),
(235, 50, 7, 12.66, '1er trimestre', '2024-2025', '2025-08-03 22:43:28', 1, 5, 1, '2024-2025', 1, NULL, NULL),
(236, 47, 7, 13.50, '1er trimestre', '2024-2025', '2025-08-03 22:43:36', 1, 5, 1, '2024-2025', 1, NULL, NULL),
(237, 38, 7, 14.00, '1er trimestre', '2024-2025', '2025-08-03 22:43:44', 1, 5, 1, '2024-2025', 1, NULL, NULL),
(238, 50, 7, 18.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:49:12', 1, 5, 1, '2024-2025', 3, NULL, NULL),
(239, 47, 7, 14.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:49:18', 1, 5, 1, '2024-2025', 3, NULL, NULL),
(240, 38, 7, 17.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:49:26', 1, 5, 1, '2024-2025', 3, NULL, NULL),
(241, 50, 7, 8.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:49:33', 1, 5, 1, '2024-2025', 3, NULL, NULL),
(242, 38, 7, 8.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:49:38', 1, 5, 1, '2024-2025', 3, NULL, NULL),
(243, 47, 7, 5.00, '2 ème trimestre', '2024-2025', '2025-08-03 22:49:44', 1, 5, 1, '2024-2025', 3, NULL, NULL),
(244, 50, 7, 19.00, '3 ème trimestre', '2024-2025', '2025-08-03 23:10:56', 1, 5, 1, '2024-2025', 4, NULL, NULL),
(245, 47, 7, 15.00, '3 ème trimestre', '2024-2025', '2025-08-03 23:11:03', 1, 5, 1, '2024-2025', 4, NULL, NULL),
(246, 38, 7, 18.00, '3 ème trimestre', '2024-2025', '2025-08-03 23:11:09', 1, 5, 1, '2024-2025', 4, NULL, NULL),
(247, 50, 7, 4.00, '3 ème trimestre', '2024-2025', '2025-08-03 23:11:19', 1, 5, 1, '2024-2025', 4, NULL, NULL),
(248, 47, 7, 6.00, '3 ème trimestre', '2024-2025', '2025-08-03 23:11:26', 1, 5, 1, '2024-2025', 4, NULL, NULL),
(249, 38, 7, 9.00, '3 ème trimestre', '2024-2025', '2025-08-03 23:11:32', 1, 5, 1, '2024-2025', 4, NULL, NULL),
(250, 38, 7, 17.00, '1er trimestre', '2024-2025', '2025-08-08 08:35:18', 1, 2, 1, '2024-2025', 1, NULL, NULL),
(251, 54, 7, 10.00, '1er trimestre', '2024-2025', '2025-08-08 08:35:33', 1, 2, 1, '2024-2025', 1, NULL, NULL),
(252, 38, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-08 08:35:49', 1, 2, 1, '2024-2025', 1, NULL, NULL),
(253, 47, 7, 12.00, '1er trimestre', '2024-2025', '2025-08-08 08:36:02', 1, 2, 1, '2024-2025', 1, NULL, NULL),
(254, 54, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-08 08:36:13', 1, 2, 1, '2024-2025', 1, NULL, NULL),
(255, 47, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-08 08:36:23', 1, 2, 1, '2024-2025', 1, NULL, NULL),
(256, 38, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-08 08:36:50', 1, 2, 1, '2024-2025', 3, NULL, NULL),
(257, 47, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-08 08:37:06', 1, 2, 1, '2024-2025', 3, NULL, NULL),
(258, 50, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-08 08:37:36', 1, 2, 1, '2024-2025', 3, NULL, NULL),
(259, 50, 7, 2.00, '2 ème trimestre', '2024-2025', '2025-08-08 08:37:47', 1, 2, 1, '2024-2025', 3, NULL, NULL),
(260, 54, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-08 08:37:54', 1, 2, 1, '2024-2025', 3, NULL, NULL),
(261, 38, 7, 7.00, '2 ème trimestre', '2024-2025', '2025-08-08 08:38:01', 1, 2, 1, '2024-2025', 3, NULL, NULL),
(262, 50, 7, 14.00, '1er trimestre', '2024-2025', '2025-08-08 08:38:13', 1, 2, 1, '2024-2025', 1, NULL, NULL),
(263, 50, 7, 6.00, '1er trimestre', '2024-2025', '2025-08-08 08:38:19', 1, 2, 1, '2024-2025', 1, NULL, NULL),
(264, 50, 7, 15.00, '3 ème trimestre', '2024-2025', '2025-08-08 08:39:41', 1, 2, 1, '2024-2025', 4, NULL, NULL),
(265, 50, 7, 13.00, '3 ème trimestre', '2024-2025', '2025-08-08 08:39:50', 1, 2, 1, '2024-2025', 4, NULL, NULL),
(266, 47, 7, 7.00, '3 ème trimestre', '2024-2025', '2025-08-08 08:39:59', 1, 2, 1, '2024-2025', 4, NULL, NULL),
(267, 47, 7, 12.00, '3 ème trimestre', '2024-2025', '2025-08-08 08:40:06', 1, 2, 1, '2024-2025', 4, NULL, NULL),
(268, 38, 7, 13.00, '3 ème trimestre', '2024-2025', '2025-08-08 08:40:17', 1, 2, 1, '2024-2025', 4, NULL, NULL),
(269, 38, 7, 6.00, '3 ème trimestre', '2024-2025', '2025-08-08 08:40:24', 1, 2, 1, '2024-2025', 4, NULL, NULL),
(270, 38, 7, 12.00, '1er trimestre', '2024-2025', '2025-08-08 08:49:38', 1, 12, 1, '2024-2025', 1, NULL, NULL),
(271, 38, 7, 16.00, '1er trimestre', '2024-2025', '2025-08-08 08:49:46', 1, 12, 1, '2024-2025', 1, NULL, NULL),
(272, 47, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-08 08:49:56', 1, 12, 1, '2024-2025', 1, NULL, NULL),
(273, 47, 7, 6.00, '1er trimestre', '2024-2025', '2025-08-08 08:50:02', 1, 12, 1, '2024-2025', 1, NULL, NULL),
(274, 50, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-08 08:50:12', 1, 12, 1, '2024-2025', 1, NULL, NULL),
(275, 50, 7, 8.00, '1er trimestre', '2024-2025', '2025-08-08 08:50:19', 1, 12, 1, '2024-2025', 1, NULL, NULL),
(276, 47, 7, 17.00, '1er trimestre', '2024-2025', '2025-08-08 09:04:53', 1, 11, 1, '2024-2025', 1, NULL, NULL),
(277, 38, 7, 16.50, '1er trimestre', '2024-2025', '2025-08-08 09:05:03', 1, 11, 1, '2024-2025', 1, NULL, NULL),
(278, 50, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-08 09:05:12', 1, 11, 1, '2024-2025', 1, NULL, NULL),
(279, 38, 7, 18.00, '2 ème trimestre', '2024-2025', '2025-08-08 09:05:29', 1, 11, 1, '2024-2025', 3, NULL, NULL),
(280, 47, 7, 19.00, '2 ème trimestre', '2024-2025', '2025-08-08 09:05:43', 1, 11, 1, '2024-2025', 3, NULL, NULL),
(281, 50, 7, 15.00, '2 ème trimestre', '2024-2025', '2025-08-08 09:05:52', 1, 11, 1, '2024-2025', 3, NULL, NULL),
(282, 47, 7, 16.00, '3 ème trimestre', '2024-2025', '2025-08-08 09:06:07', 1, 11, 1, '2024-2025', 4, NULL, NULL),
(283, 38, 7, 18.00, '3 ème trimestre', '2024-2025', '2025-08-08 09:06:15', 1, 11, 1, '2024-2025', 4, NULL, NULL),
(284, 50, 7, 16.00, '3 ème trimestre', '2024-2025', '2025-08-08 09:06:23', 1, 11, 1, '2024-2025', 4, NULL, NULL),
(288, 38, 7, 16.00, '1er trimestre', '2024-2025', '2025-08-14 00:22:03', 1, 14, 1, '2024-2025', 1, 234, NULL),
(289, 47, 7, 15.00, '1er trimestre', '2024-2025', '2025-08-15 14:19:01', 1, 14, 1, '2024-2025', 1, 1, NULL),
(290, 53, 7, 10.00, '1er trimestre', '2024-2025', '2025-08-15 15:26:25', 1, 1, 0, '2024-2025', 1, 82, NULL),
(291, 34, 3, 12.00, '1er trimestre', '2024-2025', '2025-08-17 20:55:34', 1, 14, 1, '2024-2025', 1, 1, NULL),
(292, 12, 14, 17.00, '1er trimestre', '2024-2025', '2025-08-20 14:02:21', 2, 1, 1, '2024-2025', 1, 82, NULL),
(293, 12, 14, 15.00, '1er trimestre', '2024-2025', '2025-08-20 14:03:21', 1, 1, 1, '2024-2025', 1, 82, NULL),
(294, 48, 14, 10.00, '1er trimestre', '2024-2025', '2025-08-20 14:04:14', 2, 1, 1, '2024-2025', 1, 82, NULL),
(295, 48, 14, 10.00, '1er trimestre', '2024-2025', '2025-08-20 14:05:46', 1, 1, 1, '2024-2025', 1, 82, NULL),
(308, 39, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 15:52:15', 2, 6, 1, '2024-2025', 1, 199, NULL),
(309, 39, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 15:52:26', 2, 6, 1, '2024-2025', 1, 199, NULL),
(310, 39, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-22 15:52:48', 3, 6, 1, '2024-2025', 1, 199, NULL),
(312, 114, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-22 15:53:43', 2, 6, 1, '2024-2025', 1, 199, NULL),
(313, 114, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 15:56:25', 2, 6, 1, '2024-2025', 1, 199, NULL),
(314, 105, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-22 21:11:54', 2, 6, 1, '2024-2025', 1, 199, NULL),
(315, 105, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-22 21:13:00', 2, 6, 1, '2024-2025', 1, 199, NULL),
(316, 105, 15, 11.50, '1er trimestre', '2024-2025', '2025-08-22 21:13:48', 2, 6, 1, '2024-2025', 1, 199, NULL),
(317, 105, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-22 21:14:46', 3, 6, 1, '2024-2025', 1, 199, NULL),
(318, 100, 15, 6.00, '1er trimestre', '2024-2025', '2025-08-22 21:15:26', 2, 6, 1, '2024-2025', 1, 199, NULL),
(319, 100, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-22 21:16:05', 2, 6, 1, '2024-2025', 1, 199, NULL),
(320, 100, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:16:19', 2, 6, 1, '2024-2025', 1, 199, NULL),
(321, 100, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:16:47', 3, 6, 1, '2024-2025', 1, 199, NULL),
(322, 112, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-22 21:17:11', 2, 6, 1, '2024-2025', 1, 199, NULL),
(323, 112, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-22 21:20:24', 2, 6, 1, '2024-2025', 1, 199, NULL),
(324, 112, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-22 21:20:54', 2, 6, 1, '2024-2025', 1, 199, NULL),
(325, 112, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-22 21:21:25', 3, 6, 1, '2024-2025', 1, 199, NULL),
(326, 39, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:23:45', 2, 6, 1, '2024-2025', 1, 199, NULL),
(327, 114, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-22 21:24:39', 2, 6, 1, '2024-2025', 1, 199, NULL),
(328, 114, 15, 5.00, '1er trimestre', '2024-2025', '2025-08-22 21:25:08', 3, 6, 1, '2024-2025', 1, 199, NULL),
(329, 95, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-22 21:26:29', 2, 6, 1, '2024-2025', 1, 199, NULL),
(330, 95, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-22 21:26:52', 2, 6, 1, '2024-2025', 1, 199, NULL),
(331, 95, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 21:27:17', 2, 6, 1, '2024-2025', 1, 199, NULL),
(332, 95, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-22 21:27:37', 3, 6, 1, '2024-2025', 1, 199, NULL),
(333, 99, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-22 21:28:25', 2, 6, 1, '2024-2025', 1, 199, NULL),
(334, 99, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-22 21:28:36', 2, 6, 1, '2024-2025', 1, 199, NULL),
(335, 99, 15, 5.50, '1er trimestre', '2024-2025', '2025-08-22 21:28:52', 2, 6, 1, '2024-2025', 1, 199, NULL),
(336, 99, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-22 21:29:05', 3, 6, 1, '2024-2025', 1, 199, NULL),
(337, 109, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-22 21:29:52', 2, 6, 1, '2024-2025', 1, 199, NULL),
(338, 109, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 21:30:02', 2, 6, 1, '2024-2025', 1, 199, NULL),
(339, 109, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-22 21:30:15', 2, 6, 1, '2024-2025', 1, 199, NULL),
(340, 109, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 21:31:36', 3, 6, 1, '2024-2025', 1, 199, NULL),
(341, 107, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-22 21:32:07', 2, 6, 1, '2024-2025', 1, 199, NULL),
(342, 107, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-22 21:32:24', 2, 6, 1, '2024-2025', 1, 199, NULL),
(343, 107, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 21:32:42', 2, 6, 1, '2024-2025', 1, 199, NULL),
(344, 107, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:34:31', 3, 6, 1, '2024-2025', 1, 199, NULL),
(345, 98, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:36:00', 2, 6, 1, '2024-2025', 1, 199, NULL),
(346, 98, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-22 21:36:19', 2, 6, 1, '2024-2025', 1, 199, NULL),
(347, 98, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-22 21:36:52', 2, 6, 1, '2024-2025', 1, 199, NULL),
(348, 98, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:37:31', 3, 6, 1, '2024-2025', 1, 199, NULL),
(349, 113, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-22 21:37:52', 2, 6, 1, '2024-2025', 1, 199, NULL),
(350, 113, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-22 21:38:14', 2, 6, 1, '2024-2025', 1, 199, NULL),
(351, 113, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:38:35', 2, 6, 1, '2024-2025', 1, 199, NULL),
(352, 113, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-22 21:38:49', 3, 6, 1, '2024-2025', 1, 199, NULL),
(353, 110, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-22 21:39:34', 2, 6, 1, '2024-2025', 1, 199, NULL),
(354, 110, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-22 21:39:45', 2, 6, 1, '2024-2025', 1, 199, NULL),
(355, 110, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:40:31', 2, 6, 1, '2024-2025', 1, 199, NULL),
(356, 110, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 21:40:57', 3, 6, 1, '2024-2025', 1, 199, NULL),
(357, 103, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 21:41:14', 2, 6, 1, '2024-2025', 1, 199, NULL),
(358, 103, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:41:37', 2, 6, 1, '2024-2025', 1, 199, NULL),
(359, 103, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:42:03', 2, 6, 1, '2024-2025', 1, 199, NULL),
(360, 103, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:42:53', 3, 6, 1, '2024-2025', 1, 199, NULL),
(361, 108, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-22 21:44:28', 2, 6, 1, '2024-2025', 1, 199, NULL),
(362, 108, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-22 21:44:42', 2, 6, 1, '2024-2025', 1, 199, NULL),
(363, 108, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 21:45:00', 2, 6, 1, '2024-2025', 1, 199, NULL),
(364, 108, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-22 21:45:39', 3, 6, 1, '2024-2025', 1, 199, NULL),
(365, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-22 21:46:34', 2, 6, 1, '2024-2025', 1, 199, NULL),
(366, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-22 21:46:51', 2, 6, 1, '2024-2025', 1, 199, NULL),
(367, 106, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:47:04', 2, 6, 1, '2024-2025', 1, 199, NULL),
(368, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-22 21:47:17', 3, 6, 1, '2024-2025', 1, 199, NULL),
(369, 97, 15, 4.00, '1er trimestre', '2024-2025', '2025-08-22 21:47:31', 2, 6, 1, '2024-2025', 1, 199, NULL),
(370, 97, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-22 21:47:50', 2, 6, 1, '2024-2025', 1, 199, NULL),
(371, 97, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-22 21:48:01', 2, 6, 1, '2024-2025', 1, 199, NULL),
(372, 97, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:48:17', 2, 6, 1, '2024-2025', 1, 199, NULL),
(373, 104, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-22 21:48:57', 2, 6, 1, '2024-2025', 1, 199, NULL),
(374, 104, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-22 21:49:12', 2, 6, 1, '2024-2025', 1, 199, NULL),
(375, 104, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 21:49:26', 2, 6, 1, '2024-2025', 1, 199, NULL),
(376, 104, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-22 21:49:43', 3, 6, 1, '2024-2025', 1, 199, NULL),
(377, 111, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-22 21:51:06', 2, 6, 1, '2024-2025', 1, 199, NULL),
(378, 111, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-22 21:51:59', 2, 6, 1, '2024-2025', 1, 199, NULL),
(379, 111, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-22 21:52:19', 2, 6, 1, '2024-2025', 1, 199, NULL),
(380, 111, 15, 14.50, '1er trimestre', '2024-2025', '2025-08-22 21:52:40', 3, 6, 1, '2024-2025', 1, 199, NULL),
(381, 101, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-22 21:53:18', 2, 6, 1, '2024-2025', 1, 199, NULL),
(382, 101, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-22 21:53:34', 2, 6, 1, '2024-2025', 1, 199, NULL),
(383, 101, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-22 21:53:50', 2, 6, 1, '2024-2025', 1, 199, NULL),
(384, 101, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-22 21:54:07', 3, 6, 1, '2024-2025', 1, 199, NULL),
(385, 102, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-22 21:54:40', 2, 6, 1, '2024-2025', 1, 199, NULL),
(386, 102, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:54:58', 2, 6, 1, '2024-2025', 1, 199, NULL),
(387, 102, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:55:09', 2, 6, 1, '2024-2025', 1, 199, NULL),
(388, 102, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-22 21:55:25', 3, 6, 1, '2024-2025', 1, 199, NULL),
(389, 105, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:33:30', 2, 8, 1, '2024-2025', 1, 198, NULL),
(390, 105, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 20:33:42', 2, 8, 1, '2024-2025', 1, 198, NULL),
(391, 105, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 20:33:55', 3, 8, 1, '2024-2025', 1, 198, NULL),
(392, 100, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-24 20:34:26', 2, 8, 1, '2024-2025', 1, 198, NULL),
(393, 100, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-24 20:34:34', 2, 8, 1, '2024-2025', 1, 198, NULL),
(394, 100, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:34:49', 3, 8, 1, '2024-2025', 1, 198, NULL),
(395, 112, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 20:35:21', 2, 8, 1, '2024-2025', 1, 198, NULL),
(396, 112, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 20:36:22', 2, 8, 1, '2024-2025', 1, 198, NULL),
(397, 112, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:36:40', 3, 8, 1, '2024-2025', 1, 198, NULL),
(398, 39, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 20:38:57', 2, 8, 1, '2024-2025', 1, 198, NULL),
(399, 39, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 20:39:17', 2, 8, 1, '2024-2025', 1, 198, NULL),
(400, 39, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 20:40:13', 3, 8, 1, '2024-2025', 1, 198, NULL),
(401, 114, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-24 20:40:52', 2, 8, 1, '2024-2025', 1, 198, NULL),
(402, 114, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 20:41:02', 2, 8, 1, '2024-2025', 1, 198, NULL),
(403, 114, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 20:41:15', 3, 8, 1, '2024-2025', 1, 198, NULL),
(404, 95, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 20:41:45', 2, 8, 1, '2024-2025', 1, 198, NULL),
(405, 95, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:42:04', 2, 8, 1, '2024-2025', 1, 198, NULL),
(406, 95, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-24 20:42:18', 3, 8, 1, '2024-2025', 1, 198, NULL),
(407, 99, 15, 4.00, '1er trimestre', '2024-2025', '2025-08-24 20:42:38', 2, 8, 1, '2024-2025', 1, 198, NULL),
(408, 99, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-24 20:42:53', 2, 8, 1, '2024-2025', 1, 198, NULL),
(409, 99, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:43:05', 3, 8, 1, '2024-2025', 1, 198, NULL),
(410, 109, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 20:46:45', 2, 8, 1, '2024-2025', 1, 198, NULL),
(411, 109, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:47:02', 2, 8, 1, '2024-2025', 1, 198, NULL),
(412, 109, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 20:47:15', 3, 8, 1, '2024-2025', 1, 198, NULL),
(413, 107, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 20:48:00', 2, 8, 1, '2024-2025', 1, 198, NULL),
(414, 107, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 20:48:16', 2, 8, 1, '2024-2025', 1, 198, NULL),
(415, 107, 15, 6.00, '1er trimestre', '2024-2025', '2025-08-24 20:48:31', 3, 8, 1, '2024-2025', 1, 198, NULL),
(416, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 20:49:40', 2, 8, 1, '2024-2025', 1, 198, NULL),
(417, 106, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:51:04', 2, 8, 1, '2024-2025', 1, 198, NULL),
(418, 106, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 20:51:32', 3, 8, 1, '2024-2025', 1, 198, NULL),
(419, 97, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-24 20:53:43', 2, 8, 1, '2024-2025', 1, 198, NULL),
(420, 97, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 20:53:53', 2, 8, 1, '2024-2025', 1, 198, NULL),
(421, 97, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 20:54:05', 3, 8, 1, '2024-2025', 1, 198, NULL),
(422, 104, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 20:54:30', 2, 8, 1, '2024-2025', 1, 198, NULL),
(423, 104, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 20:54:43', 2, 8, 1, '2024-2025', 1, 198, NULL),
(424, 104, 15, 10.50, '1er trimestre', '2024-2025', '2025-08-24 20:55:25', 3, 8, 1, '2024-2025', 1, 198, NULL),
(425, 103, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-24 20:55:51', 2, 8, 1, '2024-2025', 1, 198, NULL),
(426, 103, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 20:56:03', 2, 8, 1, '2024-2025', 1, 198, NULL),
(427, 103, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:56:16', 3, 8, 1, '2024-2025', 1, 198, NULL),
(428, 111, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:56:28', 2, 8, 1, '2024-2025', 1, 198, NULL),
(429, 111, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 20:56:42', 2, 8, 1, '2024-2025', 1, 198, NULL),
(430, 111, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 20:56:55', 3, 8, 1, '2024-2025', 1, 198, NULL),
(431, 98, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 20:57:16', 2, 8, 1, '2024-2025', 1, 198, NULL),
(432, 98, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 20:57:29', 2, 8, 1, '2024-2025', 1, 198, NULL),
(433, 98, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 20:57:47', 3, 8, 1, '2024-2025', 1, 198, NULL),
(434, 113, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 20:58:51', 2, 8, 1, '2024-2025', 1, 198, NULL),
(435, 113, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 20:59:00', 2, 8, 1, '2024-2025', 1, 198, NULL),
(436, 113, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 20:59:09', 3, 8, 1, '2024-2025', 1, 198, NULL),
(437, 110, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 20:59:46', 2, 8, 1, '2024-2025', 1, 198, NULL),
(438, 110, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-24 20:59:57', 2, 8, 1, '2024-2025', 1, 198, NULL),
(439, 110, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 21:00:16', 3, 8, 1, '2024-2025', 1, 198, NULL),
(440, 101, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:01:35', 2, 8, 1, '2024-2025', 1, 198, NULL),
(441, 101, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:01:35', 2, 8, 1, '2024-2025', 1, 198, NULL),
(442, 101, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:01:49', 3, 8, 1, '2024-2025', 1, 198, NULL),
(443, 108, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-24 21:02:34', 2, 8, 1, '2024-2025', 1, 198, NULL),
(444, 108, 15, 4.00, '1er trimestre', '2024-2025', '2025-08-24 21:02:48', 2, 8, 1, '2024-2025', 1, 198, NULL),
(445, 108, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:03:00', 3, 8, 1, '2024-2025', 1, 198, NULL),
(446, 102, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:03:20', 2, 8, 1, '2024-2025', 1, 198, NULL),
(447, 102, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 21:03:42', 2, 8, 1, '2024-2025', 1, 198, NULL),
(448, 102, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 21:04:09', 3, 8, 1, '2024-2025', 1, 198, NULL),
(449, 105, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:10:13', 2, 2, 1, '2024-2025', 1, 357, NULL),
(450, 105, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:10:27', 4, 2, 1, '2024-2025', 1, 357, NULL),
(451, 100, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:12:31', 2, 2, 1, '2024-2025', 1, 357, NULL),
(452, 100, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-24 21:12:50', 4, 2, 1, '2024-2025', 1, 357, NULL),
(453, 112, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-24 21:13:23', 2, 2, 1, '2024-2025', 1, 357, NULL),
(454, 112, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-24 21:13:36', 4, 2, 1, '2024-2025', 1, 357, NULL),
(455, 39, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 21:14:01', 2, 2, 1, '2024-2025', 1, 357, NULL),
(456, 39, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:14:11', 4, 2, 1, '2024-2025', 1, 357, NULL),
(457, 114, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:14:46', 2, 2, 1, '2024-2025', 1, 357, NULL),
(458, 114, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 21:15:01', 4, 2, 1, '2024-2025', 1, 357, NULL),
(459, 95, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:16:06', 2, 2, 1, '2024-2025', 1, 357, NULL),
(460, 95, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:16:16', 4, 2, 1, '2024-2025', 1, 357, NULL),
(461, 99, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:16:59', 2, 2, 1, '2024-2025', 1, 357, NULL),
(462, 99, 15, 6.00, '1er trimestre', '2024-2025', '2025-08-24 21:17:24', 4, 2, 1, '2024-2025', 1, 357, NULL),
(463, 109, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:18:04', 2, 2, 1, '2024-2025', 1, 357, NULL),
(464, 109, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:18:26', 4, 2, 1, '2024-2025', 1, 357, NULL),
(465, 107, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:18:49', 2, 2, 1, '2024-2025', 1, 357, NULL),
(466, 107, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:19:00', 4, 2, 1, '2024-2025', 1, 357, NULL),
(467, 98, 15, 18.00, '1er trimestre', '2024-2025', '2025-08-24 21:19:22', 2, 2, 1, '2024-2025', 1, 357, NULL),
(468, 113, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:19:46', 4, 2, 1, '2024-2025', 1, 357, NULL),
(469, 98, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:20:05', 4, 2, 1, '2024-2025', 1, 357, NULL),
(470, 113, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 21:20:20', 2, 2, 1, '2024-2025', 1, 357, NULL),
(471, 110, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-24 21:22:01', 2, 2, 1, '2024-2025', 1, 357, NULL),
(472, 110, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:22:24', 4, 2, 1, '2024-2025', 1, 357, NULL),
(473, 103, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:24:40', 2, 2, 1, '2024-2025', 1, 357, NULL),
(474, 103, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 21:25:13', 4, 2, 1, '2024-2025', 1, 357, NULL),
(475, 108, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:25:47', 2, 2, 1, '2024-2025', 1, 357, NULL),
(476, 108, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-24 21:26:00', 4, 2, 1, '2024-2025', 1, 357, NULL),
(477, 102, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:26:23', 2, 2, 1, '2024-2025', 1, 357, NULL),
(478, 102, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:27:07', 2, 2, 1, '2024-2025', 1, 357, NULL),
(479, 101, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 21:28:32', 2, 2, 1, '2024-2025', 1, 357, NULL),
(480, 101, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 21:28:44', 4, 2, 1, '2024-2025', 1, 357, NULL),
(481, 97, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:31:08', 2, 2, 1, '2024-2025', 1, 357, NULL),
(482, 97, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:31:19', 4, 2, 1, '2024-2025', 1, 357, NULL),
(483, 104, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:31:33', 2, 2, 1, '2024-2025', 1, 357, NULL),
(484, 104, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:31:46', 4, 2, 1, '2024-2025', 1, 357, NULL),
(485, 111, 15, 18.00, '1er trimestre', '2024-2025', '2025-08-24 21:32:00', 2, 2, 1, '2024-2025', 1, 357, NULL),
(486, 111, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-24 21:32:23', 4, 2, 1, '2024-2025', 1, 357, NULL),
(487, 106, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:34:38', 2, 2, 1, '2024-2025', 1, 357, NULL),
(488, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:34:50', 4, 2, 1, '2024-2025', 1, 357, NULL),
(489, 105, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 21:37:54', 3, 5, 1, '2024-2025', 1, 200, NULL),
(490, 105, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:38:02', 3, 5, 1, '2024-2025', 1, 200, NULL),
(491, 100, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:38:15', 3, 5, 1, '2024-2025', 1, 200, NULL),
(492, 100, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:38:28', 3, 5, 1, '2024-2025', 1, 200, NULL),
(493, 112, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:38:52', 3, 5, 1, '2024-2025', 1, 200, NULL),
(494, 112, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-24 21:39:07', 3, 5, 1, '2024-2025', 1, 200, NULL),
(495, 39, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:39:23', 3, 5, 1, '2024-2025', 1, 200, NULL),
(496, 39, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:39:35', 3, 5, 1, '2024-2025', 1, 200, NULL),
(497, 114, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:40:04', 3, 5, 1, '2024-2025', 1, 200, NULL),
(498, 114, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:40:13', 3, 5, 1, '2024-2025', 1, 200, NULL),
(499, 95, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:40:28', 3, 5, 1, '2024-2025', 1, 200, NULL),
(500, 95, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:40:40', 3, 5, 1, '2024-2025', 1, 200, NULL),
(501, 99, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:40:54', 3, 5, 1, '2024-2025', 1, 200, NULL),
(502, 99, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-24 21:41:21', 3, 5, 1, '2024-2025', 1, 200, NULL),
(503, 109, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:42:06', 3, 5, 1, '2024-2025', 1, 200, NULL),
(504, 109, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-24 21:42:18', 3, 5, 1, '2024-2025', 1, 200, NULL),
(505, 107, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:46:19', 3, 5, 1, '2024-2025', 1, 200, NULL),
(506, 107, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:46:33', 3, 5, 1, '2024-2025', 1, 200, NULL),
(507, 98, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-24 21:47:25', 3, 5, 1, '2024-2025', 1, 200, NULL),
(508, 98, 15, 18.00, '1er trimestre', '2024-2025', '2025-08-24 21:47:38', 3, 5, 1, '2024-2025', 1, 200, NULL),
(509, 113, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:48:08', 3, 5, 1, '2024-2025', 1, 200, NULL),
(510, 113, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-24 21:48:20', 3, 5, 1, '2024-2025', 1, 200, NULL),
(511, 110, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:49:30', 3, 5, 1, '2024-2025', 1, 200, NULL),
(512, 110, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-24 21:49:47', 3, 5, 1, '2024-2025', 1, 200, NULL),
(513, 103, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:50:03', 3, 5, 1, '2024-2025', 1, 200, NULL),
(514, 103, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:50:19', 3, 5, 1, '2024-2025', 1, 200, NULL),
(515, 106, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:50:48', 3, 5, 1, '2024-2025', 1, 200, NULL),
(516, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:51:00', 3, 5, 1, '2024-2025', 1, 200, NULL),
(517, 97, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:51:13', 3, 5, 1, '2024-2025', 1, 200, NULL),
(518, 97, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:51:32', 3, 5, 1, '2024-2025', 1, 200, NULL),
(519, 104, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:52:40', 3, 5, 1, '2024-2025', 1, 200, NULL),
(520, 104, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:52:50', 3, 5, 1, '2024-2025', 1, 200, NULL),
(521, 111, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-24 21:53:08', 3, 5, 1, '2024-2025', 1, 200, NULL),
(522, 111, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-24 21:53:39', 3, 5, 1, '2024-2025', 1, 200, NULL),
(523, 102, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-24 21:54:01', 3, 5, 1, '2024-2025', 1, 200, NULL),
(524, 102, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 21:54:13', 3, 5, 1, '2024-2025', 1, 200, NULL),
(525, 101, 15, 6.00, '1er trimestre', '2024-2025', '2025-08-24 21:54:43', 3, 5, 1, '2024-2025', 1, 200, NULL),
(526, 101, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-24 21:55:04', 3, 5, 1, '2024-2025', 1, 200, NULL),
(527, 108, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-24 21:55:15', 3, 5, 1, '2024-2025', 1, 200, NULL),
(528, 108, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-24 21:55:26', 3, 5, 1, '2024-2025', 1, 200, NULL),
(529, 105, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 07:42:24', 3, 4, 1, '2024-2025', 1, 83, NULL),
(530, 105, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-25 07:42:38', 3, 4, 1, '2024-2025', 1, 83, NULL),
(531, 100, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 07:43:09', 3, 4, 1, '2024-2025', 1, 83, NULL),
(532, 100, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 07:43:21', 3, 4, 1, '2024-2025', 1, 83, NULL),
(533, 106, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-25 07:43:39', 3, 4, 1, '2024-2025', 1, 83, NULL),
(534, 106, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 07:43:51', 3, 4, 1, '2024-2025', 1, 83, NULL),
(535, 97, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 07:44:04', 3, 4, 1, '2024-2025', 1, 83, NULL),
(536, 97, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 07:44:18', 3, 4, 1, '2024-2025', 1, 83, NULL),
(537, 104, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 07:44:36', 3, 4, 1, '2024-2025', 1, 83, NULL),
(538, 104, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 07:44:48', 3, 4, 1, '2024-2025', 1, 83, NULL),
(539, 111, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-25 07:45:50', 3, 4, 1, '2024-2025', 1, 83, NULL),
(540, 111, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 07:46:02', 3, 4, 1, '2024-2025', 1, 83, NULL),
(541, 112, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 07:49:52', 3, 4, 1, '2024-2025', 1, 83, NULL),
(542, 112, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-25 07:50:11', 3, 4, 1, '2024-2025', 1, 83, NULL),
(543, 39, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 07:50:32', 3, 4, 1, '2024-2025', 1, 83, NULL),
(544, 39, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 07:50:42', 3, 4, 1, '2024-2025', 1, 83, NULL),
(545, 113, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 07:51:08', 3, 4, 1, '2024-2025', 1, 83, NULL),
(546, 113, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 07:51:18', 3, 4, 1, '2024-2025', 1, 83, NULL),
(547, 110, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 07:51:36', 3, 4, 1, '2024-2025', 1, 83, NULL),
(548, 110, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-25 07:51:45', 3, 4, 1, '2024-2025', 1, 83, NULL),
(549, 103, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 07:52:00', 3, 4, 1, '2024-2025', 1, 83, NULL),
(550, 103, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 07:52:11', 3, 4, 1, '2024-2025', 1, 83, NULL),
(551, 108, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-25 07:52:27', 3, 4, 1, '2024-2025', 1, 83, NULL),
(552, 108, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 07:52:41', 3, 4, 1, '2024-2025', 1, 83, NULL),
(553, 102, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 07:52:54', 3, 4, 1, '2024-2025', 1, 83, NULL),
(554, 102, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 07:53:02', 3, 4, 1, '2024-2025', 1, 83, NULL),
(555, 101, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 07:53:46', 3, 4, 1, '2024-2025', 1, 83, NULL),
(556, 101, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 07:54:22', 3, 4, 1, '2024-2025', 1, 83, NULL),
(557, 114, 15, 18.00, '1er trimestre', '2024-2025', '2025-08-25 08:01:16', 3, 4, 1, '2024-2025', 1, 83, NULL),
(558, 114, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 08:01:31', 3, 4, 1, '2024-2025', 1, 83, NULL),
(559, 109, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-25 08:09:20', 3, 4, 1, '2024-2025', 1, 83, NULL),
(560, 109, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 08:09:59', 3, 4, 1, '2024-2025', 1, 83, NULL),
(561, 107, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 08:10:13', 3, 4, 1, '2024-2025', 1, 83, NULL),
(562, 107, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 08:10:34', 3, 4, 1, '2024-2025', 1, 83, NULL),
(563, 98, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 08:10:58', 3, 4, 1, '2024-2025', 1, 83, NULL),
(564, 98, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 08:11:28', 3, 4, 1, '2024-2025', 1, 83, NULL),
(565, 95, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 08:13:06', 3, 4, 1, '2024-2025', 1, 83, NULL),
(566, 95, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 08:13:18', 3, 4, 1, '2024-2025', 1, 83, NULL),
(568, 99, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 08:13:51', 3, 4, 1, '2024-2025', 1, 83, NULL),
(569, 99, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 08:14:03', 3, 4, 1, '2024-2025', 1, 83, NULL),
(570, 105, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 20:43:15', 3, 9, 1, '2024-2025', 1, 354, NULL),
(571, 105, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 20:43:39', 3, 9, 1, '2024-2025', 1, 354, NULL),
(572, 105, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 20:43:55', 3, 9, 1, '2024-2025', 1, 354, NULL),
(573, 100, 15, 2.00, '1er trimestre', '2024-2025', '2025-08-25 20:45:03', 3, 9, 1, '2024-2025', 1, 354, NULL),
(574, 100, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 20:45:16', 3, 9, 1, '2024-2025', 1, 354, NULL),
(575, 100, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-25 20:45:26', 3, 9, 1, '2024-2025', 1, 354, NULL),
(576, 112, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 20:46:18', 3, 9, 1, '2024-2025', 1, 354, NULL),
(577, 112, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 20:46:30', 3, 9, 1, '2024-2025', 1, 354, NULL),
(578, 112, 15, 5.00, '1er trimestre', '2024-2025', '2025-08-25 20:46:44', 3, 9, 1, '2024-2025', 1, 354, NULL),
(579, 39, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 20:48:11', 3, 9, 1, '2024-2025', 1, 354, NULL),
(580, 39, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 20:48:21', 3, 9, 1, '2024-2025', 1, 354, NULL),
(581, 39, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 20:48:54', 3, 9, 1, '2024-2025', 1, 354, NULL),
(582, 114, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-25 20:49:10', 3, 9, 1, '2024-2025', 1, 354, NULL),
(583, 114, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 20:49:22', 3, 9, 1, '2024-2025', 1, 354, NULL),
(584, 114, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 20:49:37', 3, 9, 1, '2024-2025', 1, 354, NULL),
(585, 95, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 20:50:00', 3, 9, 1, '2024-2025', 1, 354, NULL),
(586, 99, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-25 20:50:12', 3, 9, 1, '2024-2025', 1, 354, NULL),
(587, 95, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-25 20:50:28', 3, 9, 1, '2024-2025', 1, 354, NULL),
(588, 95, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 20:50:41', 3, 9, 1, '2024-2025', 1, 354, NULL),
(589, 99, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 20:52:20', 3, 9, 1, '2024-2025', 1, 354, NULL),
(590, 99, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 20:53:16', 3, 9, 1, '2024-2025', 1, 354, NULL),
(591, 109, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 20:53:27', 3, 9, 1, '2024-2025', 1, 354, NULL),
(592, 109, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 20:54:01', 3, 9, 1, '2024-2025', 1, 354, NULL),
(593, 109, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 20:54:12', 3, 9, 1, '2024-2025', 1, 354, NULL),
(594, 107, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 20:56:06', 3, 9, 1, '2024-2025', 1, 354, NULL),
(595, 107, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-25 20:56:18', 3, 9, 1, '2024-2025', 1, 354, NULL),
(596, 107, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 20:56:33', 3, 9, 1, '2024-2025', 1, 354, NULL),
(597, 98, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 20:58:42', 3, 9, 1, '2024-2025', 1, 354, NULL),
(598, 98, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 20:58:53', 3, 9, 1, '2024-2025', 1, 354, NULL),
(599, 98, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 20:59:03', 3, 9, 1, '2024-2025', 1, 354, NULL),
(600, 113, 15, 5.00, '1er trimestre', '2024-2025', '2025-08-25 20:59:42', 3, 9, 1, '2024-2025', 1, 354, NULL),
(601, 113, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 20:59:49', 3, 9, 1, '2024-2025', 1, 354, NULL),
(602, 113, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:00:05', 3, 9, 1, '2024-2025', 1, 354, NULL),
(603, 110, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 21:00:22', 3, 9, 1, '2024-2025', 1, 354, NULL),
(604, 110, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:00:34', 3, 9, 1, '2024-2025', 1, 354, NULL),
(605, 110, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:00:43', 3, 9, 1, '2024-2025', 1, 354, NULL),
(606, 103, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:01:06', 3, 9, 1, '2024-2025', 1, 354, NULL),
(607, 103, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-25 21:01:17', 3, 9, 1, '2024-2025', 1, 354, NULL);
INSERT INTO `grades` (`id`, `student_id`, `class_id`, `grade`, `semester`, `academic_year`, `created_at`, `coefficient`, `subject_id`, `is_published`, `school_year`, `trimester_id`, `created_by`, `sub_subject_id`) VALUES
(608, 103, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:01:29', 3, 9, 1, '2024-2025', 1, 354, NULL),
(609, 108, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-25 21:01:50', 3, 9, 1, '2024-2025', 1, 354, NULL),
(610, 108, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:02:03', 3, 9, 1, '2024-2025', 1, 354, NULL),
(611, 108, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 21:02:16', 3, 9, 1, '2024-2025', 1, 354, NULL),
(612, 101, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:03:31', 3, 9, 1, '2024-2025', 1, 354, NULL),
(613, 101, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:03:43', 3, 9, 1, '2024-2025', 1, 354, NULL),
(614, 101, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:03:56', 3, 9, 1, '2024-2025', 1, 354, NULL),
(615, 102, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:06:20', 3, 9, 1, '2024-2025', 1, 354, NULL),
(616, 102, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:06:32', 3, 9, 1, '2024-2025', 1, 354, NULL),
(617, 102, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:06:43', 3, 9, 1, '2024-2025', 1, 354, NULL),
(618, 111, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:07:07', 3, 9, 1, '2024-2025', 1, 354, NULL),
(619, 111, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-25 21:07:18', 3, 9, 1, '2024-2025', 1, 354, NULL),
(620, 111, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:07:31', 3, 9, 1, '2024-2025', 1, 354, NULL),
(621, 104, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 21:08:28', 3, 9, 1, '2024-2025', 1, 354, NULL),
(622, 104, 15, 18.00, '1er trimestre', '2024-2025', '2025-08-25 21:08:43', 3, 9, 1, '2024-2025', 1, 354, NULL),
(623, 104, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:08:55', 3, 9, 1, '2024-2025', 1, 354, NULL),
(624, 106, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-25 21:09:31', 3, 9, 1, '2024-2025', 1, 354, NULL),
(625, 106, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-25 21:09:43', 3, 9, 1, '2024-2025', 1, 354, NULL),
(626, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 21:09:54', 3, 9, 1, '2024-2025', 1, 354, NULL),
(627, 97, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:11:12', 3, 9, 1, '2024-2025', 1, 354, NULL),
(628, 97, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:11:29', 3, 9, 1, '2024-2025', 1, 354, NULL),
(629, 97, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:11:39', 3, 9, 1, '2024-2025', 1, 354, NULL),
(630, 106, 15, 2.00, '1er trimestre', '2024-2025', '2025-08-25 21:16:08', 3, 10, 1, '2024-2025', 1, 358, NULL),
(631, 106, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:16:39', 3, 10, 1, '2024-2025', 1, 358, NULL),
(632, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 21:16:50', 3, 10, 1, '2024-2025', 1, 358, NULL),
(633, 97, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:17:03', 3, 10, 1, '2024-2025', 1, 358, NULL),
(634, 97, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:17:15', 3, 10, 1, '2024-2025', 1, 358, NULL),
(635, 97, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:17:27', 3, 10, 1, '2024-2025', 1, 358, NULL),
(636, 104, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-25 21:18:03', 3, 10, 1, '2024-2025', 1, 358, NULL),
(637, 104, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:18:14', 3, 10, 1, '2024-2025', 1, 358, NULL),
(638, 104, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:18:26', 3, 10, 1, '2024-2025', 1, 358, NULL),
(639, 111, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-25 21:18:42', 3, 10, 1, '2024-2025', 1, 358, NULL),
(640, 111, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:18:54', 3, 10, 1, '2024-2025', 1, 358, NULL),
(641, 111, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:19:10', 3, 10, 1, '2024-2025', 1, 358, NULL),
(642, 102, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:20:19', 3, 10, 1, '2024-2025', 1, 358, NULL),
(643, 102, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:20:30', 3, 10, 1, '2024-2025', 1, 358, NULL),
(644, 102, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:21:01', 3, 10, 1, '2024-2025', 1, 358, NULL),
(645, 105, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 21:21:19', 3, 10, 1, '2024-2025', 1, 358, NULL),
(646, 105, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 21:22:44', 3, 10, 1, '2024-2025', 1, 358, NULL),
(647, 105, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:22:54', 3, 10, 1, '2024-2025', 1, 358, NULL),
(648, 100, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-25 21:23:21', 3, 10, 1, '2024-2025', 1, 358, NULL),
(649, 100, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:24:35', 3, 10, 1, '2024-2025', 1, 358, NULL),
(650, 100, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:24:48', 3, 10, 1, '2024-2025', 1, 358, NULL),
(651, 112, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:28:25', 3, 10, 1, '2024-2025', 1, 358, NULL),
(652, 112, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:28:47', 3, 10, 1, '2024-2025', 1, 358, NULL),
(653, 112, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:28:59', 3, 10, 1, '2024-2025', 1, 358, NULL),
(654, 39, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:29:12', 3, 10, 1, '2024-2025', 1, 358, NULL),
(655, 39, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:29:22', 3, 10, 1, '2024-2025', 1, 358, NULL),
(656, 39, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:29:31', 3, 10, 1, '2024-2025', 1, 358, NULL),
(657, 114, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 21:31:33', 3, 10, 1, '2024-2025', 1, 358, NULL),
(658, 114, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:31:50', 3, 10, 1, '2024-2025', 1, 358, NULL),
(659, 114, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 21:32:09', 3, 10, 1, '2024-2025', 1, 358, NULL),
(660, 95, 15, 18.00, '1er trimestre', '2024-2025', '2025-08-25 21:32:38', 3, 10, 1, '2024-2025', 1, 358, NULL),
(661, 95, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:32:49', 3, 10, 1, '2024-2025', 1, 358, NULL),
(662, 95, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:32:58', 3, 10, 1, '2024-2025', 1, 358, NULL),
(663, 99, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 21:41:59', 3, 10, 1, '2024-2025', 1, 358, NULL),
(664, 99, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-25 21:42:27', 3, 10, 1, '2024-2025', 1, 358, NULL),
(665, 99, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-25 21:42:37', 3, 10, 1, '2024-2025', 1, 358, NULL),
(666, 109, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 21:42:53', 3, 10, 1, '2024-2025', 1, 358, NULL),
(667, 109, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 21:42:53', 3, 10, 1, '2024-2025', 1, 358, NULL),
(668, 109, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 21:43:02', 3, 10, 1, '2024-2025', 1, 358, NULL),
(669, 98, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:43:22', 3, 10, 1, '2024-2025', 1, 358, NULL),
(670, 98, 15, 4.00, '1er trimestre', '2024-2025', '2025-08-25 21:43:34', 3, 10, 1, '2024-2025', 1, 358, NULL),
(671, 98, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:43:49', 3, 10, 1, '2024-2025', 1, 358, NULL),
(672, 103, 15, 19.50, '1er trimestre', '2024-2025', '2025-08-25 21:47:37', 3, 10, 1, '2024-2025', 1, 358, NULL),
(673, 103, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-25 21:48:08', 3, 10, 1, '2024-2025', 1, 358, NULL),
(674, 103, 15, 17.50, '1er trimestre', '2024-2025', '2025-08-25 21:48:35', 3, 10, 1, '2024-2025', 1, 358, NULL),
(675, 108, 15, 1.00, '1er trimestre', '2024-2025', '2025-08-25 21:51:00', 3, 10, 1, '2024-2025', 1, 358, NULL),
(676, 108, 15, 6.00, '1er trimestre', '2024-2025', '2025-08-25 21:51:20', 3, 10, 1, '2024-2025', 1, 358, NULL),
(677, 108, 15, 3.00, '1er trimestre', '2024-2025', '2025-08-25 21:51:59', 3, 10, 1, '2024-2025', 1, 358, NULL),
(678, 101, 15, 19.00, '1er trimestre', '2024-2025', '2025-08-25 21:53:23', 3, 10, 1, '2024-2025', 1, 358, NULL),
(679, 101, 15, 18.00, '1er trimestre', '2024-2025', '2025-08-25 21:54:03', 3, 10, 1, '2024-2025', 1, 358, NULL),
(680, 101, 15, 19.00, '1er trimestre', '2024-2025', '2025-08-25 21:54:50', 3, 10, 1, '2024-2025', 1, 358, NULL),
(681, 107, 15, 3.00, '1er trimestre', '2024-2025', '2025-08-25 21:55:42', 3, 10, 1, '2024-2025', 1, 358, NULL),
(682, 107, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:55:51', 1, 10, 1, '2024-2025', 1, 358, NULL),
(683, 107, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-25 21:56:02', 3, 10, 1, '2024-2025', 1, 358, NULL),
(684, 113, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-25 21:56:55', 1, 10, 1, '2024-2025', 1, 358, NULL),
(685, 113, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-25 21:57:02', 3, 10, 1, '2024-2025', 1, 358, NULL),
(686, 110, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 22:01:13', 1, 10, 1, '2024-2025', 1, 358, NULL),
(687, 110, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-25 22:01:50', 1, 10, 1, '2024-2025', 1, 358, NULL),
(688, 110, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-25 22:02:01', 3, 10, 1, '2024-2025', 1, 358, NULL),
(689, 105, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 09:08:11', 3, 11, 1, '2024-2025', 1, 228, NULL),
(690, 105, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-26 09:08:18', 3, 11, 1, '2024-2025', 1, 228, NULL),
(691, 100, 15, 17.50, '1er trimestre', '2024-2025', '2025-08-26 09:08:28', 3, 11, 1, '2024-2025', 1, 228, NULL),
(692, 100, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-26 09:08:43', 3, 11, 1, '2024-2025', 1, 228, NULL),
(693, 112, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 09:08:52', 3, 11, 1, '2024-2025', 1, 228, NULL),
(694, 112, 15, 13.50, '1er trimestre', '2024-2025', '2025-08-26 09:08:58', 1, 11, 1, '2024-2025', 1, 228, NULL),
(695, 39, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 09:10:49', 3, 11, 1, '2024-2025', 1, 228, NULL),
(696, 39, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-26 09:10:58', 3, 11, 1, '2024-2025', 1, 228, NULL),
(697, 114, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 09:11:09', 3, 11, 1, '2024-2025', 1, 228, NULL),
(698, 114, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-26 09:11:16', 3, 11, 1, '2024-2025', 1, 228, NULL),
(699, 95, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 09:11:38', 3, 11, 1, '2024-2025', 1, 228, NULL),
(700, 95, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-26 09:11:52', 3, 11, 1, '2024-2025', 1, 228, NULL),
(701, 99, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 13:52:46', 3, 11, 1, '2024-2025', 1, 228, NULL),
(702, 99, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-26 13:52:56', 3, 11, 1, '2024-2025', 1, 228, NULL),
(703, 109, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 13:53:14', 3, 11, 1, '2024-2025', 1, 228, NULL),
(704, 109, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-26 13:53:58', 3, 11, 1, '2024-2025', 1, 228, NULL),
(705, 107, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 13:59:36', 3, 11, 1, '2024-2025', 1, 228, NULL),
(706, 107, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-26 13:59:44', 3, 11, 1, '2024-2025', 1, 228, NULL),
(707, 98, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 13:59:56', 3, 11, 1, '2024-2025', 1, 228, NULL),
(708, 98, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-26 14:00:04', 3, 11, 1, '2024-2025', 1, 228, NULL),
(709, 113, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:00:18', 3, 11, 1, '2024-2025', 1, 228, NULL),
(710, 113, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-26 14:00:25', 3, 11, 1, '2024-2025', 1, 228, NULL),
(711, 110, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:00:37', 3, 11, 1, '2024-2025', 1, 228, NULL),
(712, 110, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-26 14:01:48', 3, 11, 1, '2024-2025', 1, 228, NULL),
(713, 103, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:02:09', 3, 11, 1, '2024-2025', 1, 228, NULL),
(714, 103, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-26 14:02:25', 3, 11, 1, '2024-2025', 1, 228, NULL),
(715, 108, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:03:05', 3, 11, 1, '2024-2025', 1, 228, NULL),
(716, 108, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-26 14:04:51', 3, 11, 1, '2024-2025', 1, 228, NULL),
(717, 101, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:05:00', 3, 11, 1, '2024-2025', 1, 228, NULL),
(718, 101, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-26 14:05:10', 3, 11, 1, '2024-2025', 1, 228, NULL),
(719, 102, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:05:19', 3, 11, 1, '2024-2025', 1, 228, NULL),
(720, 102, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-26 14:05:31', 3, 11, 1, '2024-2025', 1, 228, NULL),
(721, 111, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:05:40', 3, 11, 1, '2024-2025', 1, 228, NULL),
(722, 111, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-26 14:05:48', 3, 11, 1, '2024-2025', 1, 228, NULL),
(723, 104, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:06:00', 3, 11, 1, '2024-2025', 1, 228, NULL),
(724, 104, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-26 14:06:09', 3, 11, 1, '2024-2025', 1, 228, NULL),
(725, 97, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:06:22', 3, 11, 1, '2024-2025', 1, 228, NULL),
(726, 97, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-26 14:06:40', 3, 11, 1, '2024-2025', 1, 228, NULL),
(727, 106, 15, 17.00, '1er trimestre', '2024-2025', '2025-08-26 14:06:49', 3, 11, 1, '2024-2025', 1, 228, NULL),
(728, 106, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-26 14:06:57', 3, 11, 1, '2024-2025', 1, 228, NULL),
(729, 120, 7, 18.00, '1er trimestre', '2024-2025', '2025-08-28 10:55:07', 1, 14, 1, '2024-2025', 1, 1, NULL),
(730, 121, 13, 18.00, '1er trimestre', '2024-2025', '2025-08-28 11:11:23', 1, 14, 1, '2024-2025', 1, 1, NULL),
(731, 121, 13, 17.00, '1er trimestre', '2024-2025', '2025-08-28 11:14:09', 3, 6, 0, '2024-2025', 1, 374, NULL),
(732, 121, 13, 15.00, '1er trimestre', '2024-2025', '2025-08-28 11:14:34', 3, 6, 0, '2024-2025', 1, 374, NULL),
(733, 105, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:34:14', 3, 3, 1, '2024-2025', 1, 368, NULL),
(734, 105, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 10:34:39', 3, 3, 1, '2024-2025', 1, 368, NULL),
(735, 105, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 10:36:32', 3, 3, 1, '2024-2025', 1, 368, NULL),
(736, 100, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:37:36', 3, 3, 1, '2024-2025', 1, 368, NULL),
(737, 100, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 10:37:46', 3, 3, 1, '2024-2025', 1, 368, NULL),
(738, 100, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 10:38:12', 3, 3, 1, '2024-2025', 1, 368, NULL),
(739, 112, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:39:44', 3, 3, 1, '2024-2025', 1, 368, NULL),
(740, 112, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 10:40:41', 3, 3, 1, '2024-2025', 1, 368, NULL),
(741, 112, 15, 12.50, '1er trimestre', '2024-2025', '2025-08-29 10:41:22', 3, 3, 1, '2024-2025', 1, 368, NULL),
(742, 39, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:45:18', 3, 3, 1, '2024-2025', 1, 368, NULL),
(743, 39, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:45:28', 3, 3, 1, '2024-2025', 1, 368, NULL),
(744, 39, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 10:45:39', 3, 3, 1, '2024-2025', 1, 368, NULL),
(745, 114, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:47:06', 3, 3, 1, '2024-2025', 1, 368, NULL),
(746, 114, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 10:47:14', 3, 3, 1, '2024-2025', 1, 368, NULL),
(747, 114, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 10:47:24', 3, 3, 1, '2024-2025', 1, 368, NULL),
(748, 95, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:47:37', 3, 3, 1, '2024-2025', 1, 368, NULL),
(749, 95, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 10:47:44', 3, 3, 1, '2024-2025', 1, 368, NULL),
(750, 95, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 10:47:51', 3, 3, 1, '2024-2025', 1, 368, NULL),
(751, 104, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:48:05', 3, 3, 1, '2024-2025', 1, 368, NULL),
(752, 104, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 10:48:29', 3, 3, 1, '2024-2025', 1, 368, NULL),
(753, 104, 15, 11.50, '1er trimestre', '2024-2025', '2025-08-29 10:48:39', 3, 3, 1, '2024-2025', 1, 368, NULL),
(754, 97, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:48:51', 3, 3, 1, '2024-2025', 1, 368, NULL),
(755, 97, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 10:48:59', 3, 3, 1, '2024-2025', 1, 368, NULL),
(756, 97, 15, 11.50, '1er trimestre', '2024-2025', '2025-08-29 10:49:10', 3, 3, 1, '2024-2025', 1, 368, NULL),
(757, 106, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:49:26', 3, 3, 1, '2024-2025', 1, 368, NULL),
(758, 106, 15, 6.00, '1er trimestre', '2024-2025', '2025-08-29 10:49:34', 3, 3, 1, '2024-2025', 1, 368, NULL),
(759, 106, 15, 9.50, '1er trimestre', '2024-2025', '2025-08-29 10:49:53', 3, 3, 1, '2024-2025', 1, 368, NULL),
(760, 113, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:50:05', 3, 3, 1, '2024-2025', 1, 368, NULL),
(761, 113, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 10:50:33', 3, 3, 1, '2024-2025', 1, 368, NULL),
(762, 113, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 10:50:41', 3, 3, 1, '2024-2025', 1, 368, NULL),
(763, 110, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:51:11', 3, 3, 1, '2024-2025', 1, 368, NULL),
(764, 110, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 10:55:29', 3, 3, 1, '2024-2025', 1, 368, NULL),
(765, 110, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 10:55:38', 3, 3, 1, '2024-2025', 1, 368, NULL),
(767, 103, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:56:16', 3, 3, 1, '2024-2025', 1, 368, NULL),
(768, 103, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 10:56:26', 3, 3, 1, '2024-2025', 1, 368, NULL),
(769, 103, 15, 12.50, '1er trimestre', '2024-2025', '2025-08-29 10:56:35', 3, 3, 1, '2024-2025', 1, 368, NULL),
(770, 101, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:57:02', 3, 3, 1, '2024-2025', 1, 368, NULL),
(771, 101, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 10:57:09', 3, 3, 1, '2024-2025', 1, 368, NULL),
(772, 101, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 10:57:17', 3, 3, 1, '2024-2025', 1, 368, NULL),
(773, 102, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:57:24', 3, 3, 1, '2024-2025', 1, 368, NULL),
(774, 102, 15, 13.50, '1er trimestre', '2024-2025', '2025-08-29 10:57:36', 3, 3, 1, '2024-2025', 1, 368, NULL),
(775, 102, 15, 5.00, '1er trimestre', '2024-2025', '2025-08-29 10:57:43', 3, 3, 1, '2024-2025', 1, 368, NULL),
(776, 111, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:57:53', 3, 3, 1, '2024-2025', 1, 368, NULL),
(777, 111, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 10:58:03', 3, 3, 1, '2024-2025', 1, 368, NULL),
(778, 111, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 10:58:12', 3, 3, 1, '2024-2025', 1, 368, NULL),
(779, 108, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:58:26', 3, 3, 1, '2024-2025', 1, 368, NULL),
(780, 108, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 10:59:04', 3, 3, 1, '2024-2025', 1, 368, NULL),
(781, 108, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-29 10:59:14', 3, 3, 1, '2024-2025', 1, 368, NULL),
(782, 107, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 10:59:25', 3, 3, 1, '2024-2025', 1, 368, NULL),
(783, 107, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:00:26', 3, 3, 1, '2024-2025', 1, 368, NULL),
(784, 107, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:00:34', 3, 3, 1, '2024-2025', 1, 368, NULL),
(785, 98, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 11:00:41', 3, 3, 1, '2024-2025', 1, 368, NULL),
(786, 98, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 11:00:50', 3, 3, 1, '2024-2025', 1, 368, NULL),
(787, 98, 15, 6.00, '1er trimestre', '2024-2025', '2025-08-29 11:01:00', 3, 3, 1, '2024-2025', 1, 368, NULL),
(788, 99, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 11:01:33', 3, 3, 1, '2024-2025', 1, 368, NULL),
(789, 99, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:01:52', 3, 3, 1, '2024-2025', 1, 368, NULL),
(790, 99, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:01:59', 3, 3, 1, '2024-2025', 1, 368, NULL),
(791, 109, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 11:02:33', 3, 3, 1, '2024-2025', 1, 368, NULL),
(792, 109, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:02:55', 3, 3, 1, '2024-2025', 1, 368, NULL),
(793, 109, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:03:04', 3, 3, 1, '2024-2025', 1, 368, NULL),
(794, 105, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:05:33', 3, 7, 1, '2024-2025', 1, 355, NULL),
(795, 105, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:05:42', 3, 7, 1, '2024-2025', 1, 355, NULL),
(796, 105, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:05:53', 3, 7, 1, '2024-2025', 1, 355, NULL),
(797, 100, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:06:01', 3, 7, 1, '2024-2025', 1, 355, NULL),
(798, 100, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:06:16', 3, 7, 1, '2024-2025', 1, 355, NULL),
(799, 100, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:06:23', 3, 7, 1, '2024-2025', 1, 355, NULL),
(800, 112, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:06:31', 3, 7, 1, '2024-2025', 1, 355, NULL),
(801, 112, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:06:38', 3, 7, 1, '2024-2025', 1, 355, NULL),
(802, 112, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:06:47', 3, 7, 1, '2024-2025', 1, 355, NULL),
(803, 39, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:06:56', 3, 7, 1, '2024-2025', 1, 355, NULL),
(804, 39, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:07:02', 3, 7, 1, '2024-2025', 1, 355, NULL),
(805, 39, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 11:07:10', 3, 7, 1, '2024-2025', 1, 355, NULL),
(806, 114, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:07:18', 3, 7, 1, '2024-2025', 1, 355, NULL),
(807, 114, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:07:26', 3, 7, 1, '2024-2025', 1, 355, NULL),
(808, 114, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:07:36', 3, 7, 1, '2024-2025', 1, 355, NULL),
(809, 95, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:07:54', 3, 7, 1, '2024-2025', 1, 355, NULL),
(810, 95, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:08:06', 3, 7, 1, '2024-2025', 1, 355, NULL),
(811, 95, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:08:15', 3, 7, 1, '2024-2025', 1, 355, NULL),
(812, 99, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:08:22', 3, 7, 1, '2024-2025', 1, 355, NULL),
(813, 99, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:08:35', 3, 7, 1, '2024-2025', 1, 355, NULL),
(814, 99, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-29 11:08:43', 3, 7, 1, '2024-2025', 1, 355, NULL),
(815, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:09:13', 3, 7, 1, '2024-2025', 1, 355, NULL),
(816, 106, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:09:24', 3, 7, 1, '2024-2025', 1, 355, NULL),
(817, 106, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:09:31', 3, 7, 1, '2024-2025', 1, 355, NULL),
(818, 97, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:09:41', 3, 7, 1, '2024-2025', 1, 355, NULL),
(819, 97, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:09:48', 3, 7, 1, '2024-2025', 1, 355, NULL),
(820, 97, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 11:09:56', 3, 7, 1, '2024-2025', 1, 355, NULL),
(821, 104, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:10:05', 3, 7, 1, '2024-2025', 1, 355, NULL),
(822, 104, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:10:15', 3, 7, 1, '2024-2025', 1, 355, NULL),
(823, 104, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:10:22', 3, 7, 1, '2024-2025', 1, 355, NULL),
(824, 111, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:10:32', 3, 7, 1, '2024-2025', 1, 355, NULL),
(825, 111, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:11:03', 3, 7, 1, '2024-2025', 1, 355, NULL),
(826, 111, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:11:09', 3, 7, 1, '2024-2025', 1, 355, NULL),
(827, 102, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:11:45', 3, 7, 1, '2024-2025', 1, 355, NULL),
(828, 102, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:11:58', 3, 7, 1, '2024-2025', 1, 355, NULL),
(829, 102, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:12:07', 3, 7, 1, '2024-2025', 1, 355, NULL),
(830, 101, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:12:23', 3, 7, 1, '2024-2025', 1, 355, NULL),
(831, 101, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 11:12:32', 3, 7, 1, '2024-2025', 1, 355, NULL),
(832, 101, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:12:38', 3, 7, 1, '2024-2025', 1, 355, NULL),
(833, 108, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:12:57', 3, 7, 1, '2024-2025', 1, 355, NULL),
(834, 108, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:13:05', 3, 7, 1, '2024-2025', 1, 355, NULL),
(835, 108, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:13:12', 3, 7, 1, '2024-2025', 1, 355, NULL),
(836, 103, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:13:28', 3, 7, 1, '2024-2025', 1, 355, NULL),
(837, 103, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:13:41', 3, 7, 1, '2024-2025', 1, 355, NULL),
(838, 103, 15, 6.00, '1er trimestre', '2024-2025', '2025-08-29 11:13:55', 3, 7, 1, '2024-2025', 1, 355, NULL),
(839, 110, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:14:25', 3, 7, 1, '2024-2025', 1, 355, NULL),
(840, 110, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:14:55', 3, 7, 1, '2024-2025', 1, 355, NULL),
(841, 110, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:15:05', 3, 7, 1, '2024-2025', 1, 355, NULL),
(842, 98, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:15:44', 3, 7, 1, '2024-2025', 1, 355, NULL),
(843, 98, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:15:51', 3, 7, 1, '2024-2025', 1, 355, NULL),
(844, 98, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:16:00', 3, 7, 1, '2024-2025', 1, 355, NULL),
(845, 113, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:16:09', 3, 7, 1, '2024-2025', 1, 355, NULL),
(846, 113, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:16:45', 3, 7, 1, '2024-2025', 1, 355, NULL),
(847, 109, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:20:33', 3, 7, 1, '2024-2025', 1, 355, NULL),
(848, 109, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:20:41', 3, 7, 1, '2024-2025', 1, 355, NULL),
(849, 109, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:20:51', 3, 7, 1, '2024-2025', 1, 355, NULL),
(850, 107, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:21:07', 3, 7, 1, '2024-2025', 1, 355, NULL),
(851, 107, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:21:17', 3, 7, 1, '2024-2025', 1, 355, NULL),
(852, 107, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:21:26', 3, 7, 1, '2024-2025', 1, 355, NULL),
(853, 105, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:25:20', 3, 12, 1, '2024-2025', 1, 229, NULL),
(854, 105, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:25:40', 3, 12, 1, '2024-2025', 1, 229, NULL),
(855, 100, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 11:26:04', 3, 12, 1, '2024-2025', 1, 229, NULL),
(856, 100, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:26:16', 3, 12, 1, '2024-2025', 1, 229, NULL),
(857, 112, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:26:31', 3, 12, 1, '2024-2025', 1, 229, NULL),
(858, 112, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:26:42', 3, 12, 1, '2024-2025', 1, 229, NULL),
(859, 39, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:26:51', 3, 12, 1, '2024-2025', 1, 229, NULL),
(860, 39, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:27:02', 3, 12, 1, '2024-2025', 1, 229, NULL),
(861, 114, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:27:09', 3, 12, 1, '2024-2025', 1, 229, NULL),
(862, 114, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:27:15', 3, 12, 1, '2024-2025', 1, 229, NULL),
(863, 95, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:27:28', 3, 12, 1, '2024-2025', 1, 229, NULL),
(864, 95, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:27:39', 3, 12, 1, '2024-2025', 1, 229, NULL),
(865, 99, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:27:48', 3, 12, 1, '2024-2025', 1, 229, NULL),
(866, 99, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:27:54', 3, 12, 1, '2024-2025', 1, 229, NULL),
(867, 109, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:28:03', 3, 12, 1, '2024-2025', 1, 229, NULL),
(868, 109, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 11:28:22', 3, 12, 1, '2024-2025', 1, 229, NULL),
(869, 107, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:28:43', 3, 12, 1, '2024-2025', 1, 229, NULL),
(870, 107, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-29 11:28:54', 3, 12, 1, '2024-2025', 1, 229, NULL),
(871, 98, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:29:12', 3, 12, 1, '2024-2025', 1, 229, NULL),
(872, 98, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:29:26', 3, 12, 1, '2024-2025', 1, 229, NULL),
(873, 113, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:29:34', 3, 12, 1, '2024-2025', 1, 229, NULL),
(874, 113, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 11:29:44', 3, 12, 1, '2024-2025', 1, 229, NULL),
(875, 110, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:29:59', 3, 12, 1, '2024-2025', 1, 229, NULL),
(876, 110, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:30:06', 3, 12, 1, '2024-2025', 1, 229, NULL),
(877, 103, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:30:24', 3, 12, 1, '2024-2025', 1, 229, NULL),
(878, 103, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:30:39', 3, 12, 1, '2024-2025', 1, 229, NULL),
(879, 108, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:31:09', 3, 12, 1, '2024-2025', 1, 229, NULL),
(880, 108, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-29 11:31:16', 3, 12, 1, '2024-2025', 1, 229, NULL),
(881, 101, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:31:31', 3, 12, 1, '2024-2025', 1, 229, NULL),
(882, 101, 15, 6.00, '1er trimestre', '2024-2025', '2025-08-29 11:31:39', 3, 12, 1, '2024-2025', 1, 229, NULL),
(883, 102, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:31:48', 3, 12, 1, '2024-2025', 1, 229, NULL),
(884, 102, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:31:57', 3, 12, 1, '2024-2025', 1, 229, NULL),
(885, 106, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:32:06', 3, 12, 1, '2024-2025', 1, 229, NULL),
(886, 106, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:32:17', 3, 12, 1, '2024-2025', 1, 229, NULL),
(887, 97, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:32:24', 3, 12, 1, '2024-2025', 1, 229, NULL),
(888, 97, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:32:35', 3, 12, 1, '2024-2025', 1, 229, NULL),
(889, 111, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:32:41', 3, 12, 1, '2024-2025', 1, 229, NULL),
(890, 111, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:32:57', 3, 12, 1, '2024-2025', 1, 229, NULL),
(891, 104, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:33:06', 3, 12, 1, '2024-2025', 1, 229, NULL),
(892, 104, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 11:33:24', 3, 12, 1, '2024-2025', 1, 229, NULL),
(893, 105, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:34:58', 4, 1, 1, '2024-2025', 1, 82, NULL),
(894, 105, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:35:07', 4, 1, 1, '2024-2025', 1, 82, NULL),
(895, 105, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:35:24', 4, 1, 1, '2024-2025', 1, 82, NULL),
(896, 100, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:35:43', 4, 1, 1, '2024-2025', 1, 82, NULL),
(897, 100, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:35:52', 4, 1, 1, '2024-2025', 1, 82, NULL),
(898, 100, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:36:01', 4, 1, 1, '2024-2025', 1, 82, NULL),
(899, 112, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:36:11', 4, 1, 1, '2024-2025', 1, 82, NULL),
(900, 112, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:36:21', 4, 1, 1, '2024-2025', 1, 82, NULL),
(901, 112, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:36:31', 4, 1, 1, '2024-2025', 1, 82, NULL),
(902, 39, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:36:43', 4, 1, 1, '2024-2025', 1, 82, NULL),
(903, 39, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:36:58', 4, 1, 1, '2024-2025', 1, 82, NULL),
(904, 39, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:37:07', 4, 1, 1, '2024-2025', 1, 82, NULL),
(905, 114, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:37:36', 4, 1, 1, '2024-2025', 1, 82, NULL),
(906, 114, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:37:44', 4, 1, 1, '2024-2025', 1, 82, NULL),
(907, 114, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:37:54', 4, 1, 1, '2024-2025', 1, 82, NULL),
(908, 95, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:38:04', 4, 1, 1, '2024-2025', 1, 82, NULL),
(909, 95, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 11:38:12', 4, 1, 1, '2024-2025', 1, 82, NULL),
(910, 95, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:38:20', 4, 1, 1, '2024-2025', 1, 82, NULL),
(911, 99, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:38:47', 4, 1, 1, '2024-2025', 1, 82, NULL),
(912, 99, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:38:54', 4, 1, 1, '2024-2025', 1, 82, NULL),
(913, 99, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:39:04', 4, 1, 1, '2024-2025', 1, 82, NULL),
(914, 109, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:39:14', 4, 1, 1, '2024-2025', 1, 82, NULL),
(915, 109, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:39:20', 4, 1, 1, '2024-2025', 1, 82, NULL),
(916, 109, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:39:28', 4, 1, 1, '2024-2025', 1, 82, NULL),
(917, 107, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:39:45', 4, 1, 1, '2024-2025', 1, 82, NULL),
(918, 107, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:39:54', 4, 1, 1, '2024-2025', 1, 82, NULL),
(919, 107, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:40:02', 4, 1, 1, '2024-2025', 1, 82, NULL),
(920, 98, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:40:20', 4, 1, 1, '2024-2025', 1, 82, NULL),
(921, 98, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:40:39', 4, 1, 1, '2024-2025', 1, 82, NULL),
(922, 98, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:40:46', 4, 1, 1, '2024-2025', 1, 82, NULL),
(923, 113, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:40:54', 4, 1, 1, '2024-2025', 1, 82, NULL),
(924, 113, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:41:03', 4, 1, 1, '2024-2025', 1, 82, NULL),
(925, 113, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:41:12', 4, 1, 1, '2024-2025', 1, 82, NULL),
(926, 110, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:41:37', 4, 1, 1, '2024-2025', 1, 82, NULL),
(927, 110, 15, 15.00, '1er trimestre', '2024-2025', '2025-08-29 11:42:06', 4, 1, 1, '2024-2025', 1, 82, NULL),
(928, 110, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:42:14', 4, 1, 1, '2024-2025', 1, 82, NULL),
(929, 103, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:43:09', 4, 1, 1, '2024-2025', 1, 82, NULL),
(930, 103, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:43:19', 4, 1, 1, '2024-2025', 1, 82, NULL),
(931, 103, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:43:27', 4, 1, 1, '2024-2025', 1, 82, NULL),
(932, 108, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:43:44', 4, 1, 1, '2024-2025', 1, 82, NULL),
(933, 108, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:43:52', 4, 1, 1, '2024-2025', 1, 82, NULL),
(934, 108, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:44:00', 4, 1, 1, '2024-2025', 1, 82, NULL),
(935, 101, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:44:52', 4, 1, 1, '2024-2025', 1, 82, NULL),
(936, 101, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:45:00', 4, 1, 1, '2024-2025', 1, 82, NULL),
(937, 101, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:45:06', 4, 1, 1, '2024-2025', 1, 82, NULL),
(938, 106, 15, 16.00, '1er trimestre', '2024-2025', '2025-08-29 11:45:33', 4, 1, 1, '2024-2025', 1, 82, NULL),
(939, 106, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:45:51', 4, 1, 1, '2024-2025', 1, 82, NULL),
(940, 106, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:45:58', 4, 1, 1, '2024-2025', 1, 82, NULL),
(941, 97, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:47:05', 4, 1, 1, '2024-2025', 1, 82, NULL),
(942, 97, 15, 11.00, '1er trimestre', '2024-2025', '2025-08-29 11:47:15', 4, 1, 1, '2024-2025', 1, 82, NULL),
(943, 97, 15, 9.00, '1er trimestre', '2024-2025', '2025-08-29 11:47:22', 4, 1, 1, '2024-2025', 1, 82, NULL),
(944, 111, 15, 8.00, '1er trimestre', '2024-2025', '2025-08-29 11:47:33', 4, 1, 1, '2024-2025', 1, 82, NULL),
(945, 111, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:47:42', 4, 1, 1, '2024-2025', 1, 82, NULL),
(946, 111, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:47:57', 4, 1, 1, '2024-2025', 1, 82, NULL),
(947, 104, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:48:07', 4, 1, 1, '2024-2025', 1, 82, NULL),
(948, 104, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:48:14', 4, 1, 1, '2024-2025', 1, 82, NULL),
(949, 104, 15, 14.00, '1er trimestre', '2024-2025', '2025-08-29 11:48:21', 4, 1, 1, '2024-2025', 1, 82, NULL),
(950, 102, 15, 12.00, '1er trimestre', '2024-2025', '2025-08-29 11:48:30', 4, 1, 1, '2024-2025', 1, 82, NULL),
(951, 102, 15, 7.00, '1er trimestre', '2024-2025', '2025-08-29 11:48:39', 4, 1, 1, '2024-2025', 1, 82, NULL),
(952, 102, 15, 10.00, '1er trimestre', '2024-2025', '2025-08-29 11:48:48', 4, 1, 1, '2024-2025', 1, 82, NULL),
(953, 39, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(954, 95, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(955, 97, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(956, 98, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(957, 99, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(958, 100, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(959, 101, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(960, 102, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(961, 103, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(962, 104, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(963, 105, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(964, 106, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(965, 107, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(966, 108, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(967, 109, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(968, 110, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(969, 111, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(970, 112, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(971, 113, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(972, 114, 15, 13.00, '1er trimestre', '2024-2025', '2025-08-29 11:50:56', 1, 14, 1, '2024-2025', 1, 1, NULL),
(973, 46, 5, 10.00, '1er trimestre', '2024-2025', '2025-09-06 16:37:28', 1, 1, 1, '2024-2025', 1, 82, NULL),
(974, 129, 14, 12.00, '1er trimestre', '2024-2025', '2025-09-06 20:45:14', 1, 1, 1, '2024-2025', 1, 82, NULL),
(975, 46, 5, 15.00, '1er trimestre', '2024-2025', '2025-09-06 20:53:01', 1, 1, 1, '2024-2025', 1, 82, NULL),
(984, 180, 10, 15.00, '1er trimestre', '2025-2026', '2025-09-07 01:41:26', 1, 6, 1, '2025-2026', 1, 199, 2),
(985, 180, 10, 17.00, '1er trimestre', '2025-2026', '2025-09-07 01:47:26', 1, 6, 1, '2025-2026', 1, 199, 2),
(986, 180, 10, 12.00, '1er trimestre', '2025-2026', '2025-09-07 01:53:47', 1, 6, 1, '2025-2026', 1, 199, 1),
(987, 180, 10, 15.00, '1er trimestre', '2025-2026', '2025-09-07 13:53:57', 1, 1, 1, '2025-2026', 1, 199, NULL),
(988, 180, 10, 12.00, '1er trimestre', '2025-2026', '2025-09-07 13:54:06', 1, 1, 1, '2025-2026', 1, 199, NULL),
(989, 180, 10, 13.00, '1er trimestre', '2025-2026', '2025-09-07 14:49:55', 2, 6, 1, '2025-2026', 1, 199, 3),
(990, 128, 7, 15.00, '1er trimestre', '2024-2025', '2025-09-19 16:28:49', 1, 1, 0, '2024-2025', 1, 82, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `installments`
--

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

INSERT INTO `installment_payments` (`id`, `installment_id`, `level_installment_id`, `student_id`, `amount_paid`, `payment_date`, `payment_method`, `status`, `description`, `created_by`, `school_year`, `balance_carried_forward`, `carried_to_installment_id`, `created_at`, `updated_at`) VALUES
(151, NULL, 50, 12, 50000.00, '2025-08-30 20:10:35', 'cash', 'completed', 'Reliquat année précédente - versement 1', 1, '2023-2024', 0.00, NULL, '2025-08-30 20:10:35', '2025-08-30 20:10:35'),
(152, NULL, 51, 12, 40000.00, '2025-08-30 20:10:35', 'cash', 'completed', 'Reliquat année précédente - versement 2', 1, '2023-2024', 0.00, NULL, '2025-08-30 20:10:35', '2025-08-30 20:10:35'),
(153, NULL, 52, 12, 30000.00, '2025-08-30 20:10:35', 'cash', 'completed', 'Reliquat année précédente - versement 3', 1, '2023-2024', 0.00, NULL, '2025-08-30 20:10:35', '2025-08-30 20:10:35'),
(154, NULL, 53, 12, 30000.00, '2025-08-30 20:10:35', 'cash', 'completed', 'Reliquat année précédente - versement 4', 1, '2023-2024', 0.00, NULL, '2025-08-30 20:10:35', '2025-08-30 20:10:35'),
(221, NULL, 60, 12, 10000.00, '2025-09-01 10:25:39', 'cash', 'completed', 'Surplus inscription - 10000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(222, NULL, 50, 116, 50000.00, '2025-09-01 10:25:39', 'cash', 'completed', 'Surplus inscription - 50000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(223, NULL, 48, 120, 50000.00, '2025-09-01 10:25:39', 'cash', 'completed', 'Surplus inscription - 50000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(224, NULL, 49, 120, 30000.00, '2025-09-01 10:25:39', 'cash', 'completed', 'Surplus inscription - 30000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(225, NULL, 48, 121, 50000.00, '2025-09-01 10:25:39', 'cash', 'completed', 'Surplus inscription - 50000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(226, NULL, 50, 127, 20000.00, '2025-09-01 10:25:40', 'cash', 'completed', 'Surplus inscription - 20000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(227, NULL, 50, 128, 10000.00, '2025-09-01 10:25:40', 'cash', 'completed', 'Surplus inscription - 10000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(228, NULL, 60, 129, 10000.00, '2025-09-01 10:25:40', 'cash', 'completed', 'Surplus inscription - 10000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(229, NULL, 60, 130, 10000.00, '2025-09-01 10:25:40', 'cash', 'completed', 'Surplus inscription - 10000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(230, NULL, 39, 132, 20000.00, '2025-09-01 10:25:40', 'cash', 'completed', 'Surplus inscription - 20000.00 F CFA', 1, '2024-2025', 0.00, NULL, '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(231, NULL, 39, 136, 10000.00, '2025-09-01 10:25:40', 'cash', 'completed', 'Surplus inscription - 10000.00 F CFA', 1, '2025-2026', 0.00, NULL, '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(232, NULL, 39, 137, 10000.00, '2025-09-01 10:25:40', 'cash', 'completed', 'Surplus inscription - 10000.00 F CFA', 1, '2025-2026', 0.00, NULL, '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(233, NULL, 39, 138, 10000.00, '2025-09-01 10:25:40', 'cash', 'completed', 'Surplus inscription - 10000.00 F CFA', 1, '2025-2026', 0.00, NULL, '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(235, NULL, 39, 166, 10000.00, '2025-09-01 10:25:40', 'cash', 'completed', 'Surplus inscription - 10000.00 F CFA', 1, '2025-2026', 0.00, NULL, '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(236, NULL, 60, 167, 20000.00, '2025-09-02 12:22:28', 'cash', 'completed', 'Surplus inscription - 20000 F CFA', 1, '2025-2026', 0.00, NULL, '2025-09-02 12:22:28', '2025-09-02 12:22:28'),
(237, NULL, 56, 167, 20000.00, '2025-09-02 12:22:28', 'cash', 'completed', 'Surplus inscription - versement 1', 1, '2025-2026', 0.00, NULL, '2025-09-02 12:22:28', '2025-09-02 12:22:28'),
(244, NULL, 60, 172, 10000.00, '2025-09-02 15:50:54', 'cash', 'completed', 'Surplus inscription - 10000 F CFA', 1, '2025-2026', 0.00, NULL, '2025-09-02 15:50:54', '2025-09-02 15:50:54'),
(246, NULL, 60, 174, 10000.00, '2025-09-02 16:10:31', 'cash', 'completed', 'Surplus inscription - versement 1', 1, '2025-2026', 0.00, NULL, '2025-09-02 16:10:31', '2025-09-02 16:10:31'),
(255, NULL, 60, 177, 50000.00, '2025-09-02 16:50:12', 'cash', 'completed', 'Surplus inscription - versement 1', 1, '2025-2026', 0.00, NULL, '2025-09-02 16:50:12', '2025-09-02 16:50:12'),
(256, NULL, 61, 177, 10000.00, '2025-09-02 16:50:12', 'cash', 'completed', 'Surplus inscription - versement 2', 1, '2025-2026', 0.00, NULL, '2025-09-02 16:50:12', '2025-09-02 16:50:12'),
(257, NULL, 61, 177, 40000.00, '2025-09-02 16:51:11', 'cash', 'completed', 'Paiement automatique via paiement direct (ID: 800)', 1, '2025-2026', 0.00, NULL, '2025-09-02 16:51:11', '2025-09-02 16:51:11'),
(258, NULL, 62, 177, 10000.00, '2025-09-02 16:51:11', 'cash', 'completed', 'Paiement automatique via paiement direct (ID: 800)', 1, '2025-2026', 0.00, NULL, '2025-09-02 16:51:11', '2025-09-02 16:51:11'),
(259, NULL, 62, 177, 40000.00, '2025-09-02 18:02:19', 'cash', 'completed', 'Paiement automatique via paiement direct (ID: 801)', 1, '2025-2026', 0.00, NULL, '2025-09-02 18:02:19', '2025-09-02 18:02:19'),
(260, NULL, 63, 177, 10000.00, '2025-09-02 18:02:19', 'cash', 'completed', 'Paiement automatique via paiement direct (ID: 801)', 1, '2025-2026', 0.00, NULL, '2025-09-02 18:02:19', '2025-09-02 18:02:19'),
(261, NULL, 63, 177, 10000.00, '2025-09-02 18:04:21', 'check', 'completed', 'Paiement automatique via chèque approuvé (ID: 802)', 1, '2025-2026', 0.00, NULL, '2025-09-02 18:04:21', '2025-09-02 18:04:21'),
(262, NULL, 63, 177, 10000.00, '2025-09-02 18:11:52', 'bon_reduction', 'completed', 'Paiement automatique via bon/prise en charge approuvé (ID: 78)', 1, '2025-2026', 0.00, NULL, '2025-09-02 18:11:52', '2025-09-02 18:11:52'),
(263, NULL, 60, 178, 50000.00, '2025-09-02 22:06:36', 'cash', 'completed', 'Surplus inscription - versement 1', 1, '2025-2026', 0.00, NULL, '2025-09-02 22:06:36', '2025-09-02 22:06:36'),
(264, NULL, 61, 178, 10000.00, '2025-09-02 22:06:36', 'cash', 'completed', 'Surplus inscription - versement 2', 1, '2025-2026', 0.00, NULL, '2025-09-02 22:06:36', '2025-09-02 22:06:36'),
(265, NULL, 39, 137, 10000.00, '2025-09-02 22:41:22', 'cash', 'completed', 'Paiement automatique via paiement direct (ID: 804)', 1, '2025-2026', 0.00, NULL, '2025-09-02 22:41:22', '2025-09-02 22:41:22'),
(266, NULL, 60, 179, 50000.00, '2025-09-02 23:20:00', 'cash', 'completed', 'Surplus inscription - versement 1', 1, '2025-2026', 0.00, NULL, '2025-09-02 23:20:00', '2025-09-02 23:20:00'),
(267, NULL, 63, 177, 20000.00, '2025-09-10 11:10:42', 'cash', 'completed', 'Paiement automatique via paiement direct (ID: 809)', 1, '2025-2026', 0.00, NULL, '2025-09-10 11:10:42', '2025-09-10 11:10:42'),
(268, NULL, 39, 136, 40000.00, '2025-09-17 12:50:24', 'cash', 'completed', 'Paiement automatique via paiement direct (ID: 813)', 1, '2025-2026', 0.00, NULL, '2025-09-17 12:50:24', '2025-09-17 12:50:24');

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `installment_summary`
-- (Voir ci-dessous la vue réelle)
--
CREATE TABLE `installment_summary` (
`installment_id` int(11)
,`class_id` int(11)
,`payment_type` enum('assigned','non_assigned')
,`installment_number` int(11)
,`installment_amount` decimal(10,2)
,`due_date` date
,`percentage` decimal(5,2)
,`student_id` int(11)
,`total_amount` decimal(10,2)
,`amount_paid` decimal(10,2)
,`balance` decimal(10,2)
,`is_overdue` tinyint(1)
,`last_payment_date` timestamp
,`school_year` varchar(20)
,`class_name` varchar(100)
,`student_name` varchar(201)
,`registration_number` varchar(50)
);

-- --------------------------------------------------------

--
-- Structure de la table `levels`
--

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

INSERT INTO `levels` (`id`, `name`, `display_name`, `order_index`, `amount`, `amount_non_assigned`, `created_at`, `updated_at`, `registration_fee_assigned`, `registration_fee_non_assigned`) VALUES
(1, '6eme', '6ème', 1, 100000.00, 150000.00, '2025-08-26 10:14:49', '2025-08-26 13:30:52', 20000.00, 50000.00),
(2, '5eme', '5ème', 2, 120000.00, 150000.00, '2025-08-26 10:14:49', '2025-08-26 13:31:25', 20000.00, 50000.00),
(3, '4eme', '4ème', 3, 80000.00, 150000.00, '2025-08-26 10:14:49', '2025-08-26 10:14:49', NULL, NULL),
(4, '3eme', '3ème', 4, 30000.00, 100000.00, '2025-08-26 10:14:49', '2025-08-26 10:14:49', NULL, NULL),
(5, 'seconde', 'Seconde', 5, 100000.00, 200000.00, '2025-08-26 10:14:49', '2025-08-26 13:31:47', 20000.00, 50000.00),
(6, 'premiere', 'Première', 6, 150000.00, 250000.00, '2025-08-26 10:14:49', '2025-08-27 11:22:22', 20000.00, 50000.00),
(7, 'terminale', 'Terminale', 7, 300000.00, 500000.00, '2025-08-26 10:14:49', '2025-08-26 10:14:49', NULL, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `level_installments`
--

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

INSERT INTO `level_installments` (`id`, `level_id`, `payment_type`, `installment_number`, `amount`, `due_date`, `percentage`, `created_at`, `updated_at`) VALUES
(35, 1, 'assigned', 1, 50000.00, '2025-08-25', 62.50, '2025-08-26 13:56:18', '2025-08-26 13:56:18'),
(38, 1, 'assigned', 2, 30000.00, '2025-08-28', 37.50, '2025-08-26 13:58:11', '2025-08-26 13:58:11'),
(39, 1, 'non_assigned', 1, 50000.00, '2025-08-25', 50.00, '2025-08-26 13:58:35', '2025-08-26 13:58:35'),
(40, 1, 'non_assigned', 2, 30000.00, '2025-08-27', 30.00, '2025-08-26 13:58:52', '2025-08-26 13:58:52'),
(41, 1, 'non_assigned', 3, 20000.00, '2025-08-27', 20.00, '2025-08-26 13:59:21', '2025-08-26 13:59:21'),
(42, 2, 'assigned', 1, 50000.00, '2025-08-25', 50.00, '2025-08-26 14:00:32', '2025-08-26 14:00:32'),
(43, 2, 'assigned', 2, 50000.00, '2025-08-27', 50.00, '2025-08-26 14:00:52', '2025-08-26 14:00:52'),
(44, 2, 'non_assigned', 1, 30000.00, '2025-08-27', 30.00, '2025-08-26 14:01:31', '2025-08-26 14:01:31'),
(45, 2, 'non_assigned', 2, 30000.00, '2025-08-30', 30.00, '2025-08-26 14:01:51', '2025-08-26 14:01:51'),
(46, 2, 'non_assigned', 3, 20000.00, '2025-08-31', 20.00, '2025-08-26 14:02:21', '2025-08-26 14:02:21'),
(47, 2, 'non_assigned', 4, 20000.00, '2025-09-04', 20.00, '2025-08-26 14:02:37', '2025-08-26 14:02:37'),
(48, 5, 'assigned', 1, 50000.00, '2025-08-25', 62.50, '2025-08-26 14:03:15', '2025-08-26 14:03:15'),
(49, 5, 'assigned', 2, 30000.00, '2025-09-02', 37.50, '2025-08-26 14:03:31', '2025-08-26 14:03:31'),
(50, 5, 'non_assigned', 1, 50000.00, '2025-08-25', 33.33, '2025-08-26 14:04:09', '2025-08-26 14:04:09'),
(51, 5, 'non_assigned', 2, 40000.00, '2025-08-29', 26.67, '2025-08-26 14:04:34', '2025-08-26 14:04:34'),
(52, 5, 'non_assigned', 3, 30000.00, '2025-08-31', 20.00, '2025-08-26 14:04:52', '2025-08-26 14:04:52'),
(53, 5, 'non_assigned', 4, 30000.00, '2025-09-06', 20.00, '2025-08-26 14:05:11', '2025-08-26 14:05:11'),
(56, 6, 'assigned', 1, 50000.00, '2025-08-26', 38.46, '2025-08-27 11:23:39', '2025-08-27 11:23:39'),
(57, 6, 'assigned', 2, 40000.00, '2025-08-29', 30.77, '2025-08-27 11:24:04', '2025-08-27 11:24:04'),
(58, 6, 'assigned', 3, 30000.00, '2025-09-03', 23.08, '2025-08-27 11:24:20', '2025-08-27 11:24:20'),
(59, 6, 'assigned', 4, 10000.00, '2025-09-05', 7.69, '2025-08-27 11:28:46', '2025-08-27 11:28:46'),
(60, 6, 'non_assigned', 1, 50000.00, '2025-08-29', 25.00, '2025-08-30 19:53:22', '2025-08-30 19:53:22'),
(61, 6, 'non_assigned', 2, 50000.00, '2025-09-01', 25.00, '2025-08-30 19:53:47', '2025-08-30 19:53:47'),
(62, 6, 'non_assigned', 3, 50000.00, '2025-09-05', 25.00, '2025-08-30 19:54:07', '2025-08-30 19:54:07'),
(63, 6, 'non_assigned', 4, 50000.00, '2025-09-06', 25.00, '2025-08-30 19:54:27', '2025-08-30 19:54:27');

-- --------------------------------------------------------

--
-- Structure de la table `notifications`
--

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

INSERT INTO `notifications` (`id`, `title`, `message`, `type`, `student_id`, `class_id`, `sender_id`, `created_at`, `event_date`, `subject_id`, `school_year`) VALUES
(48, 'Absence de Kuyo Jean', 'Votre enfant Kuyo Jean a été noté absent le 2025-07-11 pour le cours de HISTOIRE dispensé par ZADI ANGE. Absence justifiée.', 'private', 12, NULL, NULL, '2025-07-11 13:22:55', '2025-07-11 15:22:55', 3, '2024-2025'),
(49, 'Devoir', 'Devoir de niveau se samedi', 'class', NULL, 7, 1, '2025-07-11 13:36:52', '2025-07-19 20:40:00', NULL, '2024-2025'),
(60, 'Invitation', 'Ceremonie de cloture de l\'année scolaire', 'public', NULL, NULL, 1, '2025-07-25 09:43:44', '2025-07-27 10:00:00', NULL, '2024-2025'),
(61, 'convocation', 'Bonjour monsieur Gnanti vous êres convoqué par l\'educateur Gnahore Jaques', 'class', NULL, 1, 1, '2025-07-25 09:45:40', '2025-07-30 08:45:00', NULL, '2024-2025'),
(62, 'Convocation ', 'veillez  ', 'class', NULL, 10, 1, '2025-07-25 09:54:53', '2025-07-29 11:54:00', NULL, '2024-2025'),
(63, 'Sorti de classe', 'tous les élèves de la classe sont prié de se rendre a l\'etablissement pour une sortie au jardi botanique', 'class', NULL, 1, 1, '2025-07-25 11:20:20', '2025-07-29 22:00:00', NULL, '2024-2025'),
(70, 'Absence de Yves Zagba', 'Votre enfant Yves Zagba a été noté absent le 2025-08-03 pour le cours de Anglais dispensé par Elisee Kouyo. Absence non justifiée.', 'private', 38, NULL, NULL, '2025-08-03 20:26:28', '2025-08-03 22:26:28', 7, '2025-2026'),
(71, 'Absence de Ibrahim Sidibé', 'Votre enfant Ibrahim Sidibé a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence non justifiée.', 'private', 50, NULL, NULL, '2025-08-03 22:43:57', '2025-08-04 00:43:57', 5, '2025-2026'),
(72, 'Absence de Victoire Kouyo', 'Votre enfant Victoire Kouyo a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence non justifiée.', 'private', 47, NULL, NULL, '2025-08-03 22:44:11', '2025-08-04 00:44:11', 5, '2025-2026'),
(73, 'Absence de Yves Zagba', 'Votre enfant Yves Zagba a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence non justifiée.', 'private', 38, NULL, NULL, '2025-08-03 22:44:22', '2025-08-04 00:44:22', 5, '2025-2026'),
(74, 'Absence de Ibrahim Sidibé', 'Votre enfant Ibrahim Sidibé a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence justifiée.', 'private', 50, NULL, NULL, '2025-08-03 22:47:26', '2025-08-04 00:47:26', 5, '2025-2026'),
(75, 'Absence de Yves Zagba', 'Votre enfant Yves Zagba a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence justifiée.', 'private', 38, NULL, NULL, '2025-08-03 22:50:29', '2025-08-04 00:50:29', 5, '2025-2026'),
(76, 'Absence de Ibrahim Sidibé', 'Votre enfant Ibrahim Sidibé a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence justifiée.', 'private', 50, NULL, NULL, '2025-08-03 22:50:29', '2025-08-04 00:50:29', 5, '2025-2026'),
(77, 'Absence de Victoire Kouyo', 'Votre enfant Victoire Kouyo a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence non justifiée.', 'private', 47, NULL, NULL, '2025-08-03 22:50:29', '2025-08-04 00:50:29', 5, '2025-2026'),
(78, 'Absence de Yves Zagba', 'Votre enfant Yves Zagba a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence non justifiée.', 'private', 38, NULL, NULL, '2025-08-03 23:11:55', '2025-08-04 01:11:55', 5, '2025-2026'),
(79, 'Absence de Victoire Kouyo', 'Votre enfant Victoire Kouyo a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence non justifiée.', 'private', 47, NULL, NULL, '2025-08-03 23:11:55', '2025-08-04 01:11:55', 5, '2025-2026'),
(80, 'Absence de Ibrahim Sidibé', 'Votre enfant Ibrahim Sidibé a été noté absent le 2025-08-03 pour le cours de SVT dispensé par David Ouattara. Absence non justifiée.', 'private', 50, NULL, NULL, '2025-08-03 23:11:55', '2025-08-04 01:11:55', 5, '2025-2026'),
(81, 'Absence de Yves Zagba', 'Votre enfant Yves Zagba a été noté absent le 2025-08-04 pour le cours de Mathématique dispensé par ZADI ANGE. Absence justifiée.', 'private', 38, NULL, NULL, '2025-08-04 10:49:32', '2025-08-04 12:49:32', 1, '2025-2026'),
(82, 'Absence de Yves Zagba', 'Votre enfant Yves Zagba a été noté absent le 2025-08-04 pour le cours de Mathématique dispensé par ZADI ANGE. Absence non justifiée.', 'private', 38, NULL, NULL, '2025-08-04 10:50:14', '2025-08-04 12:50:14', 1, '2025-2026'),
(83, 'sortie', 'vous êtes convies au jardin botanique', 'class', NULL, 7, 1, '2025-08-13 12:53:46', '2025-08-30 14:53:00', NULL, '2025-2026'),
(84, 'convocation', 'vous êtes convoqué par votre éducateur', 'private', NULL, NULL, 1, '2025-08-15 12:52:14', '2025-08-15 14:52:00', NULL, '2025-2026'),
(85, 'toi ', 'je veux te voir demain dans mon bureau', 'private', NULL, NULL, 1, '2025-08-15 14:22:09', '2025-08-16 16:22:00', NULL, '2025-2026'),
(86, 'Absence de Yves Zagba', 'Votre enfant Yves Zagba a été noté absent le 2025-08-15 pour le cours de Mathématique dispensé par ZADI ANGE. Absence non justifiée.', 'private', 38, NULL, NULL, '2025-08-15 15:28:13', '2025-08-15 16:28:13', 1, '2025-2026'),
(87, 'sortie', 'sortie au jardin', 'class', NULL, 14, 1, '2025-08-20 14:07:53', '2025-08-22 16:07:00', NULL, '2024-2025'),
(88, 'VOYAGE SCOLIARE', 'BLABLACAR', 'class', NULL, 15, 1, '2025-08-22 13:01:35', '2025-08-23 13:01:00', NULL, '2024-2025'),
(89, 'Absence de Yve Gba', 'Votre enfant Yve Gba a été noté absent le 2025-08-22 pour le cours de Français dispensé par Jaques Kone. Absence non justifiée.', 'private', 97, NULL, NULL, '2025-08-22 21:58:48', '2025-08-22 22:58:48', 6, '2024-2025'),
(90, 'Absence de Bernardin  Koffi', 'Votre enfant Bernardin  Koffi a été noté absent le 2025-08-22 pour le cours de Français dispensé par Jaques Kone. Absence justifiée.', 'private', 100, NULL, NULL, '2025-08-22 21:58:48', '2025-08-22 22:58:48', 6, '2024-2025'),
(91, 'Absence de Mathieu N\'guessan', 'Votre enfant Mathieu N\'guessan a été noté absent le 2025-08-22 pour le cours de Français dispensé par Jaques Kone. Absence non justifiée.', 'private', 102, NULL, NULL, '2025-08-22 21:58:48', '2025-08-22 22:58:48', 6, '2024-2025'),
(92, 'Absence de Marc  Tuyo', 'Votre enfant Marc  Tuyo a été noté absent le 2025-08-22 pour le cours de Français dispensé par Jaques Kone. Absence justifiée.', 'private', 108, NULL, NULL, '2025-08-22 21:58:48', '2025-08-22 22:58:48', 6, '2024-2025'),
(93, 'Absence de Janne  Kouame', 'Votre enfant Janne  Kouame a été noté absent le 2025-08-22 pour le cours de Français dispensé par Jaques Kone. Absence justifiée.', 'private', 107, NULL, NULL, '2025-08-22 21:58:48', '2025-08-22 22:58:48', 6, '2024-2025'),
(94, 'Absence de Justine  Konan ', 'Votre enfant Justine  Konan  a été noté absent le 2025-08-22 pour le cours de Français dispensé par Jaques Kone. Absence non justifiée.', 'private', 113, NULL, NULL, '2025-08-22 21:58:50', '2025-08-22 22:58:50', 6, '2024-2025'),
(95, 'Absence de Marc  Tuyo', 'Votre enfant Marc  Tuyo a été noté absent le 2025-08-24 pour le cours de Philosophie dispensé par Olivier Kassi. Absence non justifiée.', 'private', 108, NULL, NULL, '2025-08-24 21:05:53', '2025-08-24 22:05:53', 8, '2024-2025'),
(96, 'Absence de Justine  Konan ', 'Votre enfant Justine  Konan  a été noté absent le 2025-08-24 pour le cours de Philosophie dispensé par Olivier Kassi. Absence justifiée.', 'private', 113, NULL, NULL, '2025-08-24 21:05:53', '2025-08-24 22:05:53', 8, '2024-2025'),
(97, 'Absence de Zephirin  Amon ', 'Votre enfant Zephirin  Amon  a été noté absent le 2025-08-24 pour le cours de Philosophie dispensé par Olivier Kassi. Absence non justifiée.', 'private', 106, NULL, NULL, '2025-08-24 21:05:53', '2025-08-24 22:05:53', 8, '2024-2025'),
(98, 'Absence de Mawa Koné', 'Votre enfant Mawa Koné a été noté absent le 2025-08-24 pour le cours de Philosophie dispensé par Olivier Kassi. Absence non justifiée.', 'private', 111, NULL, NULL, '2025-08-24 21:05:53', '2025-08-24 22:05:53', 8, '2024-2025'),
(99, 'Absence de Eve Kobenan ', 'Votre enfant Eve Kobenan  a été noté absent le 2025-08-24 pour le cours de Philosophie dispensé par Olivier Kassi. Absence justifiée.', 'private', 114, NULL, NULL, '2025-08-24 21:05:53', '2025-08-24 22:05:53', 8, '2024-2025'),
(100, 'Absence de Gade Huriel', 'Votre enfant Gade Huriel a été noté absent le 2025-08-24 pour le cours de SVT dispensé par David Ouattara. Absence justifiée.', 'private', 95, NULL, NULL, '2025-08-24 21:56:09', '2025-08-24 22:56:09', 5, '2024-2025'),
(101, 'Absence de Yve Gba', 'Votre enfant Yve Gba a été noté absent le 2025-08-24 pour le cours de SVT dispensé par David Ouattara. Absence justifiée.', 'private', 97, NULL, NULL, '2025-08-24 21:56:09', '2025-08-24 22:56:09', 5, '2024-2025'),
(102, 'Absence de Joseph  Banka', 'Votre enfant Joseph  Banka a été noté absent le 2025-08-24 pour le cours de SVT dispensé par David Ouattara. Absence non justifiée.', 'private', 98, NULL, NULL, '2025-08-24 21:56:09', '2025-08-24 22:56:09', 5, '2024-2025'),
(103, 'Absence de Bernardin  Koffi', 'Votre enfant Bernardin  Koffi a été noté absent le 2025-08-24 pour le cours de SVT dispensé par David Ouattara. Absence justifiée.', 'private', 100, NULL, NULL, '2025-08-24 21:56:09', '2025-08-24 22:56:09', 5, '2024-2025'),
(104, 'Absence de Mathe Ahoua', 'Votre enfant Mathe Ahoua a été noté absent le 2025-08-24 pour le cours de SVT dispensé par David Ouattara. Absence non justifiée.', 'private', 101, NULL, NULL, '2025-08-24 21:56:09', '2025-08-24 22:56:09', 5, '2024-2025'),
(105, 'sortie', 'zoo d\'abidjan ', 'class', NULL, 7, 1, '2025-08-25 11:44:52', '2025-08-30 11:44:00', NULL, '2024-2025'),
(106, 'SORTIE D\'ELEVE', 'LA CLASSE DE SECONDE C ORGANISE UNE SORTIE ', 'class', NULL, 13, 374, '2025-08-28 11:19:35', '2025-09-11 09:30:00', NULL, '2024-2025'),
(107, 'journée porte ouverte ', 'journée porte ouverte ', 'public', NULL, NULL, 1, '2025-09-01 10:37:09', '2025-01-01 10:11:00', NULL, '2025-2026'),
(108, 'Absence de Abou Toure', 'Votre enfant Abou Toure a été noté absent le 2025-09-23 pour le cours de Mathématique dispensé par ZADI ANGE. Absence non justifiée.', 'private', 128, NULL, NULL, '2025-09-23 17:25:38', '2025-09-23 18:25:38', 1, '2024-2025');

-- --------------------------------------------------------

--
-- Structure de la table `payments`
--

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

INSERT INTO `payments` (`id`, `student_id`, `amount`, `original_amount`, `discount_amount`, `payment_date`, `payment_type`, `status`, `description`, `date`, `transaction_id`, `payment_method`, `school_year`, `class_id`, `created_by`) VALUES
(701, 38, 20000.00, 200000.00, 0.00, '2025-08-27 00:24:38', NULL, 'completed', NULL, '2025-08-27 01:24:38', NULL, 'cash', '2024-2025', 7, 1),
(704, 118, 30000.00, NULL, 0.00, '2025-08-27 00:49:51', NULL, 'completed', NULL, '2025-08-27 01:49:51', NULL, 'cash', '2024-2025', NULL, 1),
(707, 119, 40000.00, 200000.00, 0.00, '2025-08-27 07:24:14', NULL, 'completed', NULL, '2025-08-27 08:24:14', NULL, 'cash', '2024-2025', 7, 1),
(708, 116, 100000.00, 200000.00, 0.00, '2025-08-27 07:26:53', NULL, 'completed', NULL, '2025-08-27 08:26:53', NULL, 'cash', '2024-2025', 7, 1),
(709, 119, 10000.00, 200000.00, 0.00, '2025-08-27 08:17:19', NULL, 'completed', NULL, '2025-08-27 09:17:19', NULL, 'cash', '2024-2025', 7, 1),
(710, 120, 50000.00, NULL, 0.00, '2025-08-28 10:23:48', NULL, 'completed', NULL, '2025-08-28 11:23:48', NULL, 'cash', '2024-2025', NULL, 1),
(711, 120, 50000.00, 100000.00, 0.00, '2025-08-28 10:28:34', NULL, 'completed', NULL, '2025-08-28 11:28:34', NULL, 'cash', '2024-2025', 7, 1),
(712, 121, 30000.00, NULL, 0.00, '2025-08-28 11:05:32', NULL, 'completed', NULL, '2025-08-28 12:05:32', NULL, 'cash', '2024-2025', NULL, 1),
(713, 121, 40000.00, 100000.00, 0.00, '2025-08-28 11:06:58', NULL, 'completed', NULL, '2025-08-28 12:06:58', NULL, 'cash', '2024-2025', 13, 1),
(714, 122, 100000.00, NULL, 0.00, '2025-08-30 14:04:29', NULL, 'completed', NULL, '2025-08-30 15:04:29', NULL, 'cash', '2024-2025', 1, 1),
(720, 12, 60000.00, 60000.00, 0.00, '2025-08-30 20:10:35', NULL, 'completed', NULL, '2025-08-30 21:10:35', NULL, 'cash', '2024-2025', 14, 1),
(721, 12, 200000.00, 200000.00, 0.00, '2025-08-30 20:10:35', NULL, 'completed', NULL, '2025-08-30 21:10:35', NULL, 'cash', '2023-2024', NULL, 1),
(727, 123, 50000.00, 200000.00, 0.00, '2025-08-30 21:20:54', NULL, 'completed', NULL, '2025-08-30 22:20:54', NULL, 'cash', '2024-2025', 7, 1),
(731, 127, 60000.00, NULL, 0.00, '2025-08-30 22:14:01', NULL, 'completed', NULL, '2025-08-30 23:14:01', NULL, 'cash', '2024-2025', NULL, 1),
(732, 127, 10000.00, 200000.00, 0.00, '2025-08-30 22:16:09', NULL, 'completed', NULL, '2025-08-30 23:16:09', NULL, 'cash', '2024-2025', 7, 1),
(733, 128, 60000.00, NULL, 0.00, '2025-08-30 22:50:07', NULL, 'completed', NULL, '2025-08-30 23:50:07', NULL, 'cash', '2024-2025', NULL, 1),
(734, 129, 60000.00, NULL, 0.00, '2025-08-31 14:36:09', NULL, 'completed', NULL, '2025-08-31 15:36:09', NULL, 'cash', '2024-2025', NULL, 1),
(735, 130, 60000.00, NULL, 0.00, '2025-08-31 15:16:46', NULL, 'completed', NULL, '2025-08-31 16:16:46', NULL, 'cash', '2024-2025', NULL, 1),
(736, 132, 70000.00, NULL, 0.00, '2025-08-31 20:12:34', NULL, 'completed', NULL, '2025-08-31 21:12:34', NULL, 'cash', '2024-2025', NULL, 1),
(741, 136, 60000.00, NULL, 0.00, '2025-08-31 23:20:31', NULL, 'completed', NULL, '2025-09-01 00:20:31', NULL, 'cash', '2025-2026', NULL, 1),
(742, 137, 60000.00, NULL, 0.00, '2025-09-01 00:18:58', NULL, 'completed', NULL, '2025-09-01 01:18:58', NULL, 'cash', '2025-2026', NULL, 1),
(743, 138, 60000.00, NULL, 0.00, '2025-09-01 01:27:46', NULL, 'completed', NULL, '2025-09-01 02:27:46', NULL, 'cash', '2025-2026', NULL, 1),
(781, 166, 60000.00, NULL, 0.00, '2025-09-01 03:41:07', NULL, 'completed', NULL, '2025-09-01 04:41:07', NULL, 'cash', '2025-2026', NULL, 1),
(786, 167, 70000.00, NULL, 0.00, '2025-09-02 12:22:28', NULL, 'completed', NULL, '2025-09-02 13:22:28', NULL, 'cash', '2025-2026', NULL, 1),
(787, 168, 50000.00, NULL, 0.00, '2025-09-02 14:53:22', NULL, 'completed', NULL, '2025-09-02 15:53:22', NULL, 'cash', '2025-2026', NULL, 1),
(791, 172, 60000.00, NULL, 0.00, '2025-09-02 15:50:54', NULL, 'completed', NULL, '2025-09-02 16:50:54', NULL, 'cash', '2025-2026', NULL, 1),
(793, 174, 60000.00, NULL, 0.00, '2025-09-02 16:10:31', NULL, 'completed', NULL, '2025-09-02 17:10:31', NULL, 'cash', '2025-2026', NULL, 1),
(799, 177, 110000.00, NULL, 0.00, '2025-09-02 16:50:12', NULL, 'completed', NULL, '2025-09-02 17:50:12', NULL, 'cash', '2025-2026', NULL, 1),
(800, 177, 50000.00, 250000.00, 0.00, '2025-09-02 16:51:11', NULL, 'completed', NULL, '2025-09-02 17:51:11', NULL, 'cash', '2025-2026', 14, 1),
(801, 177, 50000.00, 250000.00, 0.00, '2025-09-02 18:02:19', NULL, 'completed', NULL, '2025-09-02 19:02:19', NULL, 'cash', '2025-2026', 14, 1),
(802, 177, 10000.00, 10000.00, 0.00, '2025-09-02 18:04:21', NULL, 'completed', NULL, '2025-09-02 19:04:21', NULL, 'check', '2025-2026', 14, 1),
(803, 178, 110000.00, NULL, 0.00, '2025-09-02 22:06:36', NULL, 'completed', NULL, '2025-09-02 23:06:36', NULL, 'cash', '2025-2026', NULL, 1),
(804, 137, 10000.00, 150000.00, 0.00, '2025-09-02 22:41:22', NULL, 'completed', NULL, '2025-09-02 23:41:22', NULL, 'cash', '2025-2026', 16, 1),
(805, 179, 100000.00, NULL, 0.00, '2025-09-02 23:20:00', NULL, 'completed', NULL, '2025-09-03 00:20:00', NULL, 'cash', '2025-2026', NULL, 1),
(806, 38, 2425.00, 2500.00, 0.00, '2025-09-05 15:08:49', NULL, 'pending', NULL, '2025-09-05 16:08:49', 'ihroNAH4Bhzos4wWnK8b', 'Monnaie Fusion', '2025-2026', NULL, 173),
(807, 180, 50000.00, NULL, 0.00, '2025-09-06 22:54:15', NULL, 'completed', NULL, '2025-09-06 23:54:15', NULL, 'cash', '2025-2026', NULL, 1),
(808, 38, 194.00, 200.00, 0.00, '2025-09-08 15:21:33', NULL, 'pending', NULL, '2025-09-08 16:21:33', 'uqHEO7mXgLiQDrroVfj2', 'Monnaie Fusion', '2025-2026', NULL, 173),
(809, 177, 20000.00, 250000.00, 10000.00, '2025-09-10 11:10:42', NULL, 'completed', NULL, '2025-09-10 12:10:42', NULL, 'cash', '2025-2026', 14, 1),
(810, 38, 194.00, 200.00, 0.00, '2025-09-12 15:51:56', NULL, 'pending', NULL, '2025-09-12 16:51:56', 'JXfhkxJBgSgN9Gw1zLCz', 'Monnaie Fusion', '2025-2026', NULL, 173),
(811, 181, 50000.00, NULL, 0.00, '2025-09-17 10:14:57', NULL, 'completed', NULL, '2025-09-17 11:14:57', NULL, 'cash', '2025-2026', 6, 1),
(812, 182, 50000.00, NULL, 0.00, '2025-09-17 12:49:00', NULL, 'completed', NULL, '2025-09-17 13:49:00', NULL, 'cash', '2025-2026', 12, 1),
(813, 136, 40000.00, 150000.00, 0.00, '2025-09-17 12:50:24', NULL, 'completed', NULL, '2025-09-17 13:50:24', NULL, 'cash', '2025-2026', 16, 1),
(814, 38, 3395.00, 3500.00, 0.00, '2025-09-24 09:43:41', NULL, 'pending', NULL, '2025-09-24 10:43:41', '68d3bd4bbe3839b08fbd72d3', 'Monnaie Fusion', '2025-2026', NULL, 173),
(815, 38, 3395.00, 3500.00, 0.00, '2025-09-24 09:44:25', NULL, 'pending', NULL, '2025-09-24 10:44:25', '68d3bd78be3839b08fbd73de', 'Monnaie Fusion', '2025-2026', NULL, 173),
(816, 38, 3395.00, 3500.00, 0.00, '2025-09-24 09:44:41', NULL, 'pending', NULL, '2025-09-24 10:44:41', '68d3bd89be3839b08fbd752d', 'Monnaie Fusion', '2025-2026', NULL, 173),
(817, 38, 194.00, 200.00, 0.00, '2025-09-26 10:33:54', NULL, 'pending', NULL, '2025-09-26 11:33:54', '68d66c1294dcf340f9f9fa7b', 'Monnaie Fusion', '2025-2026', NULL, 173),
(819, 184, 20000.00, NULL, 0.00, '2025-09-26 18:04:47', NULL, 'completed', NULL, '2025-09-26 19:04:47', NULL, 'cash', '2025-2026', NULL, 1),
(820, 38, 1940.00, 2000.00, 0.00, '2025-09-29 09:07:01', NULL, 'pending', NULL, '2025-09-29 10:07:01', '68da4c35c90634722a89c8ee', 'Monnaie Fusion', '2025-2026', NULL, 173),
(821, 38, 1940.00, 2000.00, 0.00, '2025-09-29 12:29:27', NULL, 'pending', NULL, '2025-09-29 13:29:27', '68da7ba723356c1525ece9aa', 'Monnaie Fusion', '2025-2026', NULL, 173),
(822, 38, 194.00, 200.00, 0.00, '2025-09-29 15:33:31', NULL, 'pending', NULL, '2025-09-29 16:33:31', '68daa6ca23356c1525ee8625', 'Monnaie Fusion', '2025-2026', NULL, 173),
(823, 38, 194.00, 200.00, 0.00, '2025-09-29 15:34:03', NULL, 'pending', NULL, '2025-09-29 16:34:03', '68daa6ea23356c1525ee86b3', 'Monnaie Fusion', '2025-2026', NULL, 173);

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
            INSERT INTO student_installment_balances (
                student_id, level_installment_id, school_year, total_amount,
                amount_paid, balance, is_overdue, last_payment_date
            )
            SELECT
                NEW.student_id,
                li.id,
                NEW.school_year,
                li.amount,
                0,
                li.amount,
                0,
                NULL
            FROM level_installments li
            JOIN classes c ON li.level_id = c.level_id
            WHERE c.id = v_class_id AND li.payment_type = v_payment_type
            ORDER BY li.installment_number;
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
                        INSERT INTO installment_payments (
                            level_installment_id, student_id, amount_paid, payment_method,
                            status, description, created_by, school_year
                        )
                        VALUES (
                            v_installment_id,
                            NEW.student_id,
                            v_amount_to_apply,
                            'cash',
                            'completed',
                            CONCAT('Surplus inscription - ', v_amount_to_apply, ' F CFA'),
                            NEW.created_by,
                            NEW.school_year
                        );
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

INSERT INTO `payments_backup` (`id`, `student_id`, `amount`, `original_amount`, `discount_amount`, `payment_date`, `payment_type`, `status`, `description`, `date`, `transaction_id`, `payment_method`, `school_year`, `class_id`, `created_by`) VALUES
(378, 47, 1000.00, 100000.00, 0.00, '2025-08-03 15:40:22', NULL, 'completed', NULL, '2025-08-03 17:40:22', NULL, 'cash', '2024-2025', 7, 1),
(379, 34, 5000.00, 150000.00, 0.00, '2025-08-03 15:40:47', NULL, 'completed', NULL, '2025-08-03 17:40:47', NULL, 'cash', '2024-2025', 3, 1),
(387, 34, 5000.00, 150000.00, 15000.00, '2025-08-04 01:52:44', NULL, 'completed', NULL, '2025-08-04 03:52:44', NULL, 'cash', '2024-2025', 3, 1),
(398, 34, 500.00, 150000.00, 10000.00, '2025-08-04 03:06:50', NULL, 'completed', NULL, '2025-08-04 05:06:50', NULL, 'cash', '2024-2025', 3, 1),
(400, 34, 14500.00, 150000.00, 10000.00, '2025-08-04 03:38:19', NULL, 'completed', NULL, '2025-08-04 05:38:19', NULL, 'cash', '2024-2025', 3, 160),
(404, 51, 50000.00, NULL, 0.00, '2025-08-04 04:12:11', NULL, 'completed', NULL, '2025-08-04 06:12:11', NULL, 'cash', '2024-2025', 7, NULL),
(409, 53, 50000.00, NULL, 0.00, '2025-08-04 10:14:53', NULL, 'completed', NULL, '2025-08-04 12:14:53', NULL, 'cash', '2024-2025', 7, NULL),
(410, 39, 7000.00, 150000.00, 0.00, '2025-08-04 10:16:11', NULL, 'completed', NULL, '2025-08-04 12:16:11', NULL, 'cash', '2024-2025', 15, 1),
(411, 54, 50000.00, NULL, 0.00, '2025-08-04 10:28:33', NULL, 'completed', NULL, '2025-08-04 12:28:33', NULL, 'cash', '2024-2025', 7, NULL),
(412, 54, 50000.00, 200000.00, 0.00, '2025-08-04 10:33:35', NULL, 'completed', NULL, '2025-08-04 12:33:35', NULL, 'cash', '2024-2025', 7, 1),
(413, 54, 20000.00, 200000.00, 0.00, '2025-08-04 10:35:50', NULL, 'completed', NULL, '2025-08-04 12:35:50', NULL, 'cash', '2024-2025', 7, 160),
(415, 34, 1000.00, 150000.00, 10000.00, '2025-08-04 17:08:29', NULL, 'completed', NULL, '2025-08-04 19:08:29', NULL, 'cash', '2024-2025', 3, 1),
(418, 34, 1000.00, 150000.00, 10000.00, '2025-08-07 00:17:20', NULL, 'completed', NULL, '2025-08-07 02:17:20', NULL, 'cash', '2024-2025', 3, 1),
(419, 34, 100.00, 150000.00, 10000.00, '2025-08-07 00:48:20', NULL, 'completed', NULL, '2025-08-07 02:48:20', NULL, 'cash', '2024-2025', 3, 1),
(424, 61, 50000.00, NULL, 0.00, '2025-08-07 15:29:54', NULL, 'completed', NULL, '2025-08-07 17:29:54', NULL, 'cash', '2024-2025', 14, NULL),
(427, 38, 2000.00, 2000.00, 0.00, '2025-08-07 15:54:23', NULL, 'completed', NULL, '2025-08-07 17:54:23', NULL, 'transfer', '2024-2025', 7, 1),
(428, 38, 2000.00, 2000.00, 0.00, '2025-08-07 15:58:17', NULL, 'completed', NULL, '2025-08-07 17:58:17', NULL, 'check', '2024-2025', 7, 1),
(429, 38, 50000.00, 50000.00, 0.00, '2025-08-07 15:59:28', NULL, 'completed', NULL, '2025-08-07 17:59:28', NULL, 'transfer', '2024-2025', 7, 1),
(434, 12, 50000.00, 50000.00, 0.00, '2025-08-07 18:55:18', NULL, 'completed', NULL, '2025-08-07 20:55:18', NULL, 'transfer', '2024-2025', 14, 1),
(435, 12, 200000.00, 200000.00, 0.00, '2025-08-07 18:55:18', NULL, 'completed', NULL, '2025-08-07 20:55:18', NULL, 'transfer', '2023-2024', NULL, 1),
(436, 62, 50000.00, NULL, 0.00, '2025-08-08 08:18:44', NULL, 'completed', NULL, '2025-08-08 10:18:44', NULL, 'cash', '2024-2025', 10, NULL),
(437, 12, 100000.00, 100000.00, 0.00, '2025-08-08 10:05:53', NULL, 'completed', NULL, '2025-08-08 12:05:53', NULL, 'transfer', '2024-2025', 14, 1),
(438, 12, 10000.00, 10000.00, 0.00, '2025-08-08 10:07:22', NULL, 'completed', NULL, '2025-08-08 12:07:22', NULL, 'transfer', '2024-2025', 14, 1),
(439, 34, 12000.00, 12000.00, 0.00, '2025-08-08 10:13:06', NULL, 'completed', NULL, '2025-08-08 12:13:06', NULL, 'transfer', '2024-2025', 3, 1),
(440, 34, 900.00, 900.00, 0.00, '2025-08-08 10:18:03', NULL, 'completed', NULL, '2025-08-08 12:18:03', NULL, 'transfer', '2024-2025', 3, 1),
(444, 12, 10000.00, 250000.00, 0.00, '2025-08-12 08:15:43', NULL, 'completed', NULL, '2025-08-12 10:15:43', NULL, 'cash', '2024-2025', 14, 1),
(445, 12, 10000.00, 250000.00, 0.00, '2025-08-12 08:15:58', NULL, 'completed', NULL, '2025-08-12 10:15:58', NULL, 'cash', '2024-2025', 14, 1),
(446, 12, 10000.00, 250000.00, 0.00, '2025-08-12 08:16:10', NULL, 'completed', NULL, '2025-08-12 10:16:10', NULL, 'cash', '2024-2025', 14, 1),
(447, 34, 1000.00, 150000.00, 10000.00, '2025-08-12 08:22:12', NULL, 'completed', NULL, '2025-08-12 10:22:12', NULL, 'cash', '2024-2025', 3, 1),
(448, 38, 4000.00, 200000.00, 2000.00, '2025-08-12 08:52:23', NULL, 'completed', NULL, '2025-08-12 10:52:23', NULL, 'cash', '2024-2025', 7, 1),
(449, 38, 2000.00, 200000.00, 92000.00, '2025-08-12 11:15:14', NULL, 'completed', NULL, '2025-08-12 13:15:14', NULL, 'cash', '2024-2025', 7, 1),
(450, 38, 2000.00, 200000.00, 92000.00, '2025-08-12 11:24:35', NULL, 'completed', NULL, '2025-08-12 13:24:35', NULL, 'cash', '2024-2025', 7, 1),
(451, 42, 50000.00, 150000.00, 0.00, '2025-08-12 11:27:09', NULL, 'completed', NULL, '2025-08-12 13:27:09', NULL, 'cash', '2024-2025', 9, 1),
(452, 41, 50000.00, 100000.00, 10000.00, '2025-08-12 11:28:54', NULL, 'completed', NULL, '2025-08-12 13:28:54', NULL, 'cash', '2024-2025', 3, 1),
(453, 40, 20000.00, 500000.00, 0.00, '2025-08-12 11:29:21', NULL, 'completed', NULL, '2025-08-12 13:29:21', NULL, 'cash', '2024-2025', 1, 1),
(454, 38, 6000.00, 200000.00, 102000.00, '2025-08-12 20:27:44', NULL, 'completed', NULL, '2025-08-12 22:27:44', NULL, 'cash', '2024-2025', 7, 1),
(455, 38, 5000.00, 200000.00, 102000.00, '2025-08-12 20:30:41', NULL, 'completed', NULL, '2025-08-12 22:30:41', NULL, 'cash', '2024-2025', 7, 1),
(456, 38, 10000.00, 10000.00, 0.00, '2025-08-12 21:14:43', NULL, 'completed', NULL, '2025-08-12 23:14:43', NULL, 'check', '2024-2025', 7, 1),
(457, 38, 200.00, 200.00, 0.00, '2025-08-12 21:41:58', NULL, 'pending', NULL, '2025-08-12 23:41:58', 'j3SO084U4yOlyLZe3v9m', 'Monnaie Fusion', '2024-2025', NULL, 173),
(458, 38, 500.00, 200000.00, 102000.00, '2025-08-12 21:48:06', NULL, 'completed', NULL, '2025-08-12 23:48:06', NULL, 'cash', '2024-2025', 7, 1),
(460, 63, 30000.00, NULL, 0.00, '2025-08-13 12:13:10', NULL, 'completed', NULL, '2025-08-13 14:13:10', NULL, 'cash', '2024-2025', 7, NULL),
(461, 63, 20000.00, 20000.00, 0.00, '2025-08-13 12:17:05', NULL, 'completed', NULL, '2025-08-13 14:17:05', NULL, 'check', '2024-2025', 7, 1),
(462, 63, 30000.00, 30000.00, 0.00, '2025-08-13 12:20:29', NULL, 'completed', NULL, '2025-08-13 14:20:29', NULL, 'transfer', '2024-2025', 7, 1),
(467, 38, 194.00, 200.00, 0.00, '2025-08-13 15:09:11', NULL, 'completed', NULL, '2025-08-13 17:07:48', 'zKTRO2a3t0amjEsA5Mgd', 'Monnaie Fusion', '2024-2025', NULL, 173),
(472, 40, 50000.00, 500000.00, 80000.00, '2025-08-13 16:24:57', NULL, 'completed', NULL, '2025-08-13 18:24:57', NULL, 'cash', '2024-2025', 1, 1),
(476, 40, 1000.00, 500000.00, 80000.00, '2025-08-13 16:39:13', NULL, 'completed', NULL, '2025-08-13 18:39:13', NULL, 'cash', '2024-2025', 1, 1),
(493, 12, 100.00, 250000.00, 0.00, '2025-08-13 18:27:15', NULL, 'completed', NULL, '2025-08-13 20:27:15', NULL, 'cash', '2024-2025', 14, 1),
(497, 40, 9000.00, 500000.00, 80000.00, '2025-08-13 18:36:24', NULL, 'completed', NULL, '2025-08-13 20:36:24', NULL, 'cash', '2024-2025', 1, 1),
(500, 42, 20000.00, 150000.00, 0.00, '2025-08-13 18:42:50', NULL, 'completed', NULL, '2025-08-13 20:42:50', NULL, 'cash', '2024-2025', 9, 1),
(501, 42, 2000.00, 150000.00, 10000.00, '2025-08-13 18:44:00', NULL, 'completed', NULL, '2025-08-13 20:44:00', NULL, 'cash', '2024-2025', 9, 1),
(502, 42, 2000.00, 150000.00, 10000.00, '2025-08-13 18:45:17', NULL, 'completed', NULL, '2025-08-13 20:45:17', NULL, 'cash', '2024-2025', 9, 1),
(503, 40, 10000.00, 500000.00, 80000.00, '2025-08-13 18:46:48', NULL, 'completed', NULL, '2025-08-13 20:46:48', NULL, 'cash', '2024-2025', 1, 1),
(504, 34, 4000.00, 150000.00, 75000.00, '2025-08-13 18:47:09', NULL, 'completed', NULL, '2025-08-13 20:47:09', NULL, 'cash', '2024-2025', 3, 1),
(505, 42, 4000.00, 4000.00, 0.00, '2025-08-13 18:49:23', NULL, 'completed', NULL, '2025-08-13 20:49:23', NULL, 'transfer', '2024-2025', 9, 1),
(506, 42, 1000.00, 150000.00, 10000.00, '2025-08-13 18:49:39', NULL, 'completed', NULL, '2025-08-13 20:49:39', NULL, 'cash', '2024-2025', 9, 1),
(507, 42, 100.00, 150000.00, 10000.00, '2025-08-13 18:50:44', NULL, 'completed', NULL, '2025-08-13 20:50:44', NULL, 'cash', '2024-2025', 9, 1),
(508, 42, 900.00, 150000.00, 10000.00, '2025-08-13 18:59:30', NULL, 'completed', NULL, '2025-08-13 20:59:30', NULL, 'cash', '2024-2025', 9, 1),
(509, 34, 1000.00, 150000.00, 75000.00, '2025-08-13 19:43:39', NULL, 'completed', NULL, '2025-08-13 21:43:39', NULL, 'cash', '2024-2025', 3, 1),
(510, 34, 1000.00, 150000.00, 75000.00, '2025-08-13 19:50:11', NULL, 'completed', NULL, '2025-08-13 21:50:11', NULL, 'cash', '2024-2025', 3, 1),
(511, 42, 1000.00, 150000.00, 10000.00, '2025-08-13 19:50:39', NULL, 'completed', NULL, '2025-08-13 21:50:39', NULL, 'cash', '2024-2025', 9, 1),
(512, 34, 1000.00, 150000.00, 75000.00, '2025-08-13 19:58:33', NULL, 'completed', NULL, '2025-08-13 21:58:33', NULL, 'cash', '2024-2025', 3, 1),
(513, 12, 900.00, 250000.00, 0.00, '2025-08-13 20:01:22', NULL, 'completed', NULL, '2025-08-13 22:01:22', NULL, 'cash', '2024-2025', 14, 1),
(514, 34, 1000.00, 150000.00, 75000.00, '2025-08-13 22:24:59', NULL, 'completed', NULL, '2025-08-14 00:24:59', NULL, 'cash', '2024-2025', 3, 1),
(515, 34, 1000.00, 150000.00, 75000.00, '2025-08-13 22:27:57', NULL, 'completed', NULL, '2025-08-14 00:27:57', NULL, 'cash', '2024-2025', 3, 1),
(516, 12, 1000.00, 250000.00, 0.00, '2025-08-14 01:13:02', NULL, 'completed', NULL, '2025-08-14 03:13:02', NULL, 'cash', '2024-2025', 14, 1),
(517, 39, 3000.00, 150000.00, 0.00, '2025-08-14 01:13:34', NULL, 'completed', NULL, '2025-08-14 03:13:34', NULL, 'cash', '2024-2025', 15, 1),
(518, 41, 5000.00, 100000.00, 10000.00, '2025-08-14 01:15:37', NULL, 'completed', NULL, '2025-08-14 03:15:37', NULL, 'cash', '2024-2025', 3, 1),
(519, 45, 10000.00, 80000.00, 0.00, '2025-08-14 01:17:31', NULL, 'completed', NULL, '2025-08-14 03:17:31', NULL, 'cash', '2024-2025', 12, 1),
(520, 64, 20000.00, NULL, 0.00, '2025-08-14 01:26:16', NULL, 'completed', NULL, '2025-08-14 03:26:16', NULL, 'cash', '2024-2025', NULL, 1),
(521, 12, 8000.00, 250000.00, 0.00, '2025-08-14 05:23:51', NULL, 'completed', NULL, '2025-08-14 07:23:51', NULL, 'cash', '2024-2025', 14, 1),
(522, 12, 1000.00, 250000.00, 0.00, '2025-08-14 11:03:45', NULL, 'completed', NULL, '2025-08-14 13:03:45', NULL, 'cash', '2024-2025', 14, 1),
(523, 70, 50000.00, NULL, 0.00, '2025-08-14 17:47:33', NULL, 'completed', NULL, '2025-08-14 19:47:33', NULL, 'cash', '2024-2025', 14, NULL),
(524, 71, 50000.00, NULL, 0.00, '2025-08-14 17:48:06', NULL, 'completed', NULL, '2025-08-14 19:48:06', NULL, 'cash', '2024-2025', 14, NULL),
(525, 71, 5000.00, 150000.00, 0.00, '2025-08-14 17:48:22', NULL, 'completed', NULL, '2025-08-14 19:48:22', NULL, 'cash', '2024-2025', 14, 1),
(526, 71, 5000.00, 5000.00, 0.00, '2025-08-14 17:49:17', NULL, 'completed', NULL, '2025-08-14 19:49:17', NULL, 'transfer', '2024-2025', 14, 1),
(527, 73, 10000.00, NULL, 0.00, '2025-08-14 18:55:04', NULL, 'completed', NULL, '2025-08-14 20:55:04', NULL, 'cash', '2024-2025', 4, NULL),
(528, 12, 9000.00, 250000.00, 0.00, '2025-08-14 19:29:17', NULL, 'completed', NULL, '2025-08-14 21:29:17', NULL, 'cash', '2024-2025', 14, 1),
(529, 39, 5000.00, 5000.00, 0.00, '2025-08-14 19:30:17', NULL, 'completed', NULL, '2025-08-14 21:30:17', NULL, 'transfer', '2024-2025', 15, 1),
(530, 43, 20000.00, 20000.00, 0.00, '2025-08-14 19:33:26', NULL, 'completed', NULL, '2025-08-14 21:33:26', NULL, 'check', '2024-2025', 4, 1),
(0, 38, 194.00, 200.00, 0.00, '2025-08-15 04:10:24', NULL, 'pending', NULL, '2025-08-15 05:10:24', '2EU1Wxf2ZaIqkTNwNUSH', 'Monnaie Fusion', '2024-2025', NULL, 173),
(0, 38, 194.00, 200.00, 0.00, '2025-08-15 04:10:35', NULL, 'pending', NULL, '2025-08-15 05:10:35', 'xz1w9WwsgoVKAyEWQasS', 'Monnaie Fusion', '2024-2025', NULL, 173),
(0, 38, 194.00, 200.00, 0.00, '2025-08-15 04:10:59', NULL, 'pending', NULL, '2025-08-15 05:10:59', 'QYYyCDFETIyVzpM7e8Dw', 'Monnaie Fusion', '2024-2025', NULL, 173),
(0, 40, 30000.00, 500000.00, 80000.00, '2025-08-15 04:23:27', NULL, 'completed', NULL, '2025-08-15 05:23:27', NULL, 'cash', '2024-2025', 1, 1),
(0, 40, 30000.00, 500000.00, 80000.00, '2025-08-15 04:24:38', NULL, 'completed', NULL, '2025-08-15 05:24:38', NULL, 'cash', '2024-2025', 1, 1),
(0, 40, 1000.00, 500000.00, 80000.00, '2025-08-15 04:25:45', NULL, 'completed', NULL, '2025-08-15 05:25:45', NULL, 'cash', '2024-2025', 1, 1);

-- --------------------------------------------------------

--
-- Structure de la table `payment_discounts`
--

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

INSERT INTO `payment_discounts` (`id`, `payment_id`, `student_discount_id`, `discount_amount`, `applied_at`) VALUES
(482, 809, 78, 10000.00, '2025-09-10 11:10:42');

-- --------------------------------------------------------

--
-- Structure de la table `published_bulletins`
--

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

INSERT INTO `report_card_publications` (`id`, `class_id`, `trimester`, `school_year`, `published`, `published_at`, `published_by`) VALUES
(4, 3, '1er trimestre', '2024-2025', 1, '2025-07-15 01:21:35', 1),
(5, 3, '2e trimestre', '2024-2025', 1, '2025-07-15 01:21:51', 1),
(6, 3, '3e trimestre', '2024-2025', 1, '2025-07-15 01:22:04', 1),
(9, 7, '1er trimestre', '2024-2025', 1, '2025-08-04 03:47:26', 1),
(0, 7, '2e trimestre', '2023-2024', 1, '2025-08-19 16:03:18', 1),
(0, 15, '1er trimestre', '2024-2025', 1, '2025-08-29 13:20:44', 1);

-- --------------------------------------------------------

--
-- Structure de la table `rooms`
--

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

INSERT INTO `rooms` (`id`, `name`, `capacity`, `room_type`, `description`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 'Salle 01', 30, 'classroom', 'Salle de classe standard', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(2, 'Salle 02', 30, 'classroom', 'Salle de classe standard', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(3, 'Salle 03', 30, 'classroom', 'Salle de classe standard', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(4, 'Salle 04', 30, 'classroom', 'Salle de classe standard', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(5, 'Salle 05', 30, 'classroom', 'Salle de classe standard', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(6, 'Salle 06', 30, 'classroom', 'Salle de classe standard', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(7, 'Labo Informatique', 20, 'laboratory', 'Laboratoire d\'informatique', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(8, 'Labo Sciences', 25, 'laboratory', 'Laboratoire de sciences', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(9, 'Bibliothèque', 50, 'library', 'Salle de bibliothèque', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(10, 'Salle de Sport', 40, 'gym', 'Salle de sport et gymnase', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15'),
(11, 'Amphithéâtre', 100, 'auditorium', 'Grand amphithéâtre', 1, '2025-09-07 19:04:15', '2025-09-07 19:04:15');

-- --------------------------------------------------------

--
-- Structure de la table `schedules`
--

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

INSERT INTO `schedules` (`id`, `class_id`, `subject_id`, `teacher_id`, `day_of_week`, `start_time`, `end_time`, `school_year`, `room_id`) VALUES
(28, 3, 1, 2, 'Wednesday', '11:00:00', '12:00:00', '2023-2024', 1),
(31, 5, 3, 12, 'Monday', '08:00:00', '10:00:00', '2023-2024', 1),
(37, 7, 1, 1, 'Tuesday', '09:00:00', '10:00:00', '2023-2024', 1),
(38, 7, 3, 1, 'Monday', '10:00:00', '11:00:00', '2023-2024', 1),
(40, 7, 1, 1, 'Monday', '09:00:00', '10:00:00', '2023-2024', 1),
(41, 7, 2, 1, 'Wednesday', '09:00:00', '10:00:00', '2023-2024', 1),
(42, 7, 2, 1, 'Thursday', '13:00:00', '14:00:00', '2023-2024', 1),
(43, 11, 3, 3, 'Monday', '08:00:00', '09:00:00', '2024-2025', 1),
(44, 7, 1, 1, 'Wednesday', '08:00:00', '09:00:00', '2024-2025', 1),
(47, 1, 5, 4, 'Monday', '08:00:00', '09:00:00', '2024-2025', 1),
(48, 1, 3, 4, 'Tuesday', '10:00:00', '11:00:00', '2024-2025', 1),
(49, 1, 5, 4, 'Thursday', '11:00:00', '12:00:00', '2024-2025', 1),
(50, 1, 8, 4, 'Monday', '12:00:00', '13:00:00', '2024-2025', 1),
(51, 7, 10, 9, 'Monday', '08:00:00', '09:00:00', '2024-2025', 1),
(52, 7, 10, 9, 'Thursday', '09:00:00', '10:00:00', '2024-2025', 1),
(53, 7, 6, 7, 'Monday', '13:00:00', '14:00:00', '2024-2025', 1),
(54, 7, 6, 7, 'Monday', '14:00:00', '15:00:00', '2024-2025', 1),
(55, 7, 1, 1, 'Monday', '15:00:00', '16:00:00', '2024-2025', 1),
(56, 7, 1, 1, 'Monday', '16:00:00', '17:00:00', '2024-2025', 1),
(57, 7, 4, 2, 'Friday', '08:00:00', '09:00:00', '2024-2025', 1),
(58, 7, 4, 2, 'Friday', '09:00:00', '10:00:00', '2024-2025', 1),
(59, 7, 8, 6, 'Wednesday', '14:00:00', '15:00:00', '2024-2025', 1),
(60, 7, 5, 8, 'Wednesday', '15:00:00', '16:00:00', '2024-2025', 1),
(61, 7, 5, 8, 'Wednesday', '16:00:00', '17:00:00', '2024-2025', 1),
(62, 7, 7, 5, 'Monday', '09:00:00', '10:00:00', '2024-2025', 1),
(63, 7, 7, 5, 'Friday', '10:00:00', '11:00:00', '2024-2025', 1),
(64, 7, 7, 5, 'Friday', '10:00:00', '11:00:00', '2024-2025', 1),
(65, 14, 1, 1, 'Monday', '10:00:00', '11:00:00', '2024-2025', 1),
(66, 14, 1, 1, 'Monday', '10:00:00', '11:00:00', '2024-2025', 1),
(67, 7, 2, 10, 'Wednesday', '11:00:00', '12:00:00', '2024-2025', 1),
(68, 7, 2, 10, 'Wednesday', '11:00:00', '12:00:00', '2024-2025', 1),
(69, 7, 13, 11, 'Thursday', '12:00:00', '13:00:00', '2024-2025', 1),
(70, 7, 13, 11, 'Thursday', '12:00:00', '13:00:00', '2024-2025', 1),
(71, 7, 13, 11, 'Thursday', '17:00:00', '18:00:00', '2024-2025', 1),
(72, 7, 13, 11, 'Thursday', '17:00:00', '18:00:00', '2024-2025', 1),
(73, 7, 12, 13, 'Tuesday', '12:00:00', '13:00:00', '2024-2025', 1),
(74, 7, 12, 13, 'Tuesday', '12:00:00', '13:00:00', '2024-2025', 1),
(75, 7, 12, 13, 'Tuesday', '17:00:00', '18:00:00', '2024-2025', 1),
(76, 7, 12, 13, 'Tuesday', '17:00:00', '18:00:00', '2024-2025', 1),
(77, 7, 11, 12, 'Tuesday', '15:00:00', '16:00:00', '2024-2025', 1),
(78, 7, 11, 12, 'Tuesday', '15:00:00', '16:00:00', '2024-2025', 1),
(79, 7, 11, 12, 'Friday', '16:00:00', '17:00:00', '2024-2025', 1),
(80, 7, 11, 12, 'Friday', '16:00:00', '17:00:00', '2024-2025', 1),
(81, 4, 11, 12, 'Tuesday', '09:00:00', '10:00:00', '2024-2025', 1),
(82, 5, 1, 1, 'Monday', '08:00:00', '09:00:00', '2024-2025', 1),
(83, 5, 3, 4, 'Wednesday', '11:00:00', '12:00:00', '2024-2025', 1),
(84, 5, 3, 4, 'Wednesday', '11:00:00', '12:00:00', '2024-2025', 1),
(85, 7, 10, 20, 'Tuesday', '08:00:00', '09:00:00', '2024-2025', 1),
(86, 7, 1, 20, 'Thursday', '11:00:00', '12:00:00', '2024-2025', 1),
(87, 7, 1, 20, 'Thursday', '11:00:00', '12:00:00', '2024-2025', 1),
(88, 15, 1, 1, 'Friday', '08:00:00', '09:00:00', '2024-2025', 1),
(89, 15, 1, 1, 'Friday', '09:00:00', '10:00:00', '2024-2025', 1),
(90, 15, 1, 1, 'Friday', '10:00:00', '11:00:00', '2024-2025', 1),
(91, 15, 1, 1, 'Friday', '10:00:00', '11:00:00', '2024-2025', 1),
(92, 15, 13, 17, 'Friday', '17:00:00', '18:00:00', '2024-2025', 1),
(93, 15, 13, 17, 'Friday', '16:00:00', '17:00:00', '2024-2025', 1),
(94, 15, 1, 20, 'Friday', '11:00:00', '12:00:00', '2024-2025', 1),
(97, 15, 6, 7, 'Monday', '08:00:00', '09:00:00', '2024-2025', 1),
(98, 15, 6, 7, 'Monday', '09:00:00', '10:00:00', '2024-2025', 1),
(99, 15, 6, 7, 'Monday', '10:00:00', '11:00:00', '2024-2025', 1),
(101, 15, 8, 6, 'Monday', '13:00:00', '14:00:00', '2024-2025', 1),
(102, 15, 8, 6, 'Monday', '13:00:00', '14:00:00', '2024-2025', 1),
(103, 15, 8, 6, 'Monday', '14:00:00', '15:00:00', '2024-2025', 1),
(104, 15, 2, 18, 'Monday', '16:00:00', '17:00:00', '2024-2025', 1),
(108, 15, 5, 8, 'Tuesday', '08:00:00', '09:00:00', '2024-2025', 1),
(109, 15, 5, 8, 'Tuesday', '09:00:00', '10:00:00', '2024-2025', 1),
(110, 15, 4, 2, 'Tuesday', '10:00:00', '11:00:00', '2024-2025', 1),
(111, 15, 4, 2, 'Tuesday', '11:00:00', '12:00:00', '2024-2025', 1),
(112, 15, 4, 2, 'Tuesday', '12:00:00', '13:00:00', '2024-2025', 1),
(113, 15, 4, 2, 'Tuesday', '12:00:00', '13:00:00', '2024-2025', 1),
(114, 15, 10, 19, 'Wednesday', '14:00:00', '15:00:00', '2024-2025', 1),
(116, 15, 11, 12, 'Wednesday', '17:00:00', '18:00:00', '2024-2025', 1),
(117, 15, 11, 12, 'Wednesday', '16:00:00', '17:00:00', '2024-2025', 1),
(118, 15, 11, 12, 'Wednesday', '16:00:00', '17:00:00', '2024-2025', 1),
(119, 15, 10, 19, 'Wednesday', '13:00:00', '14:00:00', '2024-2025', 1),
(120, 15, 9, 15, 'Wednesday', '12:00:00', '13:00:00', '2024-2025', 1),
(121, 15, 9, 15, 'Wednesday', '12:00:00', '13:00:00', '2024-2025', 1),
(122, 15, 9, 15, 'Wednesday', '11:00:00', '12:00:00', '2024-2025', 1),
(123, 15, 9, 15, 'Wednesday', '11:00:00', '12:00:00', '2024-2025', 1),
(127, 15, 2, 18, 'Monday', '17:00:00', '18:00:00', '2024-2025', 1),
(128, 15, 7, 16, 'Thursday', '12:00:00', '13:00:00', '2024-2025', 1),
(129, 15, 7, 16, 'Thursday', '12:00:00', '13:00:00', '2024-2025', 1),
(130, 15, 7, 16, 'Thursday', '13:00:00', '14:00:00', '2024-2025', 1),
(131, 15, 7, 16, 'Thursday', '13:00:00', '14:00:00', '2024-2025', 1),
(132, 15, 12, 13, 'Thursday', '16:00:00', '17:00:00', '2024-2025', 1),
(133, 15, 12, 13, 'Thursday', '16:00:00', '17:00:00', '2024-2025', 1),
(134, 15, 12, 13, 'Thursday', '17:00:00', '18:00:00', '2024-2025', 1),
(135, 15, 12, 13, 'Thursday', '17:00:00', '18:00:00', '2024-2025', 1),
(138, 3, 6, 7, 'Wednesday', '10:00:00', '11:00:00', '2024-2025', 1),
(139, 3, 6, 7, 'Wednesday', '10:00:00', '11:00:00', '2024-2025', 1),
(140, 6, 8, 6, 'Monday', '08:00:00', '09:00:00', '2024-2025', 1),
(144, 15, 3, 21, 'Thursday', '08:00:00', '09:00:00', '2024-2025', 1),
(145, 15, 3, 21, 'Thursday', '08:00:00', '09:00:00', '2024-2025', 1),
(146, 15, 3, 21, 'Thursday', '09:00:00', '10:00:00', '2024-2025', 1),
(147, 15, 3, 21, 'Thursday', '09:00:00', '10:00:00', '2024-2025', 1),
(150, 13, 6, 22, 'Monday', '09:00:00', '10:00:00', '2024-2025', 1),
(151, 13, 2, 10, 'Tuesday', '10:00:00', '11:00:00', '2024-2025', 1),
(152, 13, 2, 10, 'Tuesday', '10:00:00', '11:00:00', '2024-2025', 1),
(153, 13, 6, 22, 'Monday', '10:00:00', '11:00:00', '2024-2025', 1),
(154, 13, 6, 22, 'Monday', '10:00:00', '11:00:00', '2024-2025', 1),
(155, 3, 10, 9, 'Monday', '08:00:00', '09:00:00', '2025-2026', 1),
(156, 10, 6, 7, 'Monday', '08:00:00', '09:00:00', '2025-2026', 1),
(157, 10, 6, 7, 'Monday', '08:00:00', '09:00:00', '2025-2026', 1),
(158, 10, 6, 7, 'Tuesday', '10:00:00', '11:00:00', '2025-2026', 1),
(159, 10, 6, 7, 'Tuesday', '10:00:00', '11:00:00', '2025-2026', 1),
(160, 10, 1, 7, 'Wednesday', '08:00:00', '09:00:00', '2025-2026', 1),
(161, 10, 1, 7, 'Wednesday', '08:00:00', '09:00:00', '2025-2026', 1),
(162, 10, 7, 5, 'Monday', '11:00:00', '12:00:00', '2025-2026', 2),
(163, 10, 7, 5, 'Monday', '11:00:00', '12:00:00', '2025-2026', 2),
(166, 10, 7, 5, 'Monday', '12:00:00', '13:00:00', '2025-2026', 3),
(167, 10, 7, 5, 'Monday', '12:00:00', '13:00:00', '2025-2026', 3),
(168, 10, 8, 6, 'Tuesday', '13:00:00', '14:00:00', '2025-2026', 4),
(169, 3, 6, 22, 'Tuesday', '09:00:00', '10:00:00', '2025-2026', 5);

-- --------------------------------------------------------

--
-- Structure de la table `school_years`
--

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

INSERT INTO `school_years` (`id`, `name`, `start_date`, `end_date`, `is_active`, `is_current`, `created_at`, `updated_at`) VALUES
(1, '2024-2025', '2024-09-01', '2025-06-30', 1, 1, '2025-01-24 01:57:00', '2025-08-03 00:26:13'),
(2, '2023-2024', '2023-09-01', '2024-06-30', 0, 0, '2025-01-24 01:57:00', '2025-01-24 01:57:00');

-- --------------------------------------------------------

--
-- Structure de la table `settings`
--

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

INSERT INTO `settings` (`id`, `inscriptions_open`, `school_year`, `created_at`, `updated_at`) VALUES
(1, 1, '2025-2026', '2025-08-02 22:27:54', '2025-10-23 16:53:41');

-- --------------------------------------------------------

--
-- Structure de la table `students`
--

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

INSERT INTO `students` (`id`, `user_id`, `first_name`, `last_name`, `date_of_birth`, `gender`, `nationality`, `birth_place`, `address`, `phone`, `registration_number`, `city`, `previous_school`, `previous_class`, `special_needs`, `additional_info`, `registration_mode`, `student_code`, `parent_code`, `parent_first_name`, `parent_last_name`, `parent_phone`, `parent_email`, `parent_contact`, `photo_path`) VALUES
(12, 107, 'Kuyo', 'Jean', '2004-07-26', 'M', 'ivoirienne', 'Lakota', 'cocody', '0758999073', '14170437H', 'Abidjan', 'College du Bonheur', '3 ème', 'undefined', 'undefined', 'onsite', 'E882754', 'P412195', 'HOURE JOSUE', 'GNANTI', '0758999073', 'eliseedjelo@gmail.com', '0507524574', 'uploads/photos/1754279655846-198225924-WhatsApp_Image_2025-02-10_Ã_14.06.09_d5b3ebc5.jpg'),
(34, 164, 'Eli', 'Koudou', '2009-08-13', 'M', 'Ivoirienne', 'Abidjan', 'Angre', '0701214111', '15170437H', 'Abidjan', 'college le jour', '3ème', 'undefined', 'undefined', 'onsite', 'E873051', 'P206308', 'Diao', 'Koudou', '052111414', 'koudou@gmail.com', '02555445', NULL),
(38, 172, 'Yves', 'Zagba', '2003-02-25', 'M', 'Ivoirienne', 'Daloa', 'Angre petro', '075422541', '17244125C', 'Abidjan', 'Lycée Municipal angre', '3ème', 'undefined', 'undefined', 'onsite', 'E541071', 'P914514', 'alfred', 'Zabga', '0545128541', 'zagba@gmail.com', '054718812', 'uploads/photos/1755456648401-536281980-IMG-20250510-WA0006.jpg'),
(39, 174, 'Drissa', 'Doumbia', '2001-08-21', 'M', 'Ivoirienne', 'Koumassi', 'nouveau chu', '0545215846', '18155502W', 'Abidjan', 'Lycée Kuibiet', 'Seconde C', '', '', 'onsite', 'E952777', 'P262992', 'saco', 'Doumbia', '0587451511', 'doumbia@gmail.com', '0542148481', NULL),
(41, 178, 'Juliette', 'Gole', '2025-08-24', 'F', 'Ivoirienne', 'Lakota', 'anono', '054581684', '18412578K', 'Abidjan', 'College joulo', 'Cm2', 'undefined', 'undefined', 'onsite', 'E622591', 'P572331', 'Boua', 'Gole', '0754144478', 'gole@gmail.com', '057485212', NULL),
(42, 180, 'judi', 'Irié', '2006-08-26', 'F', 'Malienne', 'Bamako', 'Mpouto', '0142451561', '15552448D', 'Abidjan', 'college houra', '6ème', '', '', 'onsite', 'E451841', 'P806506', 'Josué', 'Irié', '0745125474', 'irie@gmail.com', '0541787256', NULL),
(43, 182, 'doua', 'Bebou', '2009-04-11', 'M', 'Burkinabé', 'koudougou', 'Faya', '0571515184', '16504233L', 'Abidjan', 'cdzgrs', '6ème', '', '', 'onsite', 'E258615', 'P764221', 'Jacob', 'Bebou', '054548485', 'bebou@gmail.com', '015451524', NULL),
(44, 184, 'Ange', 'Essy', '2011-04-13', 'F', 'Senegalaise', 'dakar', 'Abatta', '0545150', '14504421H', 'Abidjan', 'college taba', '6ème', '', '', 'onsite', 'E694082', 'P694489', 'Abraham', 'Essy', '0754152125', 'essy@gmail.com', '0542184842', NULL),
(45, 186, 'Grâce', 'Koffi', '2004-07-25', 'F', 'Ivoirienne', 'Yamoussoukro', 'Akouedo', '051785151', '16541200S', 'Abidjan', 'college kouta', '5ème', '', '', 'onsite', 'E649345', 'P118139', 'Job', 'Koffi', '0754422518', 'koffi@gmail.com', '0541224154', NULL),
(46, 188, 'Abou', 'Nidal', '2007-09-14', 'M', 'Librienne', 'Morovia', 'cocody', '0154148774', '18444564Z', 'Abidjan', 'def', '4ème', '', '', 'onsite', 'E998373', 'P871029', 'issa', 'Nidal', '0548445411', 'nidal@gmail.com', '0105484849', NULL),
(47, 190, 'Victoire', 'Kouyo', '2003-08-20', 'F', 'undefined', 'undefined', 'Paris village', '0541455254', '20541254G', 'Abidjan', 'tdfshwn', 'dqsf', 'undefined', 'undefined', 'onsite', 'E184241', 'P924528', 'Bernard', 'Kouyo', '05489851165', 'kouyo@gmail.com', '515051551', 'uploads/photos/1754280095906-429722854-89260486_o.jpg'),
(48, 192, 'Josée', 'Kouame', '2000-06-11', 'F', 'Fançaise', 'Nice', 'cocody saint viateur', '0541584858', '13140541S', 'Abidjan', 'sqq', 'dvvs', '', '', 'onsite', 'E194564', 'P989783', 'Isaac', 'Kouame', '075418541', 'kouame@gmail.com', '151515151', NULL),
(49, 194, 'Eunice ', 'Sanhin', '2005-08-12', 'F', 'Ivoirienne', 'Sinfra', 'Cocody', '0547552121', '18454142J', 'Abidjan', 'sdfgh', 'Première A', '', '', 'onsite', 'E673329', 'P350539', 'Roger', 'Sahin', '0684551125', 'sahin@gmail.com', '0548455411', NULL),
(50, 196, 'Ibrahim', 'Sidibé', '2005-08-11', 'M', 'undefined', 'undefined', 'cocody', '05451548515', '174184515F', 'Abidjan', 'erfgh', '3ème', '', '', 'onsite', 'E152501', 'P452278', 'Lai', 'Soro', '051848451', 'soro@gmail.com', '059099', 'uploads/photos/1757180182147-921982020-WhatsApp_Image_2025-09-04_Ã_21.09.53_92fb3028.jpg'),
(51, 202, 'YACOUBA', 'MOHAMED', '2020-08-28', 'M', 'undefined', 'undefined', 'cocody', '05050505', '04171777d', 'Abidjan', 'lycée moderne la paix', 'troisième', 'undefined', 'undefined', '', 'E616422', 'P776005', 'SIONae', 'ange', '0505055', 'predestine@gmail.com', '05050525', 'uploads/photos/1754280686712-284898136-IMG-20250510-WA0007.jpg'),
(53, 206, 'CELESTIN', 'Nober', '2025-08-29', 'M', 'Ivoirienne', 'angre', 'abobo', '0202020202', '07124623c', 'angre', 'lycée moderne la paix', 'troisième', 'undefined', 'undefined', '', 'E310182', 'P812989', 'nati', 'hugue', '02020202', 'njnj@gmail.com', '252525', 'uploads/photos/1754302368116-485848513-IMG-20250510-WA0008.jpg'),
(54, 207, 'Jacque', 'Soumahoro', '2008-08-21', 'M', 'Ivoirienne', 'Abidjan', 'cocody', '0544887521', '14544147D', 'Abidjan', 'Lycée d\'Abobo', '3ème', 'undefined', 'undefined', '', 'E873734', 'P217255', 'Yves', 'Soumahoro', '0744421525', 'soumahoro@gmail.com', '0122145174', 'uploads/photos/1754303257927-732483779-IMG-20250510-WA0008.jpg'),
(55, 210, 'zegfsghsfdw', 'uhuh', '2025-08-28', 'M', 'zegghss', 'ihiuho', 'hi', '6211', 'sedgz', 'jikojlih', 'egsfhsb', 'qfc', '', '', 'onsite', 'E377430', 'P186255', 'erghsr', 'knlb', '251515', 'dfs@gmail.com', '154151', NULL),
(56, 212, 'Laurent', 'Kabore', '2002-08-19', 'M', 'Burkinabé', 'douala', 'cocodey', '07442545658', '140041425S', 'Abidjan', 'college', '3ème', '', '', 'onsite', 'E968550', 'P639463', 'honore', 'Kabore', '01442541558', 'kabore@gmail.com', '0754224144', NULL),
(59, 218, 'Ivanne', 'Zou bi', '2006-08-20', 'M', 'Ivoirienne', 'Zuenoula', 'Cocody', '0545154511', '15050505T', 'Abidjan', 'Lycée hkb', '3ème', '', '', 'onsite', 'E441552', 'P308614', 'alexi', 'Zou ', '0545521215', 'zou@gmail.com', '0544155487', NULL),
(60, 220, 'hhh', 'jj', '2025-08-28', 'M', 'hh', 'hhh', 'hh', 'h', '47477a', 'h', 'gg', 'ggg', '', '', 'onsite', 'E762111', 'P545386', 'h', 'h', 'h', 'h@gmail.com', 'h', NULL),
(61, 222, 'rena', 'ange', '2005-08-05', 'M', 'undefined', 'undefined', 'cocody', '05721152454', 'Enock', 'Abidjan', 'fyfrhdfh', '3ème', 'undefined', 'undefined', '', 'E321632', 'P465886', 'reno', 'ange', '02154', 'sionpredestilkjne@gmail.com', '0121', 'uploads/photos/1754580520374-771941983-IMG-20250510-WA0006.jpg'),
(62, 224, 'Coulibali', 'Mory', '2025-08-21', 'M', 'Ivoirienne', 'Angré', 'cocody', '07124585', '070508459a', 'Angré', 'vincent', '3ème', 'undefined', 'undefined', '', 'E774796', 'P931549', 'couliobaly', 'jean', '0202020202', 'cou@gmail.com', '020202020', 'uploads/photos/1754640991821-630848184-IMG-20250510-WA0010.jpg'),
(63, 230, 'EMMA', 'THE', '2000-02-12', 'M', 'Ivoirienne', 'Daloa', 'MARCORY', '0709184491', '123456789', 'Abidjan', 'LYMA', 'TLA', 'undefined', 'undefined', '', 'E880819', 'P765924', 'THE', 'JEAM', '0709144492', 'EMMANUELTAI124@GMAIL.COM', '0709184493', 'uploads/photos/1755089279337-795167763-IMG-20250510-WA0006.jpg'),
(64, 235, 'isaac', 'newtown', '2000-08-11', 'M', 'Ivoirienne', 'lakota', 'cocody', '0758999073', '14156165161j', 'Abidjan', 'college', '3ème', '', '', 'onsite', 'E357969', 'P305797', 'HOURE JOSUE', 'newtown', '0758999073', 'gnantihourejolkjsue@gmail.com', '044121', NULL),
(70, 247, 'David', 'lucien', '2025-08-13', 'M', 'Ivoirienne', 'abidjan', 'cocody angre', '05055', '0505052D', 'abidjan', 'vincent', 'troisieme', 'undefined', 'undefined', '', 'E987226', 'P442861', 'heheh', 'ddkkd', '050525', 'jdhdhdhy@gmail.com', '0220222', 'uploads/photos/1755193395348-735087462-IMG-20250510-WA0006.jpg'),
(71, 250, 'hdhd', 'fdfddg', '2025-08-27', 'M', 'Ivoirienne', 'hdghdg', 'hhggf', '020222', '141414D', 'hdghdg', 'vincent', '3ème', 'undefined', 'undefined', '', 'E233963', 'P729199', 'gsgdg', 'djdhdh', '020525', 'fgsgfsgsg@gmail.com', '2222', 'uploads/photos/1755193474520-548108824-IMG-20250510-WA0010.jpg'),
(72, 252, 'Alain', 'Goude', '2002-08-14', 'M', 'Ivoirienne', 'Abidjan', 'cocody', '0515212', '14245122012M', 'Abidjan', 'college', '6ème', '', '', '', 'E427531', 'P126746', 'George', 'Goude', '02151210', 'goude@gmail.com', '021215121', 'uploads/photos/1755195336386-753465013-IMG-20250510-WA0006.jpg'),
(73, 254, 'Abou', 'Houra', '2002-08-13', 'M', 'Ivoirienne', 'Sinfra', 'cocody', '0545785121', '1478541221', 'Abidjan', 'collège le jour', '3ème', '', '', '', 'E388371', 'P426557', 'sao', 'Houra', '054848785415', 'hourar@gmail.com', NULL, NULL),
(74, 262, 'Agodio', 'Mama', '2002-02-05', 'F', 'Ivoirienne ', 'Abobo', 'Abidjan', '0888777', 'Heueh11', 'Abidjan', 'Hdueh', 'Dheheh', '', '', '', 'E580484', 'P323490', 'Dheueh', 'Hsheh', '83737', 'djjehe@gmail.com', NULL, NULL),
(76, 267, 'Doin', 'Ruth ', '2000-04-09', 'F', 'Ivoirienne ', 'Abidjan ', 'Yop azto', '08777866', '989787G', 'Abidjan', 'Hshe', 'Shhehz', '', '', '', 'E353540', 'P990200', 'Vsheh', 'Geheh', '0898', 'gdhd@gmail.com', NULL, NULL),
(79, 288, 'Eli', 'Kouadio', '2000-08-17', 'M', 'Ivoirienne', 'Dakar', 'cocody', '02541516', '14513213', 'Abidjan', 'college ', '3ème', '', '', '', 'E542116', 'P726964', 'Sesar', 'Kouadio', '065465125485', 'sionpredestinepap@gmail.com', NULL, NULL),
(95, 314, 'Gade', 'Huriel', '2025-08-05', 'F', 'Ivoirienne ', 'Doco', 'Hr', '555', '868', 'Bhh', 'Vhhh', 'Bghh', '', '', '', 'E316932', 'P343035', 'Bhh', 'Hhh', '9987', 'azgferz@gmail.com', NULL, NULL),
(96, 316, 'Saza', 'Gode', '2025-08-18', 'M', 'Ivoirienne ', 'Divo', 'Jeje', '09767', '07927', 'Abidjan ', 'Hdheh', 'Sveh', '', '', '', 'E945410', 'P254963', 'Feras ', 'Hehe', '0767', 'gegege@gmail.com', NULL, NULL),
(97, 318, 'Yve', 'Gba', '2000-01-01', 'M', 'Ivoirienne ', 'Treichville ', 'Avenue 13', '0152772024 ', '010101D', 'Abidjan ', 'Loko', '2nd C', '', '', '', 'E285507', 'P340357', 'Guy', 'Gba', '0193759298', 'gbaguy29@gmail.com', NULL, NULL),
(98, 320, 'Joseph ', 'Banka', '2000-01-01', 'M', 'Ivoirienne ', 'Marcory ', 'Rue f113', '011010188', '000007D4', 'Abidjan ', 'Loko', '2nd C', '', '', '', 'E852571', 'P152150', 'Jean ', 'Banka', '0720082025', 'bankajunior@gmail.com', NULL, NULL),
(99, 322, 'Grâce ', 'Attiki ', '2001-01-01', 'F', 'Ivoirienne ', 'Cocody', 'Rue djibi', '052209512 ', '090910B', 'Abidjan ', 'Loko', '2nd C', '', '', '', 'E745354', 'P931367', 'Jean', 'Attiki ', '0374928499', 'attikijean@gmail.com', NULL, NULL),
(100, 324, 'Bernardin ', 'Koffi', '2002-01-01', 'F', 'Ivoirienne ', 'Koumassi ', 'Remblais 03', '2701835894', '123007f', 'Abidjan ', 'LYMA', '2nd C', '', '', '', 'E993945', 'P286319', 'Eliphas', 'Koffi', '2947592904 ', 'koffieliphas@gmail.com', NULL, NULL),
(101, 326, 'Mathe', 'Ahoua', '2002-01-01', 'F', 'Ivoirienne ', 'Cocody ', 'Djibi', '1947599829', '123008F', 'Abidjan ', 'LMT', '2nd C', '', '', '', 'E162262', 'P611539', 'Janine ', 'Ahoua', '19479290148', 'ahouajanine@gmail.com', NULL, NULL),
(102, 328, 'Mathieu', 'N\'guessan', '2003-04-09', 'M', 'Ivoirienne ', 'Marcory ', 'Champroux ', '4810474920', '123009G', 'Abidjan ', 'LMK', '2nd C ', '', '', '', 'E697239', 'P260126', 'Serge ', 'N\'GUESSAN ', '19384839904', 'nguessanserge@mail.com', NULL, NULL),
(103, 330, 'Levi', 'Yagy', '2002-04-02', 'M', 'Ivoirienne ', 'Divo', 'Lahou', '0948832721', '1230010G', 'Divo', 'LMD ', '2nd C', '', '', '', 'E226586', 'P619820', 'Arthu', 'Yagy', '07 48 24 80 58 ', 'yagyarthu@gmail.com', NULL, NULL),
(104, 332, 'Rebecca ', 'N\'guoran', '2002-04-13', 'F', 'Ivoirienne ', 'Plateau ', 'Rue des commerces ', '0183749388', '123011F', 'Abidjan ', 'Loko', '2nd C ', '', '', '', 'E648559', 'P592263', 'George ', 'Nguoran', '01 52 772024 ', 'nguorangoerge@gmail.com', NULL, NULL),
(105, 334, 'Anderson', 'Tia ', '2004-02-10', 'M', 'Ivoirienne ', 'Cocody ', 'Rue palmier ', '016180 7293 ', '1230012G', 'Abidjan ', 'Lycée technique ', '2nd C', '', '', '', 'E821763', 'P418763', 'Émilie ', 'Tia', '0161 807293 ', 'tiaemilie@gmail.com', NULL, NULL),
(106, 336, 'Zephirin ', 'Amon ', '2003-04-26', 'M', 'Ivoirienne ', 'Marcory ', 'Rue f210', '016180 7293 ', '1230013G', 'Abidjan ', 'Alfred Nobel ', '2nd C', '', '', '', 'E861061', 'P366227', 'Frédéric ', 'Amon ', '07 07 42 74 28 ', 'amonfrederic@gmail.com', NULL, NULL),
(107, 338, 'Janne ', 'Kouame', '2003-06-04', 'F', 'Ivoirienne ', 'Bingerville ', 'Rue bien-être ', '01 52 77 2024 ', '1230014G', 'Abidjan ', 'Frobel', '2nd C', '', '', '', 'E405205', 'P319405', 'Parfait ', 'Kouame', '0152 20 9512 ', 'kouameparfait@gmail.com', NULL, NULL),
(108, 340, 'Marc ', 'Tuyo', '2001-10-17', 'M', 'Ivoirienne ', 'Bingerville ', 'Rue bien-être ', '07 49 93 21 15 ', '1230857G', 'Abidjan ', 'Cours lamatine ', '2nd C', '', '', '', 'E767609', 'P288446', 'Marline', 'Tuyo', '07 48 24 80 58 ', 'tuyomarline@gmail.com', NULL, NULL),
(109, 342, 'Jacques ', 'Kappé', '2001-09-20', 'M', 'Ivoirienne ', 'Cocody ', 'Rue djibi', '07 07 42 74 28 ', '1236488G', 'Abidjan ', 'Lycée technique ', '2nd C', '', '', '', 'E922632', 'P551791', 'Gbo', 'Kappé', '01 52 77 2024 ', 'kappegbo@gmail.com', NULL, NULL),
(110, 344, 'Lamine ', 'Coulibaly ', '2000-11-30', 'M', 'Ivoirienne ', 'Korohgo', 'Poro', '07 07 42 74 28 ', '12305899G', 'Korohgo', 'Loko', '2nd C', '', '', '', 'E748862', 'P304166', 'Kadi', 'Coulibaly ', '0152 20 9512 ', 'coulibalykadi@gmail.com', NULL, NULL),
(111, 346, 'Mawa', 'Koné', '2002-10-25', 'F', 'Ivoirienne ', 'Korohgo', 'Poro', '0161 80 7293 ', '1230948F', 'Korohgo ', 'Alfred Nobel ', '2nd C ', '', '', '', 'E669619', 'P643000', 'Ibrahim ', 'Koné', '07 09 75 82 95 ', 'koneibrahim@gmail.com', NULL, NULL),
(112, 348, 'Christine ', 'Koré', '2002-05-18', 'F', 'Ivoirienne ', 'Divo', 'Lahou', '01 61 80 72 93 ', '1230848F', 'Divo', 'Loko', '2nd C', '', '', '', 'E654930', 'P454213', 'Koré', 'Germin ', '0143067576 ', 'koreenrihette@gmail.com', NULL, NULL),
(113, 350, 'Justine ', 'Konan ', '2002-06-12', 'F', 'Ivoirienne ', 'Bouaké ', 'Rue ouattara ', '05 05 80 75 56 ', '12309478F', 'Bouaké ', 'Loko', '2nd C', '', '', '', 'E329198', 'P352264', 'Enrihette ', 'Konan', '05 46 85 87 37 ', 'konangermin@gmail.com', NULL, NULL),
(114, 352, 'Eve', 'Kobenan ', '2004-02-23', 'F', 'Ivoirienne ', 'Treichville ', 'Avenue 21', '07 57 79 37 21 ', '12300511F', 'Abidjan ', 'Autoroute ', '2nd C', '', '', '', 'E816164', 'P863774', 'Kouao', 'Kobenan', '017394 9203 ', 'kobenankouao@gmail.com', NULL, NULL),
(115, 361, 'JEAN', 'KODJO', '2002-01-01', 'M', 'IVOIRIENNE', 'MARCORY', 'RUE 12', '09184491', '123007G', 'ABIDJAN', 'LOKO', '3IEME', '', '', '', 'E436513', 'P182415', 'SERGE', 'KODJO', '0709184491', 'KODJOSERGE@GMAIL.COM', NULL, NULL),
(116, 364, 'Ali', 'Ammi', '2000-08-26', 'M', 'Ivoiriènne', 'Dabou', 'cocody', '0758999073', '1542022S', 'Abidjan', 'ugjbfs', '3ème', '', '', 'onsite', 'E967582', 'P747110', 'Ange', 'jean', '0758999073', 'eliseedjelodse@gmail.com', '05156163', NULL),
(117, 366, 'Hamed', 'Kouame', '2002-08-25', 'M', 'Ivoirienne', 'Lakota', 'cocody', '05498512451', '15454633D', 'Abidjan', 'Collège le jour', '3ème', '', '', '', 'E465695', 'P251623', 'Blass', 'Kouame', '0704851020', 'richardattink@gmail.com', NULL, 'uploads/photos/1756118934364-17905355-IMG-20250510-WA0007.jpg'),
(118, 369, 'Aza', 'Kouo', '0002-08-26', 'M', 'Ivoirienne', 'Gagnoa', 'cocody', '0545581848', '148521212', 'Abidjan', 'college le jour', '3ème', '', '', 'onsite', 'E377965', 'P219809', 'adou', 'Kouo', '0715152122', 'kouo@gmail.com', '02151851', NULL),
(119, 371, 'Jacque', 'Houre', '2025-08-26', 'M', 'ivoirienne', 'lakota', 'cocody', '058120', '150852154D', 'Abidjan', 'coidkfn', '3ème', '', '', 'onsite', 'E141118', 'P462430', 'aba', 'Houre', '0752121', 'pjjbjtz@gmail.com', '057485285', NULL),
(120, 373, 'KOFFI', 'DELMAS', '2009-02-11', 'M', 'IVOIRIENNE', 'ABOBO', 'COMMERCE ', '0151793944', '18209334V', 'ABIDJAN', 'LYCEE MODERNE ALEPE', '3ème', '', '', 'onsite', 'E397549', 'P733778', 'Achi', 'YAPO', '0101030757', 'livolev606@evoxury.com', '0101030750', 'uploads/photos/1756570781763-595830311-IMG-20250510-WA0009.jpg'),
(121, 375, 'RITCHY', 'SMOG', '2011-03-12', 'M', 'IVOIRIENNE', 'ADZOPE', 'COCODY', '01782288', '19336733E', 'ABIDJAN', 'LYCEE CLASSIQUE ABIDJAN', '3ème', '', '', 'onsite', 'E408626', 'P432479', 'ATTIN RICHARD', 'KOCOA', '0151371923', 'pitchologorichar0132@gmail.com', '09882299', NULL),
(122, 377, 'JUNIOR', 'ACHOUMOU', '2003-09-12', 'M', 'IVOIRIENNE', 'ALEPE', 'ACADEMIE', '0511984467', '15093212V', 'ABIDJAN', 'LYCEE MODERNE DE MONTEZO', '1èrer', '', '', '', 'E699805', 'P812611', 'JACK', 'ACHOUMOU', '0748898901', 'achoumoujunior34@gmail.com', NULL, NULL),
(123, 388, 'Brou', 'Dieke', '2025-08-21', 'M', 'Ivoirienne', 'Abidjan ', 'Abobo ', '073837', '08272827', 'Cocody', 'Vincent', '3 eme', '', '', '', 'E662818', 'P525411', 'Dieke', 'Ange ', '08282772', 'amad@gmail.com', NULL, NULL),
(124, 390, 'Hamed', 'Diallo', '2004-08-29', 'M', 'Ivoirienne', 'Daloa', 'Cocody', '08541512', '14170437l', 'Abidjan', 'yhjcbj', '3ème', '', '', 'onsite', 'E179819', 'P257721', 'Tao', 'Diallo', '05125151', 'dallo@gmail.com', '05152120', NULL),
(127, 396, 'Ivanne', 'Almeida', '2002-08-30', 'M', 'Ivoirienne', 'Daloa', 'cocdy', '0515465313', '14515151S', 'Abidjan', 'zhgz', '6ème', '', '', 'onsite', 'E436926', 'P155720', 'Dao', 'Almeida', '0710512112', 'leao@gmail.Com', '0552112', NULL),
(128, 398, 'Abou', 'Toure', '2002-08-30', 'M', 'Ivoirienne', 'Daloa', 'cocody', '075541212', '15055210H', 'Abidjan', 'jbjzf', '3ème', '', '', 'onsite', 'E991218', 'P413387', 'adou', 'Toure', '05411512', 'uehgb@gmail.com', '07515412', NULL),
(129, 400, 'Blass', 'Amenan', '2000-08-10', 'M', 'Ivoirienne', 'Sinfra', 'cocody', '0512154515', '15068415Q', 'Abidjan', 'collège le jour', '3ème', '', '', 'onsite', 'E111215', 'P698383', 'Ama', 'Amenan', '0745121244', 'amenan@gmail.com', '0185040804', NULL),
(130, 402, 'Ibra', 'Koudou', '2003-08-12', 'M', 'Ivoirienne', 'Lakota', 'Cocody', '045555217', '18041547G', 'Abidjan', 'collège le jour', '3ème', '', '', 'onsite', 'E257827', 'P882600', 'ima', 'Koudou', '0185120116', 'fouta@gmail.com', '01851202102', NULL),
(132, 404, 'David', 'Kouto', '2005-08-13', 'M', 'Ivoirienne', 'Lakota', 'Cocody', '0154040018', '15048408D', 'Abidjan', 'Collège le jour', '3ème', '', '', 'onsite', 'E495059', 'P183969', 'Soul', 'Kouto', '050484080', 'koutia@gmail.com', '0154840401', NULL),
(136, 412, 'Noufou', 'Kabore', '2000-09-01', 'M', 'Ivoirienne', 'Daloa', 'Cocody', '0578521', '15084545D', 'Abidjan', 'collège le jour', '3ème', '', '', 'onsite', 'E519068', 'P206157', 'Amad', 'Kabore', '07521221012', 'iugfvsc@gmail.com', '07854550', NULL),
(137, 414, 'Nyme', 'Ble', '2004-09-24', 'M', 'Ivoirienne', 'Soubre', 'Cocody', '076145454', '18412154Z', 'Abidjan', 'collège le jour', '3ème', '', '', 'onsite', 'E498035', 'P348601', 'dao', 'Ble', '0154788112', 'ble@gmail.com', '0154874121', NULL),
(138, 416, 'Jean', 'Kouya', '2002-09-16', 'M', 'Ivoirienne', 'Daloa', 'cocody', '14051202', '14170435S', 'Abidjan', 'collège le jour', '6ème', '', '', 'onsite', 'E953226', 'P660788', 'Yves', 'Kouya', '0545112111', 'yves01@gmail.com', '0840151', NULL),
(166, 472, 'ala', 'ala', '2005-09-01', 'M', 'agbb²', 'gqhfsz', 'sghtbzrga', '485151', '14854', 'qsdqvssbhzh', 'aqegq', 'zrg', '', '', 'onsite', 'E166004', 'P912474', 'agab', 'argedbe', '08045', 'zsg@gmail.com', '0185501', NULL),
(167, 478, 'mama', 'Balde', '2025-09-01', 'M', 'Ivoirienne', 'Lakota', 'cocody', '05121202', '18746212', 'Abidjan', 'collège le jour', '6ème', '', '', 'onsite', 'E316635', 'P903694', 'AQUA', 'Balde', '07916241541', 'balde@gmail.com', '015440105', NULL),
(168, 480, 'zigui', 'ange', '2025-09-16', 'M', 'ivoirienne', 'divo', 'cocody', '05525', '25555h', 'abidjan', 'ivoire', 'cinquieme', '', '', 'onsite', 'E227184', 'P589644', 'zigui', 'agathe', '25555', 'hdhdh@gmail.com', '05555', NULL),
(172, 488, 'Gabriel', 'Kouto', '2004-09-01', 'M', 'Ivoirienne', 'Daloa', 'cocdy', '0705145454', '15898410S', 'Abidjan', 'collège', '6ème', '', '', 'onsite', 'E646442', 'P423986', 'zao', 'Kouto', '15874040', 'kotia@gmail.com', '0470907410', NULL),
(174, 492, 'kadi', 'jean', '2025-09-07', 'F', 'ivoirienne', 'divo', 'abidjan', '05052525', '2525k', 'cocody', 'vial', '6 eme', '', '', 'onsite', 'E760297', 'P524250', 'gege', 'dgdg', '0505252', 'degg@gmail.com', '05055', NULL),
(177, 498, 'gagagou', 'guhe', '2025-09-17', 'M', 'ivoirienne', 'divo', 'hera', '2525888FDFDF', '8888j', 'daer', 'hrh', 'hddhdh', '', '', 'onsite', 'E134941', 'P989226', 'fgfgg', 'dhdhdh', '2585858', 'dgfdgffd@gmail.com', '0525', NULL),
(178, 500, 'sfqvq', 'zfc', '2025-09-16', 'M', 'IVOIRIENNE', 'ZFDGV', 'RSEDGBSB', 'ZQQGWV', '014641541', 'ERG', 'gvzv', 'ezsrg', '', '', 'onsite', 'E864795', 'P474394', 'aqzg', 'fdvsv', '0545', 'zfsij@gmail.com', '0812', NULL),
(179, 502, 'ddnnJ', 'kdjdja', '2025-09-22', 'M', 'dd', 'dd', 'ddd', 'dddjjf', '999999g', 'ss', 'ddbdbdb', 'sshsh', '', '', 'onsite', 'E641417', 'P529686', 'bdbdbdb', 'sbsbsb', '9999999', 'dbbdbdb@gmail.com', '44848488', NULL),
(180, 504, 'afs', 'bvdbgb', '2004-09-16', 'M', 'Ivoirienne', 'lakota', 'cocody', '05045421244', '145150001S', 'Abidjan', 'bujbd', 'fdgxgn', '', '', 'onsite', 'E395408', 'P248194', 'zsgb', 'zrgv', 'eghsijk', 'amma@gmail.com', '0726311', NULL),
(181, 506, 'ange', 'kouame', '2005-09-03', 'M', 'Ivoirienne', 'cocody', 'Marcory', '+2250507215484', '14232323D', 'Abidjan', 'collège le jour', '5ème', '', '', 'finalized', 'E266981', 'P349067', 'Norbert', 'Kouame', '+22507541285487', 'kouanorbert@gmail.com', NULL, NULL),
(182, 508, 'jean', 'koukou', '2025-09-03', 'M', 'ivoirienne', 'abidjan', 'cocody', '+22504587888', '5255255m', 'Abidjan', 'lycee moderne', 'cinquième', '', '', 'finalized', 'E413192', 'P913352', 'SION', 'ange', '+22547896312', 'tchutchari@gmail.com', NULL, 'uploads/photos/1758113189516-642439580-20.jpg'),
(184, 512, 'abou', 'Date', '2011-09-03', 'M', 'Ivoirienne', 'Lakota', 'cocody', '080104', '21851820S', 'Abidjan', 'zqeofj', 'szfins', '', '', 'onsite', 'E448468', 'P898659', 'amed', 'Date', '80505', 'fswhis@gmail.com', '01804', NULL),
(185, NULL, 'Jonas', 'Kouame', '2010-09-10', 'M', 'Ivoirienne', 'Bouake', 'Cocody', '+2250784121246', '147894541S', 'Abidjan', 'Collège le jour', '6ème', '', '', 'online', NULL, NULL, 'Ali', 'Kouame', '+2250504784565', '', NULL, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `student_assignments`
--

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

INSERT INTO `student_assignments` (`id`, `student_id`, `school_year`, `is_assigned`, `assigned_date`, `assigned_by`, `notes`) VALUES
(1, 12, '2023-2024', 0, '2025-07-15 22:00:00', 1, NULL),
(2, 34, '2024-2025', 0, '2025-08-06 22:00:00', 1, NULL),
(4, 38, '2024-2025', 0, '2025-08-03 22:00:00', 1, NULL),
(5, 39, '2024-2025', 1, '2025-08-02 22:00:00', 1, NULL),
(7, 41, '2024-2025', 1, '2025-08-06 22:00:00', 1, NULL),
(8, 42, '2024-2025', 0, '2025-08-02 22:00:00', 1, NULL),
(9, 43, '2024-2025', 0, '2025-08-02 22:00:00', 1, NULL),
(10, 44, '2024-2025', 0, '2025-08-02 22:00:00', 1, NULL),
(11, 45, '2024-2025', 1, '2025-08-02 22:00:00', 1, NULL),
(12, 46, '2024-2025', 0, '2025-08-02 22:00:00', 1, NULL),
(13, 47, '2024-2025', 1, '2025-08-03 22:00:00', 1, NULL),
(14, 48, '2024-2025', 0, '2025-08-02 22:00:00', 1, NULL),
(15, 49, '2024-2025', 0, '2025-08-02 22:00:00', 1, NULL),
(16, 50, '2024-2025', 0, '2025-08-03 22:00:00', 1, NULL),
(17, 51, '2024-2025', 1, '2025-08-03 22:00:00', 1, NULL),
(19, 53, '2024-2025', 1, '2025-08-03 22:00:00', 1, NULL),
(20, 54, '2024-2025', 0, '2025-08-03 22:00:00', 1, NULL),
(21, 55, '2024-2025', 0, '2025-08-03 22:00:00', 1, NULL),
(22, 56, '2024-2025', 0, '2025-08-03 22:00:00', 1, NULL),
(25, 59, '2024-2025', 0, '2025-08-03 22:00:00', 1, NULL),
(26, 60, '2024-2025', 0, '2025-08-03 22:00:00', 1, NULL),
(27, 61, '2024-2025', 0, '2025-08-06 22:00:00', 1, NULL),
(28, 12, '2024-2025', 0, '2025-08-30 20:10:35', 1, 'Réinscription pour nouvelle année scolaire'),
(29, 62, '2024-2025', 1, '2025-08-07 22:00:00', 1, NULL),
(30, 63, '2024-2025', 1, '2025-08-12 22:00:00', 1, NULL),
(32, 64, '2024-2025', 1, '2025-08-14 01:26:16', 1, 'Inscription initiale - Sur place'),
(33, 70, '2024-2025', 1, '2025-08-14 17:47:33', 1, 'Finalisation d\'inscription en ligne'),
(34, 71, '2024-2025', 1, '2025-08-14 17:48:06', 1, 'Finalisation d\'inscription en ligne'),
(37, 72, '2024-2025', 0, '2025-08-14 18:15:36', NULL, 'Inscription initiale - En ligne'),
(38, 73, '2024-2025', 1, '2025-08-14 18:55:04', 1, 'Finalisation d\'inscription en ligne'),
(39, 95, '2024-2025', 1, '2025-08-19 14:10:14', 1, 'Finalisation d\'inscription en ligne'),
(41, 96, '2024-2025', 1, '2025-08-20 10:12:58', 1, 'Finalisation d\'inscription en ligne'),
(43, 97, '2024-2025', 0, '2025-08-20 10:29:43', 1, 'Finalisation d\'inscription en ligne'),
(45, 98, '2024-2025', 0, '2025-08-20 10:41:44', 1, 'Finalisation d\'inscription en ligne'),
(47, 99, '2024-2025', 1, '2025-08-20 11:05:57', 1, 'Finalisation d\'inscription en ligne'),
(49, 100, '2024-2025', 1, '2025-08-21 11:54:06', 1, 'Finalisation d\'inscription en ligne'),
(50, 101, '2024-2025', 1, '2025-08-21 12:10:50', 1, 'Finalisation d\'inscription en ligne'),
(51, 102, '2024-2025', 1, '2025-08-21 12:14:30', 1, 'Finalisation d\'inscription en ligne'),
(52, 103, '2024-2025', 1, '2025-08-21 12:17:05', 1, 'Finalisation d\'inscription en ligne'),
(53, 104, '2024-2025', 1, '2025-08-21 12:20:16', 1, 'Finalisation d\'inscription en ligne'),
(54, 105, '2024-2025', 1, '2025-08-21 12:22:21', 1, 'Finalisation d\'inscription en ligne'),
(55, 106, '2024-2025', 1, '2025-08-21 12:25:42', 1, 'Finalisation d\'inscription en ligne'),
(56, 107, '2024-2025', 1, '2025-08-21 12:28:34', 1, 'Finalisation d\'inscription en ligne'),
(57, 108, '2024-2025', 1, '2025-08-21 12:33:02', 1, 'Finalisation d\'inscription en ligne'),
(58, 109, '2024-2025', 0, '2025-08-21 12:37:52', 1, 'Finalisation d\'inscription en ligne'),
(59, 110, '2024-2025', 0, '2025-08-21 12:40:37', 1, 'Finalisation d\'inscription en ligne'),
(60, 111, '2024-2025', 0, '2025-08-21 13:14:27', 1, 'Finalisation d\'inscription en ligne'),
(61, 112, '2024-2025', 0, '2025-08-21 13:18:08', 1, 'Finalisation d\'inscription en ligne'),
(62, 113, '2024-2025', 0, '2025-08-21 13:22:50', 1, 'Finalisation d\'inscription en ligne'),
(63, 114, '2024-2025', 0, '2025-08-21 13:27:47', 1, 'Finalisation d\'inscription en ligne'),
(79, 115, '2024-2025', 1, '2025-08-22 12:37:38', 1, 'Finalisation d\'inscription en ligne'),
(81, 116, '2024-2025', 0, '2025-08-25 02:26:00', 1, 'Inscription initiale - Sur place'),
(82, 117, '2024-2025', 1, '2025-08-25 10:54:48', 1, 'Finalisation d\'inscription en ligne'),
(84, 118, '2024-2025', 0, '2025-08-27 00:49:51', 1, 'Inscription initiale - Sur place'),
(85, 119, '2024-2025', 0, '2025-08-27 01:50:44', 1, 'Inscription initiale - Sur place'),
(86, 120, '2024-2025', 1, '2025-08-28 10:23:48', 1, 'Inscription initiale - Sur place'),
(87, 121, '2024-2025', 1, '2025-08-28 11:05:32', 1, 'Inscription initiale - Sur place'),
(88, 122, '2024-2025', 1, '2025-08-30 14:04:29', 1, 'Finalisation d\'inscription en ligne'),
(93, 123, '2024-2025', 0, '2025-08-30 20:36:58', 1, 'Finalisation d\'inscription en ligne'),
(99, 124, '2024-2025', 0, '2025-08-30 21:34:20', 1, 'Inscription initiale - Sur place'),
(102, 127, '2024-2025', 0, '2025-08-30 22:14:01', 1, 'Inscription initiale - Sur place'),
(103, 128, '2024-2025', 0, '2025-08-30 22:50:07', 1, 'Inscription initiale - Sur place'),
(104, 129, '2024-2025', 0, '2025-08-31 14:36:09', 1, 'Inscription initiale - Sur place'),
(105, 130, '2024-2025', 0, '2025-08-31 15:16:46', 1, 'Inscription initiale - Sur place'),
(107, 132, '2024-2025', 0, '2025-08-31 20:12:34', 1, 'Inscription initiale - Sur place'),
(111, 136, '2025-2026', 0, '2025-08-31 23:20:31', 1, 'Inscription initiale - Sur place'),
(112, 137, '2025-2026', 0, '2025-09-01 01:02:17', 1, 'Inscription initiale - Sur place'),
(115, 138, '2025-2026', 0, '2025-09-01 01:27:46', 1, 'Inscription initiale - Sur place'),
(137, 166, '2025-2026', 0, '2025-09-01 03:41:07', 1, 'Inscription initiale - Sur place'),
(140, 167, '2025-2026', 0, '2025-09-02 12:22:28', 1, 'Inscription initiale - Sur place'),
(141, 168, '2025-2026', 0, '2025-09-02 14:53:22', 1, 'Inscription initiale - Sur place'),
(145, 172, '2025-2026', 0, '2025-09-02 15:50:54', 1, 'Inscription initiale - Sur place'),
(147, 174, '2025-2026', 0, '2025-09-02 16:10:31', 1, 'Inscription initiale - Sur place'),
(150, 177, '2025-2026', 0, '2025-09-02 16:50:12', 1, 'Inscription initiale - Sur place'),
(151, 178, '2025-2026', 0, '2025-09-02 22:06:36', 1, 'Inscription initiale - Sur place'),
(152, 179, '2025-2026', 0, '2025-09-02 23:20:00', 1, 'Inscription initiale - Sur place'),
(153, 180, '2025-2026', 0, '2025-09-06 22:54:15', 1, 'Inscription initiale - Sur place'),
(154, 181, '2025-2026', 1, '2025-09-17 10:14:57', 1, 'Finalisation d\'inscription en ligne'),
(156, 182, '2025-2026', 0, '2025-09-17 12:49:00', 1, 'Finalisation d\'inscription en ligne'),
(159, 184, '2025-2026', 0, '2025-09-26 18:04:47', 1, 'Inscription initiale - Sur place'),
(160, 185, '2025-2026', 0, '2025-09-29 09:38:20', NULL, 'Inscription initiale - En ligne');

-- --------------------------------------------------------

--
-- Structure de la table `student_discounts`
--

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

INSERT INTO `student_discounts` (`id`, `student_id`, `discount_type_id`, `amount`, `percentage`, `reason`, `start_date`, `end_date`, `is_active`, `approved_by`, `approved_at`, `created_at`, `updated_at`, `school_year`) VALUES
(76, 121, 7, 10000.00, 33.33, 'Bonne conduite', '2025-08-28', '2026-08-28', 0, 1, '2025-08-28 11:23:27', '2025-08-28 11:23:09', '2025-08-28 11:24:03', '2024-2025'),
(78, 177, 1, 10000.00, 50.00, 'bourse', '2025-09-02', '2025-09-17', 1, 1, '2025-09-02 18:11:52', '2025-09-02 18:11:27', '2025-09-02 18:11:52', '2025-2026'),
(79, 136, 1, 20000.00, 22.22, 'bourse', '2025-09-05', '2025-09-14', 1, NULL, NULL, '2025-09-05 15:15:23', '2025-09-05 15:15:23', '2025-2026');

-- --------------------------------------------------------

--
-- Structure de la table `student_installment_balances`
--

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

INSERT INTO `student_installment_balances` (`id`, `student_id`, `installment_id`, `level_installment_id`, `total_amount`, `amount_paid`, `balance`, `is_overdue`, `last_payment_date`, `school_year`, `created_at`, `updated_at`) VALUES
(7540, 12, NULL, 50, 50000.00, 50000.00, 0.00, 0, '2025-08-30 20:10:35', '2023-2024', '2025-08-31 15:01:11', '2025-08-31 15:01:11'),
(7541, 12, NULL, 51, 40000.00, 40000.00, 0.00, 0, '2025-08-30 20:10:35', '2023-2024', '2025-08-31 15:01:11', '2025-08-31 15:01:11'),
(7542, 12, NULL, 52, 30000.00, 30000.00, 0.00, 0, '2025-08-30 20:10:35', '2023-2024', '2025-08-31 15:01:11', '2025-08-31 15:01:11'),
(7543, 12, NULL, 53, 30000.00, 30000.00, 0.00, 0, '2025-08-30 20:10:35', '2023-2024', '2025-08-31 15:01:11', '2025-08-31 15:01:11'),
(9547, 12, NULL, 60, 50000.00, 10000.00, 40000.00, 0, '2025-09-01 10:25:39', '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9548, 12, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9549, 12, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9550, 12, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9554, 34, NULL, 39, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9555, 34, NULL, 40, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9556, 34, NULL, 41, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9557, 38, NULL, 50, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9558, 38, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9559, 38, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9560, 38, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9564, 39, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9565, 39, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9566, 39, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9567, 39, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9571, 41, NULL, 35, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9572, 41, NULL, 38, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9574, 42, NULL, 44, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9575, 42, NULL, 45, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9576, 42, NULL, 46, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9577, 42, NULL, 47, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9581, 43, NULL, 44, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9582, 43, NULL, 45, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9583, 43, NULL, 46, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9584, 43, NULL, 47, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9588, 44, NULL, 44, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9589, 44, NULL, 45, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9590, 44, NULL, 46, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9591, 44, NULL, 47, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9595, 47, NULL, 48, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9596, 47, NULL, 49, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9598, 48, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9599, 48, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9600, 48, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9601, 48, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9605, 50, NULL, 50, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9606, 50, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9607, 50, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9608, 50, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9612, 51, NULL, 48, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9613, 51, NULL, 49, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9615, 53, NULL, 48, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9616, 53, NULL, 49, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9618, 54, NULL, 50, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9619, 54, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9620, 54, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9621, 54, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9625, 55, NULL, 50, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9626, 55, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9627, 55, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9628, 55, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9632, 56, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9633, 56, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9634, 56, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9635, 56, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9639, 59, NULL, 39, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9640, 59, NULL, 40, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9641, 59, NULL, 41, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9642, 60, NULL, 50, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9643, 60, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9644, 60, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9645, 60, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9649, 61, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9650, 61, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9651, 61, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9652, 61, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9656, 62, NULL, 35, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9657, 62, NULL, 38, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9659, 63, NULL, 48, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9660, 63, NULL, 49, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9662, 64, NULL, 42, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9663, 64, NULL, 43, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9665, 70, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9666, 70, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9667, 70, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9668, 70, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9672, 71, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9673, 71, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9674, 71, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9675, 71, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9679, 72, NULL, 44, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9680, 72, NULL, 45, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9681, 72, NULL, 46, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9682, 72, NULL, 47, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9686, 73, NULL, 42, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9687, 73, NULL, 43, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9689, 74, NULL, 39, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9690, 74, NULL, 40, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9691, 74, NULL, 41, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9692, 76, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9693, 76, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9694, 76, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9695, 76, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9699, 79, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9700, 79, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9701, 79, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9702, 79, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9706, 95, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9707, 95, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9708, 95, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9709, 95, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9713, 96, NULL, 35, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9714, 96, NULL, 38, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9716, 97, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9717, 97, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9718, 97, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9719, 97, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9723, 98, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9724, 98, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9725, 98, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9726, 98, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9730, 99, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9731, 99, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9732, 99, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9733, 99, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9737, 100, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9738, 100, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9739, 100, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9740, 100, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9744, 101, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9745, 101, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9746, 101, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9747, 101, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9751, 102, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9752, 102, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9753, 102, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9754, 102, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9758, 103, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9759, 103, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9760, 103, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9761, 103, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9765, 104, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9766, 104, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9767, 104, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9768, 104, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9772, 105, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9773, 105, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9774, 105, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9775, 105, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9779, 106, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9780, 106, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9781, 106, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9782, 106, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9786, 107, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9787, 107, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9788, 107, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9789, 107, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9793, 108, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9794, 108, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9795, 108, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9796, 108, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9800, 109, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9801, 109, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9802, 109, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9803, 109, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9807, 110, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9808, 110, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9809, 110, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9810, 110, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9814, 111, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9815, 111, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9816, 111, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9817, 111, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9821, 112, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9822, 112, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9823, 112, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9824, 112, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9828, 113, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9829, 113, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9830, 113, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9831, 113, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9835, 114, NULL, 60, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9836, 114, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9837, 114, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9838, 114, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9842, 115, NULL, 48, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9843, 115, NULL, 49, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9845, 116, NULL, 50, 50000.00, 50000.00, 0.00, 0, '2025-09-01 10:25:39', '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9846, 116, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9847, 116, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9848, 116, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9852, 117, NULL, 56, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9853, 117, NULL, 57, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9854, 117, NULL, 58, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9855, 117, NULL, 59, 10000.00, 0.00, 10000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9859, 118, NULL, 50, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9860, 118, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9861, 118, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9862, 118, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9866, 119, NULL, 50, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9867, 119, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9868, 119, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9869, 119, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9873, 120, NULL, 48, 50000.00, 50000.00, 0.00, 0, '2025-09-01 10:25:39', '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9874, 120, NULL, 49, 30000.00, 30000.00, 0.00, 0, '2025-09-01 10:25:39', '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9876, 121, NULL, 48, 50000.00, 50000.00, 0.00, 0, '2025-09-01 10:25:39', '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9877, 121, NULL, 49, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9879, 123, NULL, 50, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9880, 123, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9881, 123, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9882, 123, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:39', '2025-09-01 10:25:39'),
(9886, 124, NULL, 50, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9887, 124, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9888, 124, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9889, 124, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9893, 127, NULL, 50, 50000.00, 20000.00, 30000.00, 0, '2025-09-01 10:25:40', '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9894, 127, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9895, 127, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9896, 127, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9900, 128, NULL, 50, 50000.00, 10000.00, 40000.00, 0, '2025-09-01 10:25:40', '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9901, 128, NULL, 51, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9902, 128, NULL, 52, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9903, 128, NULL, 53, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9907, 129, NULL, 60, 50000.00, 10000.00, 40000.00, 0, '2025-09-01 10:25:40', '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9908, 129, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9909, 129, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9910, 129, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9914, 130, NULL, 60, 50000.00, 10000.00, 40000.00, 0, '2025-09-01 10:25:40', '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9915, 130, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9916, 130, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9917, 130, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9921, 132, NULL, 39, 50000.00, 20000.00, 30000.00, 0, '2025-09-01 10:25:40', '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9922, 132, NULL, 40, 30000.00, 0.00, 30000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9923, 132, NULL, 41, 20000.00, 0.00, 20000.00, 0, NULL, '2024-2025', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9924, 136, NULL, 39, 50000.00, 50000.00, 0.00, 0, '2025-09-17 12:50:24', '2025-2026', '2025-09-01 10:25:40', '2025-09-17 12:50:24'),
(9925, 136, NULL, 40, 30000.00, 0.00, 30000.00, 0, NULL, '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9926, 136, NULL, 41, 20000.00, 0.00, 20000.00, 0, NULL, '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9927, 137, NULL, 39, 50000.00, 20000.00, 30000.00, 0, '2025-09-02 22:41:22', '2025-2026', '2025-09-01 10:25:40', '2025-09-02 22:41:22'),
(9928, 137, NULL, 40, 30000.00, 0.00, 30000.00, 0, NULL, '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9929, 137, NULL, 41, 20000.00, 0.00, 20000.00, 0, NULL, '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9930, 138, NULL, 39, 50000.00, 10000.00, 40000.00, 0, '2025-09-01 10:25:40', '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9931, 138, NULL, 40, 30000.00, 0.00, 30000.00, 0, NULL, '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9932, 138, NULL, 41, 20000.00, 0.00, 20000.00, 0, NULL, '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9936, 166, NULL, 39, 50000.00, 10000.00, 40000.00, 0, '2025-09-01 10:25:40', '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9937, 166, NULL, 40, 30000.00, 0.00, 30000.00, 0, NULL, '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9938, 166, NULL, 41, 20000.00, 0.00, 20000.00, 0, NULL, '2025-2026', '2025-09-01 10:25:40', '2025-09-01 10:25:40'),
(9948, 172, NULL, 60, 50000.00, 10000.00, 40000.00, 0, '2025-09-02 15:50:54', '2025-2026', '2025-09-02 15:50:54', '2025-09-02 17:56:28'),
(9949, 172, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 15:50:54', '2025-09-02 15:50:54'),
(9950, 172, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 15:50:54', '2025-09-02 15:50:54'),
(9951, 172, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 15:50:54', '2025-09-02 15:50:54'),
(9956, 174, NULL, 60, 50000.00, 10000.00, 40000.00, 0, '2025-09-02 16:10:31', '2025-2026', '2025-09-02 16:10:31', '2025-09-02 16:10:31'),
(9957, 174, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 16:10:31', '2025-09-02 16:10:31'),
(9958, 174, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 16:10:31', '2025-09-02 16:10:31'),
(9959, 174, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 16:10:31', '2025-09-02 16:10:31'),
(9968, 177, NULL, 60, 50000.00, 50000.00, 0.00, 0, '2025-09-02 16:50:12', '2025-2026', '2025-09-02 16:50:12', '2025-09-02 16:50:12'),
(9969, 177, NULL, 61, 50000.00, 50000.00, 0.00, 0, '2025-09-02 16:51:11', '2025-2026', '2025-09-02 16:50:12', '2025-09-02 17:56:28'),
(9970, 177, NULL, 62, 50000.00, 50000.00, 0.00, 0, '2025-09-02 18:02:19', '2025-2026', '2025-09-02 16:50:12', '2025-09-02 18:02:19'),
(9971, 177, NULL, 63, 50000.00, 50000.00, 0.00, 0, '2025-09-10 11:10:42', '2025-2026', '2025-09-02 16:50:12', '2025-09-10 11:10:42'),
(9972, 178, NULL, 60, 50000.00, 50000.00, 0.00, 0, '2025-09-02 22:06:36', '2025-2026', '2025-09-02 22:06:36', '2025-09-02 22:06:36'),
(9973, 178, NULL, 61, 50000.00, 10000.00, 40000.00, 0, '2025-09-02 22:06:36', '2025-2026', '2025-09-02 22:06:36', '2025-09-02 22:06:36'),
(9974, 178, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 22:06:36', '2025-09-02 22:06:36'),
(9975, 178, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 22:06:36', '2025-09-02 22:06:36'),
(9976, 179, NULL, 60, 50000.00, 50000.00, 0.00, 0, '2025-09-02 23:20:00', '2025-2026', '2025-09-02 23:20:00', '2025-09-02 23:20:00'),
(9977, 179, NULL, 61, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 23:20:00', '2025-09-02 23:20:00'),
(9978, 179, NULL, 62, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 23:20:00', '2025-09-02 23:20:00'),
(9979, 179, NULL, 63, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-02 23:20:00', '2025-09-02 23:20:00'),
(9980, 180, NULL, 39, 50000.00, 0.00, 50000.00, 0, NULL, '2025-2026', '2025-09-06 22:54:15', '2025-09-06 22:54:15'),
(9981, 180, NULL, 40, 30000.00, 0.00, 30000.00, 0, NULL, '2025-2026', '2025-09-06 22:54:15', '2025-09-06 22:54:15'),
(9982, 180, NULL, 41, 20000.00, 0.00, 20000.00, 0, NULL, '2025-2026', '2025-09-06 22:54:15', '2025-09-06 22:54:15');

-- --------------------------------------------------------

--
-- Structure de la table `subjects`
--

CREATE TABLE `subjects` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `type` enum('LITTERAIRES','SCIENTIFIQUES','AUTRES') DEFAULT 'AUTRES'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `subjects`
--

INSERT INTO `subjects` (`id`, `name`, `created_at`, `type`) VALUES
(1, 'Mathématique', '2025-06-20 02:07:13', 'SCIENTIFIQUES'),
(2, 'EDHC', '2025-06-20 02:07:35', 'AUTRES'),
(3, 'HISTOIRE', '2025-06-20 02:07:48', 'LITTERAIRES'),
(4, 'Physique chimie', '2025-07-25 10:11:01', 'SCIENTIFIQUES'),
(5, 'SVT', '2025-07-25 10:11:10', 'SCIENTIFIQUES'),
(6, 'Français', '2025-07-25 10:11:23', 'LITTERAIRES'),
(7, 'Anglais', '2025-07-25 10:11:41', 'LITTERAIRES'),
(8, 'Philosophie', '2025-07-25 10:12:00', 'LITTERAIRES'),
(9, 'Allemand', '2025-07-25 10:12:08', 'LITTERAIRES'),
(10, 'Espagnol', '2025-07-25 10:12:21', 'LITTERAIRES'),
(11, 'EPS', '2025-08-08 08:21:12', 'AUTRES'),
(12, 'MUSIQUE', '2025-08-08 08:21:24', 'AUTRES'),
(13, 'ART PLASTIQUE', '2025-08-08 08:21:57', 'AUTRES'),
(14, 'Conduite', '2025-08-13 22:29:58', 'AUTRES');

-- --------------------------------------------------------

--
-- Structure de la table `teachers`
--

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

INSERT INTO `teachers` (`id`, `user_id`, `code`, `first_name`, `last_name`, `email`, `phone`, `hire_date`, `status`, `qualification`, `address`, `city`, `main_class_id`) VALUES
(1, 82, 'XHLSBOAQ', 'ZADI', 'ANGE', 'ZADI@gmail.com', '0964788', '2025-07-05', 'active', 'Doctorat', 'cocody', 'ABIDJAN', NULL),
(2, 83, '5TXEXVKA', 'TRAYE', 'jean', 'TRA@gmail.com', '09737', '2025-07-05', 'active', 'Master', 'boudoukou', 'Divo', NULL),
(3, 86, '18984POR', 'SION ', 'ange', 'sionpredestine@gmail.com', '098764', '2025-07-05', 'active', 'Master', 'cocody', 'Abidjan', NULL),
(4, 139, '93S2W1C3', 'Kadjo', ' Alain', 'emmanueltai1999@gmail.com', '0777414414', '2025-07-25', 'active', 'Master', 'Ccody', 'Abidjan', NULL),
(5, 159, 'AGLVKZNS', 'Elisee', 'Kouyo', 'jeaneli@gmail.com', '0507414474', '2025-08-02', 'active', 'Doctorat', 'cocody', 'Abidjan', NULL),
(6, 198, 'ZDU99YQU', 'Olivier', 'Kassi', 'olivier@gmail.com', '07245155545', '2025-08-03', 'active', 'Master', 'Faya', 'Abidjan', NULL),
(7, 199, 'H3XHP4HD', 'Jaques', 'Kone', 'kone@gmail.com', '0714587452', '2025-08-03', 'active', 'Master', 'cocody', 'Abidjan', NULL),
(8, 200, 'A5KUK0R8', 'David', 'Ouattara', 'david@gmail.com', '0456548996', '2025-08-03', 'active', 'Licence', 'Akouedo', 'Abidjan', NULL),
(9, 201, 'XCSXQGVW', 'Salomon', 'Kouame', 'salomon@gmail.com', '0754874543', '2025-08-03', 'active', 'Doctorat', 'Anono', 'Abidjan', NULL),
(10, 226, '8DZCE1UF', 'Coulibali', 'ange', 'coucou@gmail.com', '02020202', '2025-08-08', 'active', 'Licence', 'cocody', 'Abidjan', NULL),
(11, 227, '1I4WJ752', 'CouDAMI', 'ange', 'couGGGGGu@gmail.com', '02020202', '2025-08-08', 'active', 'Agrégation', 'cocody', 'Abidjan', NULL),
(12, 228, 'ZSVIHEXU', 'HOURE JOSUE veve', 'GNANTI', 'gnantihoGEGEGsue@gmail.com', '0758999073', '2025-08-08', 'active', 'Certification', 'cocody', 'Abidjan', NULL),
(13, 229, '5Q67PPJT', 'HOURE JOSUEkoffi', 'GNANTI', 'ihoGEGEGsue@gmail.com', '0758999073', '2025-08-08', 'active', 'Licence', 'cocody', 'Abidjan', NULL),
(14, 265, 'ELSOW9J3', 'HOURE JOSUE', 'ELISEE', 'gnantihourejdzosue@gmail.com', '0758999073', '2025-08-15', 'active', 'Doctorat', 'cocody', 'Abidjan', NULL),
(15, 354, 'ZS3O9PHF', 'Ouattara', 'Lamine', 'lamineouattara@gmail.com', '0703284582', '2025-08-22', 'active', 'Agrégation', 'rue 12', 'Abidjan', NULL),
(16, 355, 'X49QIPBM', 'Karim', 'Traoré', 'traorekarim@gmail.com', '030548933', '2025-08-22', 'active', 'Master', 'avenue 18', 'Abidjan', NULL),
(17, 356, 'PMAN6LWX', 'Jean', 'Gueu', 'gueujean@gmail.com', '71784509', '2025-08-22', 'active', 'Master', 'Avenue djibi', 'Abidjan', NULL),
(18, 357, '8OKWO1OW', 'MAÏMOUNA', 'DONGO', 'dongomaimouna@gmail.com', '0811242557', '2025-08-22', 'active', 'Master', 'RUE 202', 'ABIDJAN ', NULL),
(19, 358, '9BNO6E2I', 'SERGE', 'BEHAN', 'behanserge@gmail.com', '0556674118', '2025-08-22', 'active', 'Certification', 'CHAMPROUX', 'ABIDJAN', NULL),
(20, 363, 'V2XTYPDU', 'RICHARD', 'ZADI', 'ZADI@GMAIL.COM', '1123466789', '2025-08-22', 'active', 'Agrégation', 'RUE 13', 'ABIDJAN', NULL),
(21, 368, 'D1ZB22XU', 'jacque', 'DADI', 'DADI@GMAIL.COM', '010404471', '2025-08-26', 'active', 'Master', 'RUE 145', 'ABIDJAN', NULL),
(22, 374, 'O3FKNAAF', 'JUNIOR', 'NININE', 'livolev606@evoxury.com', '0709787866', '2025-08-28', 'active', 'Master', 'COOCDY', 'ABIDJAN', NULL),
(23, 379, '105BGE6V', 'RITCHY', 'ATTIN ', 'attinritchy@gmail.com', '0109895567', '2025-08-30', 'active', 'Master', 'dokui', 'Abidjan', NULL);

-- --------------------------------------------------------

--
-- Structure de la table `teacher_classes`
--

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

CREATE TABLE `teacher_subjects` (
  `id` int(11) NOT NULL,
  `teacher_id` int(11) NOT NULL,
  `subject_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Déchargement des données de la table `teacher_subjects`
--

INSERT INTO `teacher_subjects` (`id`, `teacher_id`, `subject_id`) VALUES
(37, 2, 4),
(40, 6, 8),
(41, 8, 5),
(42, 1, 1),
(43, 3, 9),
(45, 5, 7),
(46, 4, 2),
(47, 4, 3),
(48, 9, 10),
(49, 10, 2),
(50, 11, 13),
(51, 12, 11),
(52, 13, 12),
(53, 14, 3),
(54, 15, 9),
(55, 16, 7),
(56, 17, 13),
(57, 18, 2),
(58, 19, 10),
(59, 20, 10),
(60, 20, 9),
(61, 20, 2),
(62, 20, 1),
(64, 21, 3),
(67, 22, 6),
(68, 23, 7),
(69, 7, 6),
(70, 7, 1);

-- --------------------------------------------------------

--
-- Structure de la table `trimesters`
--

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

INSERT INTO `trimesters` (`id`, `name`, `is_open`, `start_date`, `end_date`) VALUES
(1, '1er trimestre', 1, '2025-07-12', '2025-07-27'),
(3, '2 ème trimestre', 1, '2025-07-15', '2025-07-31'),
(4, '3 ème trimestre', 1, '2025-07-03', '2025-07-24');

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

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

INSERT INTO `users` (`id`, `email`, `first_name`, `last_name`, `contact`, `civilité`, `password`, `role`, `created_at`, `updated_at`) VALUES
(1, 'admin@school.com', NULL, NULL, NULL, 'M.', '$2a$10$xu8./TGJPMbwX5jTwIj37u8lPhWKdaOq6i9NFW18ghVhuyriL.UNO', 'admin', '2025-06-17 23:50:39', '2025-06-17 23:50:39'),
(77, 'jeaneliseedjelo85@gmail.com', NULL, NULL, NULL, 'M.', '2222C', 'parent', '2025-07-03 22:26:07', '2025-07-03 22:26:07'),
(81, 'eliseedjelo@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$0uWgpXyPeg5sxA1KQkg00.aaTZXzn/tXb0302VoWE72VXqIUj77A.', 'parent', '2025-07-03 22:40:09', '2025-07-03 22:40:09'),
(82, 'ZADI@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$MX8WBLW0oa16PMC1zsWudOJ3m0asrVl6/fzvVCSobNFU.rPTP0eE2', 'teacher', '2025-07-04 22:20:48', '2025-07-04 22:20:48'),
(83, 'TRA@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$YxDil8jF0Qj5QcDN5YE2LepLHa593JNRx7/x.gHk3tGQTHyK/ceKy', 'teacher', '2025-07-04 22:29:27', '2025-07-04 22:29:27'),
(85, 'afaf@gamil.com', NULL, NULL, NULL, 'M.', '$2b$10$eafxFwcc3pL51SvE8ocSmezL2Ff3Zoyd5mXwOt0IL5TdNDfeGQ4ym', 'parent', '2025-07-04 22:39:54', '2025-07-04 22:39:54'),
(86, 'sionpredestine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$dNBsInMUUkc8873UOHNUg.nPVd7nxjdSB72aJ346nthHW063/nIqa', 'teacher', '2025-07-05 16:16:00', '2025-08-03 19:13:06'),
(88, 'gnantihourejosue1@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$zLCmZ9Mw3w1Kt6D1iRdYD.0Hrxyh1.2rwswCsxXWST9vFRn72EsOG', 'parent', '2025-07-06 16:09:06', '2025-07-06 16:09:06'),
(90, 'gnantihourejosue4@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$gw5fQlGtzN0qoXdsK5LcKuESUBDtUn4FxOdWECPzM7IiJzXQo1xNe', 'parent', '2025-07-06 19:08:08', '2025-07-06 19:08:08'),
(96, 'maxmorelamo5@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$lVBuLYLKpknSaFZdn1HV5un5TNSFxBkTacEH8H3NEUdjibjws8wbe', 'parent', '2025-07-10 21:06:24', '2025-07-10 21:06:24'),
(98, 'eliseedjelreo@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$dwvaqYoe9Km9oRLGkjj8Tezv9OXl81Xk7NMfnwQMQgWJJ3FB9lvJa', 'parent', '2025-07-11 00:35:24', '2025-07-11 00:35:24'),
(100, 'gnanrejosue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$hO332wOwe.x3GPcjR40yQuX9uvx2SOUkXPGaC31svi.vNG5kQVC.O', 'parent', '2025-07-11 00:41:27', '2025-07-11 00:41:27'),
(102, 'sionpredqe@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$loYL0iDWvr2ASiBMcjmrvOclHosqH0/W7Fc2ctDU783onf6AD2V9G', 'parent', '2025-07-11 00:53:09', '2025-07-11 00:53:09'),
(104, 'siotstine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$IMfGkmDB0r.CeYP0cNiAr.Tival5rQzIGIXdYJTvtT99bYZBv1at.', 'parent', '2025-07-11 00:57:38', '2025-07-11 00:57:38'),
(106, '01011', NULL, NULL, NULL, 'M.', '$2b$10$rQ.19lB4eUwb0Fa9rlZJqutmQkum0IXP/cVnD6lh4q42vGS0jgbrC', 'parent', '2025-07-11 11:43:29', '2025-07-11 11:43:29'),
(107, 'eliseedjelo10@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$P3bdwoczbHJmRsaE0TgPDOKh33r1zKsLGZ/3x8weMhyCBv9hv3c6W', 'student', '2025-07-11 12:52:03', '2025-07-11 12:52:03'),
(108, 'infogroupe2ise@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$Re1TOLlawvrKSEl4wNLeTuCbFGfo4Bst.wdQUEkyETx/UbBqqJVSO', 'parent', '2025-07-11 12:52:03', '2025-07-11 12:52:03'),
(109, 'FQDQ@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$.J03gR.oK3geHQrKtA1x2e7p.w200LQ7ocROE1XcDJybb9Jb/KRue', 'student', '2025-07-12 12:43:13', '2025-07-12 12:43:13'),
(110, 'clavercgodet@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$o7Jr/i5LddmrorR/UgP2Be35eGw1lG0ZmiZcb.lRvynP8eUBglA4u', 'parent', '2025-07-12 12:43:13', '2025-07-12 12:43:13'),
(116, 'n@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$wIuFYWB.u..FY24lKjq0d.k4xddRDtxB.YBJyLJTsuzKhheQN7dBG', 'parent', '2025-07-20 23:16:52', '2025-07-20 23:16:52'),
(118, 'hhh@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$CT1WNOixM1tKA4.DByfEPuMGcz/pXXMjj0unR3c2HKqWWjtuF0J.2', 'parent', '2025-07-20 23:31:41', '2025-07-20 23:31:41'),
(120, 'kktetete@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$6k5tZPQR.TKrH9PnESNzuu2LEWJHhnbv9KsOpMUWo5ZiwfzB/Oe4W', 'parent', '2025-07-20 23:36:59', '2025-07-20 23:36:59'),
(122, 'rur', NULL, NULL, NULL, 'M.', '$2b$10$4mFcyAtwDsfzL..zQvHqhORfoyavT.q3bi/sJ2RXDKp9MAst/dEAa', 'parent', '2025-07-20 23:57:09', '2025-07-20 23:57:09'),
(124, 'Dao@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$L9A2hQNzvhn1iIdxtclTButClWp3Dhb3ifCJXD64W5Jd8Y3PHBM0q', 'parent', '2025-07-21 00:28:12', '2025-07-21 00:28:12'),
(126, 'Houra@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$fcniCFntA5n6f7WhcXPGa.WiUNI5MAuNil1MvPkD.8gCfn1Ol812C', 'parent', '2025-07-21 00:31:29', '2025-07-21 00:31:29'),
(128, 'sdcfdsfz@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$WtN6hLzRgUIo9IPrsOD44eE//2tcyTiPNEA3vdTUHXAF/48C5UEKS', 'parent', '2025-07-21 18:29:43', '2025-07-21 18:29:43'),
(130, 'sionphyredestine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$RB6hd/1QEXM0qQKUbnmxDeqewOiH9ynx6mXeLcmVkypUdszxWEiSa', 'parent', '2025-07-21 19:05:24', '2025-07-21 19:05:24'),
(132, 'sionprededzzstine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$Xj8yqnmiXHhOxnJYjUn1XedRlSWsNF0TptYwhdOp0KWdlO.tOJgti', 'parent', '2025-07-21 19:08:16', '2025-07-21 19:08:16'),
(134, 'sionprgddedestine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$1m6DZNxVFmqPAd07KezVfO5zfOsGiLTn7TPJJ3pXwBGQcID7V7sXW', 'parent', '2025-07-21 19:13:05', '2025-07-21 19:13:05'),
(136, 'norbert@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$2dr/eQHMnLnr9UoRp8mWsecbMRMAft9OxQhQpfVHUUqPcJYYt3evS', 'parent', '2025-07-22 10:45:42', '2025-07-22 10:45:42'),
(138, 'emmanueltai13@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$d5CfpxdrQ.94UNPKeyGkTOvEY3dqUMwBoU004kcnyDtX3xDCXI2/K', 'parent', '2025-07-25 10:00:50', '2025-07-25 10:00:50'),
(139, 'emmanueltai1999@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$xZF9OEPX3DA4mfcCqIhi9eJRAxUzVhXvZNcXRS2KuzuZRz0kGL0pO', 'teacher', '2025-07-25 10:07:47', '2025-07-25 10:07:47'),
(141, 'yannarmeljunior@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$3AHeOwx1mZr4Tc4ZaRCYpeJjq2PAO6wQBfS0wN1hI7xEEaOOQ4Fp6', 'parent', '2025-07-25 10:39:36', '2025-07-25 10:39:36'),
(143, 'sain2isegroupe@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$7dr35FuCsyGk6MghMwjloOPglN1eezBWX5mNyI.ZU2WvkjKV5ryWi', 'parent', '2025-07-25 10:47:51', '2025-07-25 10:47:51'),
(145, 'zadrrri@gmail.', NULL, NULL, NULL, 'M.', '$2b$10$tSXEbzS2qnFG/CTDiUnA7edweVTd/dO2Yvj34kCj1ANdET00dzn5a', 'parent', '2025-07-25 15:52:29', '2025-07-25 15:52:29'),
(147, 'gg@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$od1qmDSBtsgN1zYzmIp6huVPchi4ZgqsDCp/5qQe/1/bOQ1VB.xVK', 'parent', '2025-07-25 16:07:58', '2025-07-25 16:07:58'),
(149, 'zad52525i@gmail.', NULL, NULL, NULL, 'M.', '$2b$10$9efWdap/LmkLePcWVits9.GxJ4jpR86vezHA1VgfYTiaFtTWM5maS', 'parent', '2025-07-25 16:19:35', '2025-07-25 16:19:35'),
(151, 'ggsgs@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$4x6NUZVAj0pYXrk2l2sSeufAdCjTrQ0FIAV3/WjY4zhq71KCLPya6', 'parent', '2025-07-25 16:37:34', '2025-07-25 16:37:34'),
(153, 'hhedadde@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$8vKc6GrsfXwthy413TVAAOviDm8ZJeanpRAWsDM7nBurP8JueXj0.', 'parent', '2025-07-25 16:42:49', '2025-07-25 16:42:49'),
(155, 'Kouadio@school.com', 'KOUADIO', 'ange', '02211111', 'M.', '$2a$10$oLyGOSVxsvNh4iJ7pyLe.O8d8CA19X.sP2vU6gIWNKQpoqLY9t9V6', 'comptable', '2025-08-02 08:21:16', '2025-08-02 08:21:16'),
(158, 'gnanjosue@gmail.com', 'josué', 'Gnanti', '0505250202', 'M.', '$2a$10$s3meckmm5yFxESfvOJweOuYsYRIZGk2HwQrXnLz7EEPquyLDPkobC', 'directeur_etudes', '2025-08-02 09:25:56', '2025-08-02 09:25:56'),
(159, 'jeaneli@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$WMec6ckg8yW4UC/G7uPX2OML/3jpG1.ni2KlHIwjdmDoMxMZPQ9H2', 'teacher', '2025-08-02 10:01:40', '2025-08-02 10:01:40'),
(160, 'Djelo@gmail.com', 'Jean', 'Djelo', '0505250202', 'M.', '$2a$10$YX6ZSlPZncAhHyFzgikzZe2fF5FgXIN94LNBhQfLQ87Pvk841mGr.', 'secretary', '2025-08-02 11:20:07', '2025-08-02 11:20:07'),
(161, 'kouakou@gmail.com', 'Ameli', 'Kouadio', '0758999073', 'M.', '$2a$10$nZ1okJqg.GmPhhr55foN2OJpGGnyFKp4mmP27.MSwE5K6QzZ3f.ru', 'éducateur', '2025-08-02 11:27:58', '2025-08-02 11:27:58'),
(164, 'Jean@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$Qd1HkfftyAwL7.mSMkeJC.S0DGz.wj02Vu/f0u6QK7bdO6C97uhh6', 'student', '2025-08-03 14:40:46', '2025-08-03 14:40:46'),
(165, 'koudou@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$OXAbyqzXouxOlcf5fCj91emwYmd596vofC0YsMufn9bwa4v28xZaa', 'parent', '2025-08-03 14:40:46', '2025-08-03 14:40:46'),
(167, 'zouzou@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$Ja2m25/cj9H1FTuyy9d8Le65AHF1L45vDMsSUETDm4zDb3VgehzbG', 'parent', '2025-08-03 14:44:40', '2025-08-03 14:44:40'),
(169, 'Kone', NULL, NULL, NULL, 'M.', '$2b$10$MSimJr1yPIqT/47d/TEcUOdwPSSZ0.EHS3aFDhIyAnMQeUpTlWSfa', 'parent', '2025-08-03 14:48:01', '2025-08-03 14:48:01'),
(171, 'Koua@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$UCGRA54DW1IaeraGUkG69.qvd7rbL77H/G5poiUMkts4yhEN9tjce', 'parent', '2025-08-03 14:53:34', '2025-08-03 14:53:34'),
(172, 'yves@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$F5USgAB/viTsat7bVaXPEumO3DzLpVP2c.8Ipj6RcSLXOYNi.R4/e', 'student', '2025-08-03 14:58:18', '2025-08-03 14:58:18'),
(173, 'zagba@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$fQ7IqeXPNqsE/NPUH4dv2eGqwETtn5MdeBjC/sVIck.x6pHNSTisq', 'parent', '2025-08-03 14:58:18', '2025-08-03 14:58:18'),
(174, 'drissa@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$xTapTUJyWm7yAUoqCqE8o.vShQuL3KXi.aP3OYCCcR/UKI70tlH.S', 'student', '2025-08-03 15:02:06', '2025-08-03 15:02:06'),
(175, 'doumbia@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$3g2GaU0ZENjERC.IQg6HHeytzIUQ7XGxcqr/e589AisinqAPrFWua', 'parent', '2025-08-03 15:02:06', '2025-08-03 15:02:06'),
(177, 'kouadio@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$Et5Kif5MrnFJ2aanTtB/2eNmGHEVTZ2hw2l8ozGA.mqn1.RSBWDdG', 'parent', '2025-08-03 15:06:01', '2025-08-03 15:06:01'),
(178, 'juliette@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$fxTgIXo0whE9k7kVOHdQi.Wr8xbScZRzQb4lOHe4xDjjdc3jXfaLW', 'student', '2025-08-03 15:10:26', '2025-08-03 15:10:26'),
(179, 'gole@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$z9R3G8nL/4SDC0AhO3ZLVeR4hhwzQaU/gICT3YDBl3nPThs9/08g2', 'parent', '2025-08-03 15:10:26', '2025-08-03 15:10:26'),
(180, 'juli@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$RGcFL0htwS5VeF3T5m4VHOWXemjjqUT92XsUnCOkfAFsu5G8WZBRe', 'student', '2025-08-03 15:14:27', '2025-08-03 15:14:27'),
(181, 'irie@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$5PjwpAbd.U/0UHRbjA4yaOkbpmVsTyHtq9VGZCbm9/ZQvGMqwyjbG', 'parent', '2025-08-03 15:14:27', '2025-08-03 15:14:27'),
(182, 'doua@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$GZYN9.YRZxzWr.pbyoMTyu5kqmIXRr1OBfOAxRrlv0wPX7iRI7vr6', 'student', '2025-08-03 15:18:15', '2025-08-03 15:18:15'),
(183, 'bebou@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$XfBgEhnj3TVjAsSd7Ahm2eL6hH8rmGnYXhgJ8uxFhuQ2PWuM/aNpC', 'parent', '2025-08-03 15:18:15', '2025-08-03 15:18:15'),
(184, 'ange@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$DsMfh.C3vLU.UnUjlhuBa.ifArp/jygXsq/1cSZkacMYaJwpItrTW', 'student', '2025-08-03 15:22:43', '2025-08-03 15:22:43'),
(185, 'essy@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$zv705trKKfbUvysVe8/35ej2tCp6NfZwCoGZ5lPjQxmeY3saHMIsC', 'parent', '2025-08-03 15:22:43', '2025-08-03 15:22:43'),
(186, 'grace@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$je3KP023q/tZf1H/1k/WwuQVfVps.UdzsHjZp4BURUAgKfXgsZkIW', 'student', '2025-08-03 15:28:18', '2025-08-03 15:28:18'),
(187, 'koffi@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$maFiq9qHn96vcjPG8aqZF.NwN8k2VxiUcrZHJDjLu7ziAQ7J4sf1y', 'parent', '2025-08-03 15:28:18', '2025-08-03 15:28:18'),
(188, 'aboua@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$S8Jmv0gWQZGbZQHjW0HpveEJh5yk3sxsNvJ6CLWlaf8I2/O8Pps0O', 'student', '2025-08-03 15:32:51', '2025-08-03 15:32:51'),
(189, 'nidal@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$4HRKKnXUp/UM8VejSLnUse7FdldVXp7shwtYh/Oel0zXCx4bI87z6', 'parent', '2025-08-03 15:32:51', '2025-08-03 15:32:51'),
(190, 'victoire@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$MBnY1I85bCTdT7pVAHTUJ.Ag7ow1VE9eKwThld/tUq5./lJPWHnwa', 'student', '2025-08-03 15:39:53', '2025-08-03 15:39:53'),
(191, 'kouyo@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$2N895MY/f2nMHGU4hmLgV.CRmEzg1jajuvuVo0DVH/.L5BKhJGktW', 'parent', '2025-08-03 15:39:53', '2025-08-03 15:39:53'),
(192, 'josee@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$tcRcy.WTG.0MsjyG3fcz/ea9L99Us7f9uEdLXcml7Tk2yYpGSyIKS', 'student', '2025-08-03 15:56:01', '2025-08-03 15:56:01'),
(193, 'kouame@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$MD0u/bmrF48l90KEd3W.Y.E2FCTubGMtfEvVvnw4XZa3KchY88Xg.', 'parent', '2025-08-03 15:56:01', '2025-08-03 15:56:01'),
(194, 'eunice@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$D3VUFX7mkRnaBv/hKzrYlOD5qsQ5ZXKskABKDzbN.KdBflNT.Kg6.', 'student', '2025-08-03 18:59:27', '2025-08-03 18:59:27'),
(195, 'sahin@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$4LcazTfll6dm3rmV4F3t2eMJBIm3WRZDhQ8IVMBYMai2Kh7bkHN.6', 'parent', '2025-08-03 18:59:27', '2025-08-03 18:59:27'),
(196, 'ib@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$VVhthirdLI5nZteCjEw0D.twZtdp/31xk6.j0sGk6cwZ7GN1BYko.', 'student', '2025-08-03 19:10:34', '2025-08-03 19:10:34'),
(197, 'soro@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$ZKCuaAkcopc45BOBDds4XeWqj15hhaLO3hRbtV9KJi0cbdX6nYK2m', 'parent', '2025-08-03 19:10:34', '2025-08-03 19:10:34'),
(198, 'olivier@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$KkCxZgt0jOT9qRl7PnAR9O8SPEbUO./TbFYR3zVUmWA17E5cJsYVa', 'teacher', '2025-08-03 19:17:28', '2025-08-03 19:17:28'),
(199, 'kone@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$YXpBSkOMItcX/BurTMp3IO/j.skiZmN2CbIxxUYC1n9Q65WbVNAJW', 'teacher', '2025-08-03 19:19:07', '2025-08-03 19:19:07'),
(200, 'david@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$xfbHn41rQuG/S8bK.zImDeaKLGMTnbpCZRBtqiXSLaBW/Bal1il2.', 'teacher', '2025-08-03 19:20:36', '2025-08-03 19:20:36'),
(201, 'salomon@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$GqMQY0NdJtVvZStQtfHsnO8o6R81iBG5YSq0HmhAXXBip.Asg4/uu', 'teacher', '2025-08-03 19:24:07', '2025-08-03 19:24:07'),
(202, 'sionpredeseeeeine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$WgGl3nYxL6ywvwj1/B.87eJSNWlfdNh1IkG5Zq6TufFyOiFE/gtsG', 'student', '2025-08-04 04:11:26', '2025-08-04 04:11:26'),
(203, 'predestine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$RDCCrv1DPshndjQmFJU5EuwXTERH5I.9iSmAzWz/50Sjn18JvhNmC', 'parent', '2025-08-04 04:11:26', '2025-08-04 04:11:26'),
(205, 'hehehe@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$GShQDzNfZ67V3umjBlKB5uZWUGD4ZKExqH0Fy6it7ml.PYoPmQ9le', 'parent', '2025-08-04 04:16:01', '2025-08-04 04:16:01'),
(206, 'njnj@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$yEFXkvMYeyx63AVgQNqCBeCBqBY8c/u5MvpwHkUCF0hQ3D79GbZ22', 'student', '2025-08-04 10:12:48', '2025-08-04 10:12:48'),
(207, 'souma@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$kUyV9NqVArK7aKeESmi8DuZxonkj0F4xL3Cw7AgG1dJf1w01agBeS', 'student', '2025-08-04 10:27:38', '2025-08-04 10:27:38'),
(208, 'soumahoro@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$sEpu.XOGowQXaIA9g7afh.fZ717taUT/HV3uHkWnUQ9wTBnNzTNay', 'parent', '2025-08-04 10:27:38', '2025-08-04 10:27:38'),
(209, 'josue@gmail.com', 'Houre', 'Josue', '0541454784', 'M.', '$2a$10$gqT3oZc2vG9NByPN/jowyOYVoapTHc6OuawL/BcilA99C0AxVQGzO', 'comptable', '2025-08-04 11:05:43', '2025-08-04 11:05:43'),
(210, 'Djelouu@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$lhQ395sFrnPidAr6RSvXBO6FINQlp2Ec2dYcHeqDuAU7n66fqZ1NW', 'student', '2025-08-04 17:32:13', '2025-08-04 17:32:13'),
(211, 'dfs@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$vdd8rsnsSc51VutFUAOm3e7Bvy6grGJsr6zZ.HGPjdpH.XaV967AO', 'parent', '2025-08-04 17:32:13', '2025-08-04 17:32:13'),
(212, 'laurent@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$J7Gv0o3c6x22xTjFD.8CBeCaTNLyqXqPfYQMTlf65tyYPtabxgXfS', 'student', '2025-08-04 17:48:23', '2025-08-04 17:48:23'),
(213, 'kabore@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$fqCYYvHOSMoQQumvr0q0Y.ewsL19l2CPtOWznec99pzyrDby61agG', 'parent', '2025-08-04 17:48:23', '2025-08-04 17:48:23'),
(215, 'kaboreppppp@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$kmVmO8Ys7IU9jQKfU5jHneH7yqicmcuvnkPt15bPEnPUPW.Ve..A.', 'parent', '2025-08-04 18:07:10', '2025-08-04 18:07:10'),
(217, 'jyhyy@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$/L4idn9gWFyiImMFKyBoeu1RCI89imI7jxsYmAiiZUSrTfz.iU9W6', 'parent', '2025-08-04 18:34:36', '2025-08-04 18:34:36'),
(218, 'ivanne@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$fiF7.J7/BctwrFWP.wR/oO7ZV4cJugq1HhtX3p1YYasOwdu42/iDm', 'student', '2025-08-04 18:50:56', '2025-08-04 18:50:56'),
(219, 'zou@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$viwlKwC5JxWZSM9yXQQbxeqtPDLMH2MNmGc2R2KevBk6Q7ZSBR88a', 'parent', '2025-08-04 18:50:56', '2025-08-04 18:50:56'),
(220, 'httt@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$cZJUtjZvHCetZZEwgWjKWOmkBxlplFuedAfBkqnUrH5h0klt1oHSC', 'student', '2025-08-04 20:00:36', '2025-08-04 20:00:36'),
(221, 'h@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$o3f2kHCnGWPXqx3zpf9meuQ08qrQswVs25ac3jGxvCeH.e9Pzs.KW', 'parent', '2025-08-04 20:00:36', '2025-08-04 20:00:36'),
(222, 'sionpredestinllke@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$yuuFuwzIrn.qOnhZ7X0/5ukCzyIOq6pNAe/5bk.Ok7/ax2p1zWfH.', 'student', '2025-08-07 15:28:40', '2025-08-07 15:28:40'),
(223, 'sionpredestilkjne@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$nDoPphUinPJdVNg5qWitYOQqjhBgvDN7/zlDvELphN0.PZPJwhS3q', 'parent', '2025-08-07 15:28:40', '2025-08-07 15:28:40'),
(224, 'couli@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$yYy1jpDMxTBDA1nPdd5PlOlNhQjrvYtL6R5ePJMDUSfatVjyRBp7C', 'student', '2025-08-08 08:16:32', '2025-08-08 08:16:32'),
(225, 'cou@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$bW3.GFkH4rL8t8kSF3xQ4OIL4YflVViJ44wu.2N6lkMtgCPc15f1a', 'parent', '2025-08-08 08:16:32', '2025-08-08 08:16:32'),
(226, 'coucou@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$pcOyhbAYWowqmjt3mx7JEu6ADhDw2RCKhOCrVGfupCIXgAHAleu.C', 'teacher', '2025-08-08 08:20:34', '2025-08-08 08:20:34'),
(227, 'couGGGGGu@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$u543AXWcVbeVPG67P.39yeQI8XD/naOd4z1zd41g/wernzAWyccdS', 'teacher', '2025-08-08 08:25:39', '2025-08-08 08:25:39'),
(228, 'gnantihoGEGEGsue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$DTTh.kquMYcNHg2lF3d30.CiXz/mQ0f7SvZuKn5fH44IRPPHICCuS', 'teacher', '2025-08-08 08:27:27', '2025-08-08 08:27:27'),
(229, 'ihoGEGEGsue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$lL6bjBb7CfV9bYWZLqt6L./ZL0TZePNhqcTaGlt5dK4f7gdcA/E2m', 'teacher', '2025-08-08 08:32:11', '2025-08-08 08:32:11'),
(230, 'EMMANUELTAI123@GMAIL.COM', NULL, NULL, NULL, 'M.', '$2b$10$mwPomLhHpP9rnziAaOVG6.lLiI2wl.VhCBA3sdEwlR4C7pCzba3Be', 'student', '2025-08-13 12:05:41', '2025-08-13 12:05:41'),
(231, 'EMMANUELTAI124@GMAIL.COM', NULL, NULL, NULL, 'M.', '$2b$10$t.Ew667AQ1gjH3oF.OR8ROG50y.KUftdUwtuKLygzqyBR0/igQgvq', 'parent', '2025-08-13 12:05:41', '2025-08-13 12:05:41'),
(232, 'BBGACC@GMAIL.COM', 'ACC', 'BBG', '0109184491', 'M.', '$2a$10$DIZbJGHm5bWRWaCCggeIKO1qQhHgwuF5xp07xaaCvz9D1cq2l9yzm', 'comptable', '2025-08-13 12:35:19', '2025-08-13 12:35:19'),
(233, 'matheliss1@gmail.com', 'liss', 'mathe', '0509184491', 'Mlle.', '$2a$10$b.LZUV/Q.egTnxSCXskuMejoa5ZNnjy55cTa8LXs6CGn6AHAMU4Pm', 'secretary', '2025-08-13 12:40:59', '2025-08-13 12:40:59'),
(234, 'john@gmail.com', 'Elisee', 'John', '0509184491', 'M.', '$2a$10$ybU1evhIuK5sFV/teyjGs.z8y19UZXtley.8kLxDm.0CAhbOvaYpW', 'éducateur', '2025-08-14 00:20:26', '2025-08-14 00:20:26'),
(235, 'gnantihjhourejosue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$XYO.PqXqXY8FIS6fCkosfOyVZ759cuPQI5E9LXQDfHusE1Hi.MArq', 'student', '2025-08-14 01:26:16', '2025-08-14 01:26:16'),
(236, 'gnantihourejolkjsue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$ORtIW8dag6NIZAHTAM9FMOOY/rsc7Ikqz5NAiJS9pma42jtM8CkVq', 'parent', '2025-08-14 01:26:16', '2025-08-14 01:26:16'),
(247, 'hshshs@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$FPdXU3LAO5aoC95FuxDEB.RV2j3YR9S4P0EnoqtmR1MHyvhodPBQO', 'student', '2025-08-14 17:43:15', '2025-08-14 17:43:15'),
(248, 'jdhdhdhy@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$iIyce2cPXkH94vNhJwOEFOfnHTpACb3vC3ZeNTaQt0AyP5qknieF.', 'parent', '2025-08-14 17:43:15', '2025-08-14 17:43:15'),
(250, 'jvubyu@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$C/7E7Blk1.A20tGaqHcNL.egherbfUlgKirmc0J2Y67S63UhDdZhG', 'student', '2025-08-14 17:44:34', '2025-08-14 17:44:34'),
(251, 'fgsgfsgsg@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$6kQZuV45gYhL0z7HO4QMreUo/gImmC1I75X2A2PqrUEkaOue1F1aW', 'parent', '2025-08-14 17:44:34', '2025-08-14 17:44:34'),
(252, 'alain@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$GSJq6t3ffDKLqgVi2so3du1N/L.h/SpKicI8hlM/yHop3XSA6Lz0m', 'student', '2025-08-14 18:15:36', '2025-08-14 18:15:36'),
(253, 'goude@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$jn77Cwc3.9MkHprQonhWd.dR4.oK7Vq2gi8h85bXY4frHKhiDLuXC', 'parent', '2025-08-14 18:15:36', '2025-08-14 18:15:36'),
(254, 'Alou@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$qHRBHvtwXfsWlUQI3psTAeolmP/4vUvbU0Z.fEmt1Hu.07PSKGlEC', 'student', '2025-08-14 18:46:39', '2025-08-14 18:46:39'),
(255, 'hourar@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$XX.sBr/K7bAoQMdkh1BXJeUj.QODIV5VJEmgECofi25ek.kq5gvYy', 'parent', '2025-08-14 18:46:39', '2025-08-14 18:46:39'),
(256, 'hehe@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$GCJYrGQpa7v8tHnrnD/oIOXX/W21BPIlTsEk0NrQsCSX6kOhssmPO', 'student', '2025-08-15 10:31:05', '2025-08-15 10:31:05'),
(257, 'hdhz@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$S.yvmFgNYQLusyXAD6GJpeEkIWxaWCUKS2c0./nLkEs62UZJK6lBG', 'parent', '2025-08-15 10:31:05', '2025-08-15 10:31:05'),
(258, 'irismagui@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$h1Wg8ddtiFQ5UT.fsQraVeCtB2botzGv.GopLGS7PEwGC0rS2rH0W', 'student', '2025-08-15 11:11:05', '2025-08-15 11:11:05'),
(259, 'kadycoulibaly@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$/rB2g1cqJC/qOp2dNV9My.KkMxNzsNGcVMmzOTxNc2/zXw/1z3zrG', 'parent', '2025-08-15 11:11:05', '2025-08-15 11:11:05'),
(260, 'gnantihourejfsdosue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$tR0TSfgfptbfef2b6J/K0uCwxeFB6gNmtMh4OFPAhXBcHE6mSwSVi', 'student', '2025-08-15 11:58:33', '2025-08-15 11:58:33'),
(261, 'gnantihouhyerejosue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$DUEwHezfE.qcFa97YIOwgO4ZXGa2ScXjz.mDmQqBZR99cnTG4syHm', 'parent', '2025-08-15 11:58:33', '2025-08-15 11:58:33'),
(262, 'dhehe@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$38W0FR2ytpHceP5ny8vlPOJ1WrBaUPuYOif5KDzZnVX7..F5d.DCq', 'student', '2025-08-15 12:24:46', '2025-08-15 12:24:46'),
(263, 'djjehe@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$cXieWz3LhelHiQq.aglU5.N4WEMu6uCE0xM6GPCPXJHsQNjhygNvK', 'parent', '2025-08-15 12:24:46', '2025-08-15 12:24:46'),
(264, 'gnantihourejdzosue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$79VtjR/cibEOhVQpd4nQSe85aTye6w6HBrs2Uk3t/B6C16q.aWP9u', 'teacher', '2025-08-15 13:09:16', '2025-08-15 13:09:16'),
(265, 'gnantihourejdzosue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$0ja.GtSCHqJBYpQhGUYnd.reetvm5kM2NihDQwPwVKgPPTk0GnAii', 'teacher', '2025-08-15 14:17:30', '2025-08-15 14:17:30'),
(267, 'doin@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$ssRb0Nvu3KMjOk8415eQde/Ue4Bl2w1iKj9kmBC6yUUpetIvdm83i', 'student', '2025-08-16 05:29:12', '2025-08-16 05:29:12'),
(268, 'gdhd@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$CiYLtKQNra5h.t8sMCE7WOj23gZQjSza43TNW2zIie8PUNYJOugm.', 'parent', '2025-08-16 05:29:12', '2025-08-16 05:29:12'),
(269, 'norbert123@gmail.com', 'norbert', 'dadier', '025888', 'M.', '$2a$10$oMwCdVHHd/9PF2q8bdPhVuG9M3o0nP3odXkauFwgVS1ZXRBvi/F3q', 'comptable', '2025-08-16 05:40:01', '2025-08-16 05:40:01'),
(270, 'llordloc@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$SPaOs5REgJliQ9DYOkbhbOI2unyVE3TdDa9yS0BsztpFJvR2CZhOG', 'student', '2025-08-17 10:35:31', '2025-08-17 10:35:31'),
(271, 'llordloic@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$twOawXRurzhcYLxXfb9rpeZKW8DBurmQNMVc2kzhfbHYNAuY.gm.q', 'parent', '2025-08-17 10:35:31', '2025-08-17 10:35:31'),
(272, 'janneahou@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$6ThzjPm7IBi/kSptBRKBAuK2nmZ5SziTSkxNxYx9f0FU5etRbKir6', 'student', '2025-08-17 10:49:52', '2025-08-17 10:49:52'),
(273, 'ahouyvanne@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$/DAAaLLhMs0mXinxXMDhPuD3wHwTch9R2h3R7dPatK3xyfWKHYFUW', 'parent', '2025-08-17 10:49:52', '2025-08-17 10:49:52'),
(274, '14513213@temp.com', NULL, NULL, NULL, 'M.', '$2b$10$pazQmSkpRWqT1fDKb8LxsutfS7hKLPrYmSKvOBd9P.T71c3Oebuzy', 'student', '2025-08-17 13:21:23', '2025-08-17 13:21:23'),
(275, '065465125485@temp.com', NULL, NULL, NULL, 'M.', '$2b$10$HasK.3dqJ7JrYHuIPlDbQO31/TOrRUI2/6tv8ml64RXUG4ab/vh42', 'parent', '2025-08-17 13:21:23', '2025-08-17 13:21:23'),
(276, 'tfug@temp.com', NULL, NULL, NULL, 'M.', '$2b$10$XSjaE/kY80/z0BSCQL8Q4ubW.vWXyG3uLrphq7vliUBiS0bm9RHV2', 'student', '2025-08-17 14:15:37', '2025-08-17 14:15:37'),
(277, '0268@temp.com', NULL, NULL, NULL, 'M.', '$2b$10$4iZaczgI4DrY9NK.VgJVZOVjTNp644wCuKyFeRg8RmMdbskv62El2', 'parent', '2025-08-17 14:15:37', '2025-08-17 14:15:37'),
(282, 'sionpredestinede@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$dMGLoXafY5wAhGtlUVG23eCjDgqqEcgt96.rTajWyNtSb4ilsZOyq', 'student', '2025-08-17 14:40:43', '2025-08-17 14:40:43'),
(283, 'sionpredestineasg@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$IkinXhhtI7N9eytg.2zFgeHH58ataKP65u/zsmap1.TCqoAA/KeVm', 'parent', '2025-08-17 14:40:43', '2025-08-17 14:40:43'),
(288, 'sionpredestineafre@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$Z8lHsQRcr1iUvmJNoSirAeROR3alleeoYM22xDD9JOA3QZZMIvhf2', 'student', '2025-08-17 14:51:05', '2025-08-17 14:51:05'),
(289, 'sionpredestinepap@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$FJ8UqZq.WNbQ7QxFtlwxkuV/E8uLZrutdIsymy9EExL3XxPuaimpm', 'parent', '2025-08-17 14:51:05', '2025-08-17 14:51:05'),
(290, 'gnantihourejrgzsghdhfosue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$bD.NhCGgdHOlcO.TQ.TMyO.4Kn/QT31CHAQTIs8C.2ca8Pe4Z3bya', 'student', '2025-08-17 20:48:56', '2025-08-17 20:48:56'),
(291, 'gnantihoueaseggsrejosue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$6ZaN6WMhT8f3FKTcqx9cC.7R0S.VSeqrM0jHopgA4gtdfZUuSbOWC', 'parent', '2025-08-17 20:48:56', '2025-08-17 20:48:56'),
(292, 'sionpredestindgfe@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$3IvVZRIblVCm1A5d5go0ceKWqiEJvCbXxIPTGKfXuv4oBQGUMCpny', 'student', '2025-08-17 21:06:54', '2025-08-17 21:06:54'),
(293, 'eliseeddsjelo@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$nZ45PKAngmARlnONoCcpnesBGQblVLyBUCN9d/JHezmryHN9u0Ai6', 'parent', '2025-08-17 21:06:54', '2025-08-17 21:06:54'),
(295, 'sionpredestin151e@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$kJV9vVNvTeBPq5b3TWhyU.ZUq02oegBao7TqSiZtPGMLXRGKcYkUm', 'parent', '2025-08-19 12:32:09', '2025-08-19 12:32:09'),
(296, 'sionpredestdsdine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$QNabC2A00u8.8AuWeHhxFu9YYDlKJsTgm7dFLzSGNsCXCfY0jOGUi', 'student', '2025-08-19 12:32:54', '2025-08-19 12:32:54'),
(297, 'sionpredestineezfef@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$E5PiDipajIO3cYUCDtLof.4T7iWg1DchPLuLrE3vUdCdtkTm2cQeG', 'parent', '2025-08-19 12:32:54', '2025-08-19 12:32:54'),
(298, 'sionpredesdstine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$IjsXRuvypnW..lpz2BPcF.wjG4yOz9e.amZ8ZuBozLkZTpWvXjMyy', 'student', '2025-08-19 12:33:56', '2025-08-19 12:33:56'),
(299, 'sionpredestinewxd@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$qEKziy1Guug6WeByLvwQ6OLITEEhFIegTZB7h2mrpKdlqild0auIe', 'parent', '2025-08-19 12:33:56', '2025-08-19 12:33:56'),
(301, 'sionpredestizsgszne@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$r1GmJrqvQmHLbywdmYWo7uGuX5nwoRhr1OjXhdv700OpiSaghS9Me', 'parent', '2025-08-19 12:36:14', '2025-08-19 12:36:14'),
(303, 'iucyfgu@gmqil.com', NULL, NULL, NULL, 'M.', '$2b$10$1vb.T9k95BOEruIbqiUXBuUNAoGY2FfOfbGCFcTO3kaaLyEbH6R/O', 'parent', '2025-08-19 13:18:58', '2025-08-19 13:18:58'),
(305, 'sionpredestin5121e@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$ufuiPdLBI25t/bHLRbltyOeFtlKT7HizQ4bBEau2EDsytK3qPDTkm', 'parent', '2025-08-19 13:26:41', '2025-08-19 13:26:41'),
(307, 'sionpredestinhuhhie@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$B0NAwNWh7FUr3yBW9PSvw.JCsobZncYE7Rc29dfwQpXTdrv/P8BvC', 'parent', '2025-08-19 13:27:57', '2025-08-19 13:27:57'),
(308, 'sionpredhgjestine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$dq313sp0k4xh8UWhBmnOX.LBkVidTeNxn2xN0iD56WbcmWpjpFsQC', 'student', '2025-08-19 13:30:08', '2025-08-19 13:30:08'),
(309, 'sionpredestifghfne@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$WnQ0jcWCAHcclJf.lCq9rePEHQ8bJph6N6IOHwUZtrEgZIrIVfcJq', 'parent', '2025-08-19 13:30:08', '2025-08-19 13:30:08'),
(311, 'fdgf@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$PSyuwUB/yikQ12PFitkYTe3DVTSdpc7QIlKjkoEysgTd3q73ZuScC', 'parent', '2025-08-19 13:39:57', '2025-08-19 13:39:57'),
(312, 'aead@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$iJXm2CM9GHiajNCsN16vB.LYB1ZWDvvbeW1eMas27QHUCV42TT66.', 'student', '2025-08-19 14:01:47', '2025-08-19 14:01:47'),
(313, 'zyhabi@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$0WWBbVFx9UklrQbU823mGuKdJKdbFtCfhjbD8w8ZsrD4PrNysL26K', 'parent', '2025-08-19 14:01:47', '2025-08-19 14:01:47'),
(314, 'ziqehojkq@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$U4KPENawcCyXAEu.9shzw.mL8JhWtXKm8PegID1oVs1V7qqKuFypu', 'student', '2025-08-19 14:10:14', '2025-08-19 14:10:14'),
(315, 'azgferz@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$23SCrvK3C6kngX.YpcFfkOmCXhyJa8pBAIdyvXrapxCQvEHsxyp92', 'parent', '2025-08-19 14:10:14', '2025-08-19 14:10:14'),
(316, 'gegegege@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$I8Ol3CyhljAFrl44SuEx/uXIT5YEeVYLXld7cYviC3iJFoXPw89yK', 'student', '2025-08-20 10:12:58', '2025-08-20 10:12:58'),
(317, 'gegege@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$CH2Jf/JWXqjnXOa9XS9OcerfEmyn6T6u/Q4YTscjEqkB1F3bIpdqS', 'parent', '2025-08-20 10:12:58', '2025-08-20 10:12:58'),
(318, 'GBAYVE@GMAIL.COM', NULL, NULL, NULL, 'M.', '$2b$10$rYC.JQXxHEM0fdEnzqw0SuNpFH84qui/4rwo/bnxNuHImPCrZ2fwG', 'student', '2025-08-20 10:29:43', '2025-08-20 10:29:43'),
(319, 'gbaguy29@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$QRVlYaSOg0MLl6hhkhgvo.twfrgDkkmz35gAp1qogPzwBSxc5cORC', 'parent', '2025-08-20 10:29:43', '2025-08-20 10:29:43'),
(320, 'BANKAJOS@GMAIL.COM', NULL, NULL, NULL, 'M.', '$2b$10$k7n1n.TNIZ.iOczwkURzKe22ShpxSYSVYcfL7w2tW79hxKxzViuWO', 'student', '2025-08-20 10:41:44', '2025-08-20 10:41:44'),
(321, 'bankajunior@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$OZmlJbR9woHj/PF9/K8uxe27ma93NLnTzhCCYwtdbjBKfHkBPIRVO', 'parent', '2025-08-20 10:41:44', '2025-08-20 10:41:44'),
(322, 'ATTIKIGR@GMAIL.COM', NULL, NULL, NULL, 'M.', '$2b$10$p7i5O5VDsOwY4KmgpFP.a.NTLDhQMY6kJi8d0bl5y2BVh63uWzAX2', 'student', '2025-08-20 11:05:57', '2025-08-20 11:05:57'),
(323, 'attikijean@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$YMGsmSu2RUy5FJXHzLSImezsfY52XZLpqgj.TYCcw8EnYhemJh1/m', 'parent', '2025-08-20 11:05:57', '2025-08-20 11:05:57'),
(324, 'koffibernadine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$kbPBNqhz1GmWUJ/ffYaruOMu75.9kHrKnXAKVBy4trrso.Jlkd8Y6', 'student', '2025-08-21 11:54:06', '2025-08-21 11:54:06'),
(325, 'koffieliphas@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$SYQycDEdVnQ0D2WeONCSBezLUXoIJXLY7gkpfau2Ns9QILPAq3/3a', 'parent', '2025-08-21 11:54:06', '2025-08-21 11:54:06'),
(326, 'ahouamathe@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$qSa0kBD7HPyA2vAywNw1bOVNqGR3rxL57I6FXaDY1/NdyMWhYdSyK', 'student', '2025-08-21 12:10:50', '2025-08-21 12:10:50'),
(327, 'ahouajanine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$nu4ptiwzJCrl.wetc9aPN.yaO1FmCCHtJ2rVonchqklzVQs29aZC.', 'parent', '2025-08-21 12:10:50', '2025-08-21 12:10:50'),
(328, 'nguessanmathieu@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$LKvUFljHF.mPZtPIFiSkyeqhHMK2qp4ThQRkh.mBxtV.WuAtgderq', 'student', '2025-08-21 12:14:30', '2025-08-21 12:14:30'),
(329, 'nguessanserge@mail.com', NULL, NULL, NULL, 'M.', '$2b$10$1GoFdj4D9Qm34qVks2PNEeIs8MtdVxntWIKGpqhinvQmCGx4aEM9e', 'parent', '2025-08-21 12:14:30', '2025-08-21 12:14:30'),
(330, 'yagylevi@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$4RAXUIKKeEtrt8WDMkmd7e68Du9QtHgTLZX9JZJ9T4jokTsQ2JY.a', 'student', '2025-08-21 12:17:05', '2025-08-21 12:17:05'),
(331, 'yagyarthu@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$ddnMSClEfNA3OlP4klo7VeDzRh9O4.OtICfxpWdDuo3D47ax0mnZq', 'parent', '2025-08-21 12:17:05', '2025-08-21 12:17:05'),
(332, 'nguoranrebecca@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$V8IPfAhEo2w8ydUBSXsrLOgS9M7ECzJHT.m6E/rEvCQTWBoNEFvv6', 'student', '2025-08-21 12:20:16', '2025-08-21 12:20:16'),
(333, 'nguorangoerge@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$a7VVGH8PQAa1oo.ggWaFO.k2mXpyO.0qf/jdO.x2GGrby7Yu.fT1K', 'parent', '2025-08-21 12:20:16', '2025-08-21 12:20:16'),
(334, 'tiaanderson@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$jEH92aJLL0b9UU61nEUbRekXbrwTaYyWoWYfY2fJDww4B5yVS3Cou', 'student', '2025-08-21 12:22:21', '2025-08-21 12:22:21'),
(335, 'tiaemilie@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$d5d.eztTIp7cD7P8gIxcGe9wAb6HrDfQwKcZb06X0InbEpUDyrhle', 'parent', '2025-08-21 12:22:21', '2025-08-21 12:22:21'),
(336, 'amonzephirin@gmail;com', NULL, NULL, NULL, 'M.', '$2b$10$k0vakXoXsst2N1WVwthULu5WNil4jh3aHmeXshe4GORxn6LBlV8nG', 'student', '2025-08-21 12:25:42', '2025-08-21 12:25:42'),
(337, 'amonfrederic@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$0mkJgt0KO/cN49D9VOctFu.TzulWEBq1reEJ9oyH7qLANW3Ih50y6', 'parent', '2025-08-21 12:25:42', '2025-08-21 12:25:42'),
(338, 'kouamejanne@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$f5f7AcjitJ/lsT5RgzXsiOiL4Jk8YIa9328/Ks29LToedx99eT/a6', 'student', '2025-08-21 12:28:34', '2025-08-21 12:28:34'),
(339, 'kouameparfait@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$gj5F3GfpKtnyux5yWjycBuzOnsvaRDb1lYd9OwOym2S7jYU/cRPCS', 'parent', '2025-08-21 12:28:34', '2025-08-21 12:28:34'),
(340, 'tuyomarc@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$QMBytaaJ2.u8hvEVN8pjAeUOGmFKslA/1sjqPcXsAHdg81YPqvg86', 'student', '2025-08-21 12:33:02', '2025-08-21 12:33:02'),
(341, 'tuyomarline@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$sA56q0EWkaegRYn4eveCi.rkiSRm73gpNrOzzhoK.2NB9Hf/UzBJK', 'parent', '2025-08-21 12:33:02', '2025-08-21 12:33:02'),
(342, 'kappejacques@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$r/.5hgIQpgRb/bdvp0Aus.4RBykCAw/K4qPXusO4bANHp7Dyz.KgG', 'student', '2025-08-21 12:37:52', '2025-08-21 12:37:52'),
(343, 'kappegbo@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$mU2Du1zYipynUjCZLln2R.kLScq83BwqagxJE4lQBg6HO8Nwbuzxy', 'parent', '2025-08-21 12:37:52', '2025-08-21 12:37:52'),
(344, 'coulibalylamine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$mXc.7mh0DQdjNXHeyI89juxF0hTM0qLcvHcAbvGBgdvYENRhe8/Ki', 'student', '2025-08-21 12:40:37', '2025-08-21 12:40:37'),
(345, 'coulibalykadi@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$JxPOF5Hx5VAVnEcuC1QGgO75/YmeDio8N6kUYUixOfaknYQh/3bHK', 'parent', '2025-08-21 12:40:37', '2025-08-21 12:40:37'),
(346, 'konemawa@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$rxCCTb1cFJdyvNjYThzwQukKnB4qjsFPSo7OcepBYiIm4QvauA7AG', 'student', '2025-08-21 13:14:27', '2025-08-21 13:14:27'),
(347, 'koneibrahim@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$yJglKMXjmZVINVOhxWcQ8uqnd9eMgZ5gPARNLTby6gm7Y0Yf4iMdq', 'parent', '2025-08-21 13:14:27', '2025-08-21 13:14:27'),
(348, 'korechristine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$lbEWD0qwf8kQljNFEuhrROe1dlixdSt9EcImZ/v3J2yMZB4fx9qcO', 'student', '2025-08-21 13:18:08', '2025-08-21 13:18:08'),
(349, 'koreenrihette@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$jl2gCFsKYQGd15uiRSfMIOLWLztpLs5bIu9RIo3gjCxn393Llbv.i', 'parent', '2025-08-21 13:18:08', '2025-08-21 13:18:08'),
(350, 'konanjustine@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$IALt3Cp6jUTSX2sqTTZKxOCIQzyogAelpE57dFFc.YYFXWTbaLm4.', 'student', '2025-08-21 13:22:50', '2025-08-21 13:22:50'),
(351, 'konangermin@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$0iNwE8ijrBEGuUwk4ljXTu2CtOFtZm0fRGiBhyFdZgpG8.y0vR1YS', 'parent', '2025-08-21 13:22:50', '2025-08-21 13:22:50'),
(352, 'kobenaneve@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$9525.IuGHFS7PliD7p0zCubCx8NA8Pw.3XPD1pt/fqoSZMbITRSZO', 'student', '2025-08-21 13:27:47', '2025-08-21 13:27:47'),
(353, 'kobenankouao@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$jqtBcGURISeyoBlOeJwZZ.tZg19ZP7qjhUpJdWTz0vvJt2jhcnTre', 'parent', '2025-08-21 13:27:47', '2025-08-21 13:27:47'),
(354, 'lamineouattara@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$hW7jUZ0V8Mz/iaC.he/N8OLiShJCGpc6KX2mne.o7VIDr6KImk.rK', 'teacher', '2025-08-22 11:12:25', '2025-08-22 11:12:25'),
(355, 'traorekarim@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$TphNl1AfnaY55U.pfFWwR.YCsfpgYiS7gtPCYggoJIXj2f0O1hRpa', 'teacher', '2025-08-22 11:18:35', '2025-08-22 11:18:35'),
(356, 'gueujean@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$mCp3SN293SOl3R4KryxMR.w9b1x.3EEy.DLR7lE3NbtiSj8Sfy48y', 'teacher', '2025-08-22 11:21:12', '2025-08-22 11:21:12'),
(357, 'dongomaimouna@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$IvdUAzKWOD.qE10ggFnhYumW.VD0d8e4YK67vFuO4gYyPuiHwwWNG', 'teacher', '2025-08-22 11:34:07', '2025-08-22 11:34:07'),
(358, 'behanserge@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$iLvG2zjby.KNXGzQiZhGF.rUEX3mUsUE8LmhglKLVqbN/W8Sju9f6', 'teacher', '2025-08-22 11:38:43', '2025-08-22 11:38:43'),
(359, 'TAICHRIT@GMAIL.COM', 'CHRIST', 'TAI', '09184491', 'M.', '$2a$10$qkJ6M32p4JKMdCO8EDvzSO/5Y.itP9YfSqB5NdfH6SSNLr.0vGYRe', 'comptable', '2025-08-22 12:08:08', '2025-08-22 12:08:08'),
(360, 'TAIMARIE@GMAIL.COM', 'MARIE', 'TAI ', '09184491', 'Mlle.', '$2a$10$IyOw0AHOECPYDJPS.WU4xeKebhroiMV.1X6uXMfmsYsLviR6Dl0nu', 'secretary', '2025-08-22 12:09:33', '2025-08-22 12:09:33'),
(361, 'KODJOJEAN@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$doIW7qqMXlyEpZ2AsrY1vuKxq1sh8kklOHXdOwgHakZV4.USn999W', 'student', '2025-08-22 12:37:38', '2025-08-22 12:37:38'),
(362, 'KODJOSERGE@GMAIL.COM', NULL, NULL, NULL, 'M.', '$2b$10$nrBV7frGjaIDrPQtvGTK/ORL1B6Xq920CALst4qGkvOAIJMB.1KWe', 'parent', '2025-08-22 12:37:38', '2025-08-22 12:37:38'),
(363, 'ZADI@GMAIL.COM', NULL, NULL, NULL, 'M.', '$2b$10$twFlfQ5jHB4xHf7kUoW6yuMZmvzUhYboyUms.AggOjw2nGqfhY14m', 'teacher', '2025-08-22 12:44:04', '2025-08-22 12:44:04'),
(364, 'gnantihourezfqsjosue@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$q8LqQjD5eXNk0sMnPOjYMuzRew7kbilq.uE1ySIhuMVzsqEd30X/y', 'student', '2025-08-25 02:26:00', '2025-08-25 02:26:00'),
(365, 'eliseedjelodse@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$CPkTpnJ/xtgNQyMtsm7NNuXGRE4zUJ84DWsx/mn6j4buvzGWqm9uG', 'parent', '2025-08-25 02:26:00', '2025-08-25 02:26:00'),
(366, 'zoum@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$mkA2Dzy4N.1WqsFzlyVV9u55UOEDqOSBSoMwsYx9dtgEZu/4WeQTS', 'student', '2025-08-25 10:54:48', '2025-08-25 10:54:48'),
(367, 'richardattink@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$rYZpvHrKDXum3OZGLW9mSekeg/eVRqP.ubVAzY1BvCjn4cNG45Sl6', 'parent', '2025-08-25 10:54:48', '2025-08-25 10:54:48'),
(368, 'DADI@GMAIL.COM', NULL, NULL, NULL, 'M.', '$2b$10$cMnASG03fhWnGNncTt9LVuca7HjXQQWRphDASFBDqpx32VXNuOWhy', 'teacher', '2025-08-26 14:13:00', '2025-08-26 14:13:00'),
(369, 'azadf@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$go/0EniwMyW3bDJr.iStYu2Sq7wtZtcY5fOYdDMCAEIQB0smWfbVe', 'student', '2025-08-27 00:49:51', '2025-08-27 00:49:51'),
(370, 'kouo@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$PP5c3wpVavP5xcq/mwMDYeKVv3CBAiPOZ.qlSxmaNamV.XNDUTpiq', 'parent', '2025-08-27 00:49:51', '2025-08-27 00:49:51'),
(371, 'bujdvx@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$2coAuWZkeWQ1ZTdH/nVFV.7z5IDOTmgAr1RllzcJTCueM/zfRwQgS', 'student', '2025-08-27 01:50:44', '2025-08-27 01:50:44'),
(372, 'pjjbjtz@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$.W79UXQY3cAxfOhE3Svg4.D7SS6MMhMbxtKzOdIdRIJqbNVT2CUSe', 'parent', '2025-08-27 01:50:44', '2025-08-27 01:50:44'),
(373, 'livolev606@evoxury.com', NULL, NULL, NULL, 'M.', '$2b$10$VG08glQCcuRxrOjaNf2W6eocisE8vAXHeJvphAL6RcTQgY8REclk2', 'student', '2025-08-28 10:23:48', '2025-08-28 10:23:48'),
(374, 'livolev606@evoxury.com', NULL, NULL, NULL, 'M.', '$2b$10$yme4OHGCZ56lscvILFl24udE/eBJGS2kswxV7Xj60aFJ6NENoaPye', 'teacher', '2025-08-28 10:41:56', '2025-08-28 10:41:56'),
(375, 'kefenconsulting@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$/XUfuuOleSzujIdf/KJM6OJpIlf3YkX5QMeKblIZ0EYjps7wnZP5O', 'student', '2025-08-28 11:05:32', '2025-08-28 11:05:32'),
(376, 'pitchologorichar0132@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$evKD2VtgVjF88zGi2tZ/FeTXYYUSegcPxnOHRsREtsfKDQ3tX5iFy', 'parent', '2025-08-28 11:05:32', '2025-08-28 11:05:32'),
(377, 'achoumoujunior12@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$CyjMpJXGUAWCpt3yQK245.MsidgxrG2.oJnyYS9JgHgMXQ60AN45S', 'student', '2025-08-30 14:04:29', '2025-08-30 14:04:29'),
(378, 'achoumoujunior34@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$Kv5NFYjhNdH6vtr28/d6z.ZR1Kb24/5Y9SF1eVMGgJccEZfPpEYcK', 'parent', '2025-08-30 14:04:29', '2025-08-30 14:04:29'),
(379, 'attinritchy@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$7/KVRm0eOmnFNObWTYZMHeIdBhKBkUkqQis7MD3/SvFPJ/pGyydN2', 'teacher', '2025-08-30 14:11:22', '2025-08-30 14:11:22'),
(388, 'ada@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$ZvdSzgLP2CPSgqPgvlD.nesG6i8g21sfoDvA1zDPkTXM3MDhDhmiu', 'student', '2025-08-30 20:36:58', '2025-08-30 20:36:58'),
(389, 'amad@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$z7DRrOybSHI.SFzK1ocM0.5.lOjzX8XZXiMGustVxowCh3xmzXgge', 'parent', '2025-08-30 20:36:58', '2025-08-30 20:36:58'),
(390, 'hjs@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$Xn5mhv/knpMkGue67uEFC.MRZgSQh4qisESxp4nQvpY7U9FX2yEwy', 'student', '2025-08-30 21:34:20', '2025-08-30 21:34:20'),
(391, 'dallo@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$WbxaU16oRYuueDg1tDkwcuH4jj4e1y58RQnUSxLilaezNuWtk.tAi', 'parent', '2025-08-30 21:34:20', '2025-08-30 21:34:20'),
(396, 'almeida@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$dyZfsAr0WlVdPora7xgHculdBLWFiPf8j6WoURweaaSePAqmcnpMO', 'student', '2025-08-30 22:14:01', '2025-08-30 22:14:01'),
(397, 'leao@gmail.Com', NULL, NULL, NULL, 'M.', '$2b$10$9lUGDV177revqubeP4ItIOLf5pZmwLxwGT4hmiMCFnOhL4NRnPVYO', 'parent', '2025-08-30 22:14:01', '2025-08-30 22:14:01'),
(398, 'ugz@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$TtBErAsYcugKdWDPSND2ru3OWk5nWy0MNsEohKFQkEK/ezdUGeR9y', 'student', '2025-08-30 22:50:07', '2025-08-30 22:50:07'),
(399, 'uehgb@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$SMdCO/RQlDtsTh9582wGo.2dXpEiGprVb9M.JD1jkTUtqgcg7yA2a', 'parent', '2025-08-30 22:50:07', '2025-08-30 22:50:07'),
(400, 'ame@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$K/sAoQ.VwKcYJML6GMv2Eea7VdXnXR7qn4/0wzd.DDgCOMEfMSZFy', 'student', '2025-08-31 14:36:09', '2025-08-31 14:36:09'),
(401, 'amenan@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$AnQpEPdHtdB1DqwT5zBdne7EL6Db2/Z7gx5W69l.np3ZeA7tBNAKS', 'parent', '2025-08-31 14:36:09', '2025-08-31 14:36:09'),
(402, 'dev@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$tCFnkEF4Kd4endShnDyNV.qcYNtR8JH1lRkmRnrKr0pjMZh2qPYO.', 'student', '2025-08-31 15:16:46', '2025-08-31 15:16:46'),
(403, 'fouta@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$sqcyPn3oEwv0AuX19fvuJui5oquFabhlRe5DzWIcgp5JMSfffxgS.', 'parent', '2025-08-31 15:16:46', '2025-08-31 15:16:46'),
(404, 'foutiu@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$Y2qEXBHRgt/2fo0Gn.r1cuAW/FqZvX0BkaHHyxz0BJ4CqAxq3mXB2', 'student', '2025-08-31 20:12:34', '2025-08-31 20:12:34'),
(405, 'koutia@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$gk8EDQ4zFjO1VAey80BAn.npwXg8SjCXN6IJ4ddrKWnO171qUKgwK', 'parent', '2025-08-31 20:12:34', '2025-08-31 20:12:34'),
(412, 'outo@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$.wxeffKd6Sqx4el4Gk7G2uor5b5Xg9qOqwH0vIZD3B6hOtwqAzKY6', 'student', '2025-08-31 23:20:31', '2025-08-31 23:20:31'),
(413, 'iugfvsc@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$V12/SQCMnAamMFikKeRUXeZmVwqhW/xSXsuu0mx.pce3y6uchooEC', 'parent', '2025-08-31 23:20:31', '2025-08-31 23:20:31'),
(414, 'gab@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$q1SdobvRGAYlfGaUbr/yXunJkRZzyEQuF4E7QuTGglkuu2wfqocxW', 'student', '2025-09-01 00:18:58', '2025-09-01 00:18:58'),
(415, 'ble@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$4cKmHPzcQhRpzq3ZZ2EAiueSVueKHAH.opPPwI/8h.3yHCfEf9uPK', 'parent', '2025-09-01 00:18:58', '2025-09-01 00:18:58'),
(416, 'kouya@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$oHEvhpcJb5XYnZPdqSXMCuSeSYe/ZqMXXlNCQgMub5j2jY0qcaluS', 'student', '2025-09-01 01:27:46', '2025-09-01 01:27:46'),
(417, 'yves01@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$bKHVs4HN6lPzZjvvicPl7Ov4Vzr2UtR4Qn4CkG6bpoGY0KtCuPPhy', 'parent', '2025-09-01 01:27:46', '2025-09-01 01:27:46'),
(471, 'zssh@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$9AHsEco8v9E5W0LGGvhdiOsD6qhyTiaBqyIfvkRRmnMNeHUhF/Nz2', 'parent', '2025-09-01 03:09:13', '2025-09-01 03:09:13'),
(472, 'gfbjg@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$/LS5PUS9D0HeAL3zLJEKiufldmThnpss2mIDToW4ZOOqXpxMHyp6a', 'student', '2025-09-01 03:41:07', '2025-09-01 03:41:07'),
(473, 'zsg@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$aS3DAPCUqwNqLFUnV0.YGuoxBP6fVnRPaYILp3v5.u.rTcK1mSSfC', 'parent', '2025-09-01 03:41:07', '2025-09-01 03:41:07'),
(475, 'pad@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$.RuWaftaW6QHBaFG2etlaODf3fAs92EviQC/K2p8OJOLHYvIK3qSy', 'parent', '2025-09-01 09:41:20', '2025-09-01 09:41:20'),
(477, 'jeanhervedjizo431@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$5lAVUZtscWJR6zdyK3aeqei1hmAEk8mtwf8MZbr9ZLNV7uj/ViZfC', 'parent', '2025-09-01 10:06:15', '2025-09-01 10:06:15'),
(478, 'pou@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$74t/FWho7qfWzCoJQCcjYOAq9FY05GoheiGwxZg6KkQDENBkH6Wd.', 'student', '2025-09-02 12:22:28', '2025-09-02 12:22:28'),
(479, 'balde@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$7q5HI4SgLWvAcPOZ2lr5zury1x8vhJxCaOg4Mg8/h8uAKjfSd9kiq', 'parent', '2025-09-02 12:22:28', '2025-09-02 12:22:28'),
(480, 'gzge@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$fBrMGWKUeMUp/SD7lWzXiub5MMQwZpryHWFrWluabDCQC0gjjfMUC', 'student', '2025-09-02 14:53:22', '2025-09-02 14:53:22'),
(481, 'hdhdh@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$OZd8GorFnujBOS8X4F/WZOdI.K.lxehB.SN/H2cBLkZUGE/wVopay', 'parent', '2025-09-02 14:53:22', '2025-09-02 14:53:22'),
(485, 'pedia@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$cK4xwe1ZlFuckeN4dlkZLOzYWn0/N/m.DghszRVgapItdEbiiRuMm', 'parent', '2025-09-02 15:06:36', '2025-09-02 15:06:36'),
(487, 'dgdggd@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$4ASh6vuem7KFTM7uCRVYduSQoDHHLJcPZSOGC26ETDjPwnqs.dHP.', 'parent', '2025-09-02 15:34:28', '2025-09-02 15:34:28'),
(488, 'jfishg@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$HzfHa7B72symyGzI6tuTz.XGf8v952WvTaPnZXoWOEg8PMcIIV9KW', 'student', '2025-09-02 15:50:54', '2025-09-02 15:50:54'),
(489, 'kotia@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$tYdrac2ESCoyNs81mwzYYemblW8HGY1sgdu/S1A2nbANDpbJ6LvqG', 'parent', '2025-09-02 15:50:54', '2025-09-02 15:50:54'),
(491, 'jshdh@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$RpIDKn2lMP47z6azSArDCehWjVi94OEDOOkVXlXG.voU.hEROKI5u', 'parent', '2025-09-02 16:01:17', '2025-09-02 16:01:17'),
(492, 'jghsvdg@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$gyGJUYKiKp0qOY0syyKLq.mJ0/UoJ9AmADAwvf5Ho9105v1MkxblC', 'student', '2025-09-02 16:10:31', '2025-09-02 16:10:31'),
(493, 'degg@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$5N.t0QwecPY8FIxjJgCB.eSp5hPLR0EkCvCtl9Pvjj23k4iU3cqg6', 'parent', '2025-09-02 16:10:31', '2025-09-02 16:10:31'),
(495, 'ddgdgd@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$G5VMWAqwzJek7xiwla5MnOoUJz271k/OLLfr4QvjGXI7HgjqBjLxm', 'parent', '2025-09-02 16:14:38', '2025-09-02 16:14:38'),
(497, 'zgegdgmail@.com', NULL, NULL, NULL, 'M.', '$2b$10$bqR6FnZvtARTKPlwrYNZkOGWIrvSU294VOTNZwtBKGy37ANwtOiDm', 'parent', '2025-09-02 16:40:35', '2025-09-02 16:40:35'),
(498, 'gdgdg@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$7ygGfdSQgu5qpA4TFL3VDOwR39svg5K3.AEMHo/OWQ3P0KW8SdEFm', 'student', '2025-09-02 16:50:12', '2025-09-02 16:50:12'),
(499, 'dgfdgffd@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$F0AAQPFtZ9wTUr6FxVxGQORZ251V6cqeynJyNqEqheQSFLl/qdZ1a', 'parent', '2025-09-02 16:50:12', '2025-09-02 16:50:12'),
(500, 'ZSGQ@GMAIL.COM', NULL, NULL, NULL, 'M.', '$2b$10$hnfvSxMMm9aJHihzgCsRNOv7OGXe94Ksl.GwB0qQ6aHgO1V19oVuq', 'student', '2025-09-02 22:06:36', '2025-09-02 22:06:36'),
(501, 'zfsij@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$EcZrOb5BBYIgzi3DYSJkRuIUBBb7UpK/7FF9aKQNz3oD/PQ8EAuH2', 'parent', '2025-09-02 22:06:36', '2025-09-02 22:06:36'),
(502, 'djjdjdjnnvc@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$OI0hbnFaOnDnYDrNVWG18eQFcXn5XOT.4XDAHpblxKqiMTYLn2Q/m', 'student', '2025-09-02 23:20:00', '2025-09-02 23:20:00'),
(503, 'dbbdbdb@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$OjNX12L.Jz6aurGiSJxb3.cDkGNeeqaCQerYCjqJ58pbt7HUr3FHi', 'parent', '2025-09-02 23:20:00', '2025-09-02 23:20:00'),
(504, 'g', NULL, NULL, NULL, 'M.', '$2b$10$3JBnxJf6d6hgSfCZ2rith.gS8voPBSY5Llw1iQlaLD6dCL1hjhZhK', 'student', '2025-09-06 22:54:15', '2025-09-06 22:54:15'),
(505, 'amma@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$3hgyc3HyCkbsmEVpZ7ut0ucVhDdCNM2v2g7q7fVVfz3sI8Jm5P3/W', 'parent', '2025-09-06 22:54:15', '2025-09-06 22:54:15'),
(506, 'angekoua@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$1aQHPCN8eoVmSmUJ8ZMNC.f99AnbkFT1LyjAGAdsa8zP7mtXbvEVa', 'student', '2025-09-17 10:14:57', '2025-09-17 10:14:57'),
(507, 'kouanorbert@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$NdwlQEJJZ397VGRO1bvOaeFHPufTGdeOufhF4xFeUmgq5b9RJyYZ.', 'parent', '2025-09-17 10:14:57', '2025-09-17 10:14:57'),
(508, 'hehrh@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$lHuMJu3.rkiiVHFCq67qz.Tj2bWx.Orcq3N.Zvxgr74q6dABIaRlS', 'student', '2025-09-17 12:49:00', '2025-09-17 12:49:00'),
(509, 'tchutchari@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$cVgw.nSupux2EG1WHNGJyOBIN8UNgFvRq1KeGeKL/hPF8vxfRi1ZK', 'parent', '2025-09-17 12:49:00', '2025-09-17 12:49:00'),
(511, 'ihndx@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$4yE7/efPa7xcOccROikUject14r9QF1/jH/VOrozWdW0lyewDCCC6', 'parent', '2025-09-26 17:55:49', '2025-09-26 17:55:49'),
(512, 'jkdhd@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$lLR9U4.NCoO5.VPZ9GdVsubk/5FtdZLE47IwMhoyB6tTF3D7oV1Qm', 'student', '2025-09-26 18:04:47', '2025-09-26 18:04:47'),
(513, 'fswhis@gmail.com', NULL, NULL, NULL, 'M.', '$2b$10$4wuTZbcDuTFf6iJ.tZObY.rdDnMbp6jMmyl1OKCOSWLHjPk3vZpyK', 'parent', '2025-09-26 18:04:47', '2025-09-26 18:04:47');

-- --------------------------------------------------------

--
-- Structure de la table `user_notifications`
--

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

INSERT INTO `user_notifications` (`id`, `user_id`, `notification_id`, `is_read`, `read_at`) VALUES
(35, 77, 17, 0, NULL),
(36, 77, 18, 0, NULL),
(37, 88, 19, 0, NULL),
(38, 88, 20, 0, NULL),
(39, 88, 21, 0, NULL),
(40, 88, 22, 0, NULL),
(41, 88, 23, 0, NULL),
(42, 88, 24, 0, NULL),
(43, 88, 25, 0, NULL),
(44, 90, 26, 1, '2025-07-06 22:43:02'),
(45, 90, 27, 0, NULL),
(46, 88, 28, 0, NULL),
(47, 90, 29, 0, NULL),
(48, 90, 30, 0, NULL),
(49, 90, 31, 0, NULL),
(50, 90, 32, 1, '2025-07-06 22:56:47'),
(51, 90, 33, 1, '2025-07-06 22:44:15'),
(52, 90, 34, 1, '2025-07-06 22:44:09'),
(53, 90, 35, 1, '2025-07-06 22:44:03'),
(54, 90, 36, 1, '2025-07-06 22:43:57'),
(55, 90, 37, 1, '2025-07-06 22:43:50'),
(56, 90, 38, 1, '2025-07-06 22:43:45'),
(57, 90, 39, 1, '2025-07-06 22:43:39'),
(58, 90, 40, 1, '2025-07-06 22:43:34'),
(59, 90, 41, 1, '2025-07-06 22:43:28'),
(60, 90, 42, 1, '2025-07-06 22:43:23'),
(61, 90, 43, 1, '2025-07-06 22:42:53'),
(62, 90, 44, 0, NULL),
(63, 90, 45, 0, NULL),
(64, 90, 46, 0, NULL),
(65, 90, 47, 0, NULL),
(66, 108, 48, 1, '2025-07-11 13:23:07'),
(75, 107, 49, 1, '2025-07-16 21:27:02'),
(76, 77, 50, 0, NULL),
(77, 77, 51, 0, NULL),
(78, 77, 52, 0, NULL),
(79, 77, 53, 0, NULL),
(80, 77, 54, 0, NULL),
(81, 77, 55, 0, NULL),
(82, 77, 56, 0, NULL),
(83, 77, 57, 0, NULL),
(84, 77, 58, 0, NULL),
(85, 77, 59, 0, NULL),
(86, 1, 60, 0, NULL),
(88, 77, 60, 0, NULL),
(90, 81, 60, 0, NULL),
(91, 82, 60, 0, NULL),
(92, 83, 60, 0, NULL),
(94, 85, 60, 0, NULL),
(95, 86, 60, 0, NULL),
(96, 88, 60, 0, NULL),
(98, 90, 60, 0, NULL),
(100, 96, 60, 0, NULL),
(102, 98, 60, 0, NULL),
(104, 100, 60, 0, NULL),
(106, 102, 60, 0, NULL),
(108, 104, 60, 0, NULL),
(110, 106, 60, 0, NULL),
(111, 107, 60, 0, NULL),
(112, 108, 60, 0, NULL),
(113, 109, 60, 0, NULL),
(114, 110, 60, 0, NULL),
(116, 116, 60, 0, NULL),
(118, 118, 60, 0, NULL),
(120, 120, 60, 0, NULL),
(122, 122, 60, 0, NULL),
(124, 124, 60, 0, NULL),
(126, 126, 60, 0, NULL),
(128, 128, 60, 0, NULL),
(130, 130, 60, 0, NULL),
(132, 132, 60, 1, '2025-07-25 09:55:16'),
(134, 134, 60, 0, NULL),
(136, 136, 60, 0, NULL),
(146, 90, 64, 0, NULL),
(147, 90, 66, 0, NULL),
(148, 90, 65, 0, NULL),
(149, 90, 67, 0, NULL),
(150, 90, 68, 0, NULL),
(151, 90, 69, 0, NULL),
(152, 173, 70, 1, '2025-08-13 14:37:10'),
(153, 197, 71, 0, NULL),
(154, 191, 72, 0, NULL),
(155, 173, 73, 1, '2025-08-13 14:37:10'),
(156, 197, 74, 0, NULL),
(157, 173, 75, 1, '2025-08-13 14:37:10'),
(158, 197, 76, 0, NULL),
(159, 191, 77, 0, NULL),
(160, 173, 78, 1, '2025-08-13 14:37:10'),
(161, 191, 79, 0, NULL),
(162, 197, 80, 0, NULL),
(163, 173, 81, 1, '2025-08-13 14:37:10'),
(164, 173, 82, 1, '2025-08-13 14:37:10'),
(165, 107, 83, 0, NULL),
(166, 172, 83, 1, '2025-09-07 20:11:33'),
(167, 190, 83, 1, '2025-09-11 09:03:33'),
(168, 196, 83, 0, NULL),
(169, 202, 83, 0, NULL),
(170, 204, 83, 0, NULL),
(171, 206, 83, 0, NULL),
(172, 207, 83, 0, NULL),
(173, 210, 83, 0, NULL),
(174, 214, 83, 0, NULL),
(175, 216, 83, 0, NULL),
(176, 220, 83, 0, NULL),
(177, 230, 83, 0, NULL),
(0, 172, 0, 0, NULL),
(0, 173, 0, 1, '2025-08-15 12:37:22'),
(0, 172, 84, 1, '2025-09-07 20:11:29'),
(0, 173, 84, 1, '2025-09-29 09:14:03'),
(0, 172, 85, 1, '2025-09-07 20:11:31'),
(0, 173, 85, 1, '2025-09-29 09:14:03'),
(0, 173, 86, 1, '2025-09-29 09:12:00'),
(0, 192, 87, 0, NULL),
(0, 212, 87, 0, NULL),
(0, 222, 87, 0, NULL),
(0, 107, 87, 0, NULL),
(0, 247, 87, 0, NULL),
(0, 250, 87, 0, NULL),
(0, 267, 87, 0, NULL),
(0, 288, 87, 0, NULL),
(0, 174, 88, 0, NULL),
(0, 314, 88, 0, NULL),
(0, 318, 88, 0, NULL),
(0, 320, 88, 0, NULL),
(0, 322, 88, 0, NULL),
(0, 324, 88, 0, NULL),
(0, 326, 88, 0, NULL),
(0, 328, 88, 0, NULL),
(0, 330, 88, 0, NULL),
(0, 332, 88, 0, NULL),
(0, 334, 88, 1, '2025-08-22 22:03:58'),
(0, 336, 88, 0, NULL),
(0, 338, 88, 0, NULL),
(0, 340, 88, 0, NULL),
(0, 342, 88, 0, NULL),
(0, 344, 88, 0, NULL),
(0, 346, 88, 0, NULL),
(0, 348, 88, 0, NULL),
(0, 350, 88, 0, NULL),
(0, 352, 88, 1, '2025-09-11 09:20:24'),
(0, 329, 91, 0, NULL),
(0, 341, 92, 0, NULL),
(0, 319, 89, 0, NULL),
(0, 339, 93, 0, NULL),
(0, 325, 90, 0, NULL),
(0, 351, 94, 0, NULL),
(0, 353, 99, 0, NULL),
(0, 341, 95, 0, NULL),
(0, 347, 98, 0, NULL),
(0, 337, 97, 0, NULL),
(0, 351, 96, 0, NULL),
(0, 321, 102, 0, NULL),
(0, 315, 100, 0, NULL),
(0, 319, 101, 0, NULL),
(0, 325, 103, 0, NULL),
(0, 327, 104, 0, NULL),
(0, 107, 105, 0, NULL),
(0, 172, 105, 0, NULL),
(0, 190, 105, 0, NULL),
(0, 196, 105, 0, NULL),
(0, 202, 105, 0, NULL),
(0, 204, 105, 0, NULL),
(0, 206, 105, 0, NULL),
(0, 207, 105, 0, NULL),
(0, 210, 105, 0, NULL),
(0, 214, 105, 0, NULL),
(0, 216, 105, 0, NULL),
(0, 220, 105, 0, NULL),
(0, 230, 105, 0, NULL),
(0, 361, 105, 0, NULL),
(0, 364, 105, 0, NULL),
(0, 375, 106, 0, NULL),
(0, 1, 107, 0, NULL),
(0, 77, 107, 0, NULL),
(0, 81, 107, 0, NULL),
(0, 82, 107, 0, NULL),
(0, 83, 107, 0, NULL),
(0, 85, 107, 0, NULL),
(0, 86, 107, 0, NULL),
(0, 88, 107, 0, NULL),
(0, 90, 107, 0, NULL),
(0, 96, 107, 0, NULL),
(0, 98, 107, 0, NULL),
(0, 100, 107, 0, NULL),
(0, 102, 107, 0, NULL),
(0, 104, 107, 0, NULL),
(0, 106, 107, 0, NULL),
(0, 107, 107, 0, NULL),
(0, 108, 107, 0, NULL),
(0, 109, 107, 0, NULL),
(0, 110, 107, 0, NULL),
(0, 116, 107, 0, NULL),
(0, 118, 107, 0, NULL),
(0, 120, 107, 0, NULL),
(0, 122, 107, 0, NULL),
(0, 124, 107, 0, NULL),
(0, 126, 107, 0, NULL),
(0, 128, 107, 0, NULL),
(0, 130, 107, 0, NULL),
(0, 132, 107, 0, NULL),
(0, 134, 107, 0, NULL),
(0, 136, 107, 0, NULL),
(0, 138, 107, 0, NULL),
(0, 139, 107, 0, NULL),
(0, 141, 107, 0, NULL),
(0, 143, 107, 0, NULL),
(0, 145, 107, 0, NULL),
(0, 147, 107, 0, NULL),
(0, 149, 107, 0, NULL),
(0, 151, 107, 0, NULL),
(0, 153, 107, 0, NULL),
(0, 159, 107, 0, NULL),
(0, 164, 107, 0, NULL),
(0, 165, 107, 0, NULL),
(0, 167, 107, 0, NULL),
(0, 169, 107, 0, NULL),
(0, 171, 107, 0, NULL),
(0, 172, 107, 1, '2025-09-07 20:11:26'),
(0, 173, 107, 1, '2025-09-29 09:14:03'),
(0, 174, 107, 0, NULL),
(0, 175, 107, 0, NULL),
(0, 177, 107, 0, NULL),
(0, 178, 107, 0, NULL),
(0, 179, 107, 0, NULL),
(0, 180, 107, 0, NULL),
(0, 181, 107, 0, NULL),
(0, 182, 107, 0, NULL),
(0, 183, 107, 0, NULL),
(0, 184, 107, 0, NULL),
(0, 185, 107, 0, NULL),
(0, 186, 107, 0, NULL),
(0, 187, 107, 0, NULL),
(0, 188, 107, 0, NULL),
(0, 189, 107, 0, NULL),
(0, 190, 107, 1, '2025-09-11 09:03:31'),
(0, 191, 107, 0, NULL),
(0, 192, 107, 0, NULL),
(0, 193, 107, 0, NULL),
(0, 194, 107, 0, NULL),
(0, 195, 107, 0, NULL),
(0, 196, 107, 0, NULL),
(0, 197, 107, 0, NULL),
(0, 198, 107, 0, NULL),
(0, 199, 107, 0, NULL),
(0, 200, 107, 0, NULL),
(0, 201, 107, 0, NULL),
(0, 202, 107, 0, NULL),
(0, 203, 107, 0, NULL),
(0, 205, 107, 0, NULL),
(0, 206, 107, 0, NULL),
(0, 207, 107, 0, NULL),
(0, 208, 107, 0, NULL),
(0, 210, 107, 0, NULL),
(0, 211, 107, 0, NULL),
(0, 212, 107, 0, NULL),
(0, 213, 107, 0, NULL),
(0, 215, 107, 0, NULL),
(0, 217, 107, 0, NULL),
(0, 218, 107, 0, NULL),
(0, 219, 107, 0, NULL),
(0, 220, 107, 0, NULL),
(0, 221, 107, 0, NULL),
(0, 222, 107, 0, NULL),
(0, 223, 107, 0, NULL),
(0, 224, 107, 0, NULL),
(0, 225, 107, 0, NULL),
(0, 226, 107, 0, NULL),
(0, 227, 107, 0, NULL),
(0, 228, 107, 0, NULL),
(0, 229, 107, 0, NULL),
(0, 230, 107, 0, NULL),
(0, 231, 107, 0, NULL),
(0, 235, 107, 0, NULL),
(0, 236, 107, 0, NULL),
(0, 247, 107, 0, NULL),
(0, 248, 107, 0, NULL),
(0, 250, 107, 0, NULL),
(0, 251, 107, 0, NULL),
(0, 252, 107, 0, NULL),
(0, 253, 107, 0, NULL),
(0, 254, 107, 0, NULL),
(0, 255, 107, 0, NULL),
(0, 256, 107, 0, NULL),
(0, 257, 107, 0, NULL),
(0, 258, 107, 0, NULL),
(0, 259, 107, 0, NULL),
(0, 260, 107, 0, NULL),
(0, 261, 107, 0, NULL),
(0, 262, 107, 0, NULL),
(0, 263, 107, 0, NULL),
(0, 264, 107, 0, NULL),
(0, 265, 107, 0, NULL),
(0, 267, 107, 0, NULL),
(0, 268, 107, 0, NULL),
(0, 270, 107, 0, NULL),
(0, 271, 107, 0, NULL),
(0, 272, 107, 0, NULL),
(0, 273, 107, 0, NULL),
(0, 274, 107, 0, NULL),
(0, 275, 107, 0, NULL),
(0, 276, 107, 0, NULL),
(0, 277, 107, 0, NULL),
(0, 282, 107, 0, NULL),
(0, 283, 107, 0, NULL),
(0, 288, 107, 0, NULL),
(0, 289, 107, 0, NULL),
(0, 290, 107, 0, NULL),
(0, 291, 107, 0, NULL),
(0, 292, 107, 0, NULL),
(0, 293, 107, 0, NULL),
(0, 295, 107, 0, NULL),
(0, 296, 107, 0, NULL),
(0, 297, 107, 0, NULL),
(0, 298, 107, 0, NULL),
(0, 299, 107, 0, NULL),
(0, 301, 107, 0, NULL),
(0, 303, 107, 0, NULL),
(0, 305, 107, 0, NULL),
(0, 307, 107, 0, NULL),
(0, 308, 107, 0, NULL),
(0, 309, 107, 0, NULL),
(0, 311, 107, 0, NULL),
(0, 312, 107, 0, NULL),
(0, 313, 107, 0, NULL),
(0, 314, 107, 0, NULL),
(0, 315, 107, 0, NULL),
(0, 316, 107, 0, NULL),
(0, 317, 107, 0, NULL),
(0, 318, 107, 0, NULL),
(0, 319, 107, 0, NULL),
(0, 320, 107, 0, NULL),
(0, 321, 107, 0, NULL),
(0, 322, 107, 0, NULL),
(0, 323, 107, 0, NULL),
(0, 324, 107, 0, NULL),
(0, 325, 107, 0, NULL),
(0, 326, 107, 0, NULL),
(0, 327, 107, 0, NULL),
(0, 328, 107, 0, NULL),
(0, 329, 107, 0, NULL),
(0, 330, 107, 0, NULL),
(0, 331, 107, 0, NULL),
(0, 332, 107, 0, NULL),
(0, 333, 107, 0, NULL),
(0, 334, 107, 0, NULL),
(0, 335, 107, 0, NULL),
(0, 336, 107, 0, NULL),
(0, 337, 107, 0, NULL),
(0, 338, 107, 0, NULL),
(0, 339, 107, 0, NULL),
(0, 340, 107, 0, NULL),
(0, 341, 107, 0, NULL),
(0, 342, 107, 0, NULL),
(0, 343, 107, 0, NULL),
(0, 344, 107, 0, NULL),
(0, 345, 107, 0, NULL),
(0, 346, 107, 0, NULL),
(0, 347, 107, 0, NULL),
(0, 348, 107, 0, NULL),
(0, 349, 107, 0, NULL),
(0, 350, 107, 0, NULL),
(0, 351, 107, 0, NULL),
(0, 352, 107, 0, NULL),
(0, 353, 107, 0, NULL),
(0, 354, 107, 0, NULL),
(0, 355, 107, 0, NULL),
(0, 356, 107, 0, NULL),
(0, 357, 107, 0, NULL),
(0, 358, 107, 0, NULL),
(0, 361, 107, 0, NULL),
(0, 362, 107, 0, NULL),
(0, 363, 107, 0, NULL),
(0, 364, 107, 0, NULL),
(0, 365, 107, 0, NULL),
(0, 366, 107, 0, NULL),
(0, 367, 107, 0, NULL),
(0, 368, 107, 0, NULL),
(0, 369, 107, 0, NULL),
(0, 370, 107, 0, NULL),
(0, 371, 107, 0, NULL),
(0, 372, 107, 0, NULL),
(0, 373, 107, 0, NULL),
(0, 374, 107, 0, NULL),
(0, 375, 107, 0, NULL),
(0, 376, 107, 0, NULL),
(0, 377, 107, 0, NULL),
(0, 378, 107, 0, NULL),
(0, 379, 107, 0, NULL),
(0, 388, 107, 0, NULL),
(0, 389, 107, 0, NULL),
(0, 390, 107, 0, NULL),
(0, 391, 107, 0, NULL),
(0, 396, 107, 0, NULL),
(0, 397, 107, 0, NULL),
(0, 398, 107, 0, NULL),
(0, 399, 107, 0, NULL),
(0, 400, 107, 0, NULL),
(0, 401, 107, 0, NULL),
(0, 402, 107, 0, NULL),
(0, 403, 107, 0, NULL),
(0, 404, 107, 0, NULL),
(0, 405, 107, 0, NULL),
(0, 412, 107, 0, NULL),
(0, 413, 107, 0, NULL),
(0, 414, 107, 0, NULL),
(0, 415, 107, 0, NULL),
(0, 416, 107, 0, NULL),
(0, 417, 107, 0, NULL),
(0, 470, 107, 0, NULL),
(0, 471, 107, 0, NULL),
(0, 472, 107, 0, NULL),
(0, 473, 107, 0, NULL),
(0, 475, 107, 0, NULL),
(0, 476, 107, 0, NULL),
(0, 477, 107, 0, NULL),
(0, 399, 108, 0, NULL);

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_payment_result`
-- (Voir ci-dessous la vue réelle)
--
CREATE TABLE `v_payment_result` (
`status` varchar(7)
,`payment_id` int(11)
,`minimum_required` decimal(10,2)
,`surplus_applied` decimal(11,2)
,`total_tuition` decimal(10,2)
,`remaining_tuition` decimal(11,2)
);

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_process_inscription_payment`
-- (Voir ci-dessous la vue réelle)
--
CREATE TABLE `v_process_inscription_payment` (
`payment_id` int(11)
,`student_id` int(11)
,`amount` decimal(10,2)
,`payment_type` enum('tuition','registration','other')
,`school_year` varchar(20)
,`minimum_required` decimal(10,2)
,`total_tuition` decimal(10,2)
,`installment_amount` decimal(11,2)
,`surplus_amount` decimal(11,2)
);

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_process_versement_payment`
-- (Voir ci-dessous la vue réelle)
--
CREATE TABLE `v_process_versement_payment` (
`payment_id` int(11)
,`student_id` int(11)
,`amount` decimal(10,2)
,`payment_type` enum('tuition','registration','other')
,`school_year` varchar(20)
,`minimum_required` decimal(10,2)
,`total_tuition` decimal(10,2)
,`installment_amount` decimal(11,2)
);

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_student_payment_calculated`
-- (Voir ci-dessous la vue réelle)
--
CREATE TABLE `v_student_payment_calculated` (
`student_id` int(11)
,`student_name` varchar(201)
,`class_name` varchar(100)
,`level_name` varchar(100)
,`student_status` tinyint(1)
,`minimum_required` decimal(10,2)
,`total_tuition` decimal(10,2)
,`installment_amount` decimal(11,2)
);

-- --------------------------------------------------------

--
-- Doublure de structure pour la vue `v_student_payment_info`
-- (Voir ci-dessous la vue réelle)
--
CREATE TABLE `v_student_payment_info` (
`student_id` int(11)
,`student_name` varchar(201)
,`class_name` varchar(100)
,`level_name` varchar(100)
,`student_status` tinyint(1)
,`registration_fee_assigned` decimal(10,2)
,`registration_fee_non_assigned` decimal(10,2)
,`amount` decimal(10,2)
,`amount_non_assigned` decimal(10,2)
);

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
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT pour la table `annex_fee_payments`
--
ALTER TABLE `annex_fee_payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `annex_fee_refunds`
--
ALTER TABLE `annex_fee_refunds`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `annex_fee_types`
--
ALTER TABLE `annex_fee_types`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT pour la table `check_payments`
--
ALTER TABLE `check_payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=62;

--
-- AUTO_INCREMENT pour la table `classes`
--
ALTER TABLE `classes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT pour la table `class_subjects`
--
ALTER TABLE `class_subjects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT pour la table `enrollments`
--
ALTER TABLE `enrollments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=249;

--
-- AUTO_INCREMENT pour la table `french_sub_subjects`
--
ALTER TABLE `french_sub_subjects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT pour la table `grades`
--
ALTER TABLE `grades`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=991;

--
-- AUTO_INCREMENT pour la table `installments`
--
ALTER TABLE `installments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=130;

--
-- AUTO_INCREMENT pour la table `installment_payments`
--
ALTER TABLE `installment_payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=269;

--
-- AUTO_INCREMENT pour la table `levels`
--
ALTER TABLE `levels`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT pour la table `level_installments`
--
ALTER TABLE `level_installments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=64;

--
-- AUTO_INCREMENT pour la table `notifications`
--
ALTER TABLE `notifications`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=109;

--
-- AUTO_INCREMENT pour la table `payments`
--
ALTER TABLE `payments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=824;

--
-- AUTO_INCREMENT pour la table `payment_discounts`
--
ALTER TABLE `payment_discounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=483;

--
-- AUTO_INCREMENT pour la table `push_subscriptions`
--
ALTER TABLE `push_subscriptions`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT pour la table `rooms`
--
ALTER TABLE `rooms`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=46;

--
-- AUTO_INCREMENT pour la table `schedules`
--
ALTER TABLE `schedules`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=170;

--
-- AUTO_INCREMENT pour la table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=186;

--
-- AUTO_INCREMENT pour la table `student_assignments`
--
ALTER TABLE `student_assignments`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=161;

--
-- AUTO_INCREMENT pour la table `student_discounts`
--
ALTER TABLE `student_discounts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=80;

--
-- AUTO_INCREMENT pour la table `student_installment_balances`
--
ALTER TABLE `student_installment_balances`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9983;

--
-- AUTO_INCREMENT pour la table `subjects`
--
ALTER TABLE `subjects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- AUTO_INCREMENT pour la table `teachers`
--
ALTER TABLE `teachers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT pour la table `teacher_subjects`
--
ALTER TABLE `teacher_subjects`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=71;

--
-- AUTO_INCREMENT pour la table `trimesters`
--
ALTER TABLE `trimesters`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=514;

-- --------------------------------------------------------

--
-- Structure de la vue `installment_summary`
--
DROP TABLE IF EXISTS `installment_summary`;

CREATE ALGORITHM=UNDEFINED DEFINER=`isegroup`@`localhost` SQL SECURITY DEFINER VIEW `installment_summary`  AS SELECT `i`.`id` AS `installment_id`, `i`.`class_id` AS `class_id`, `i`.`payment_type` AS `payment_type`, `i`.`installment_number` AS `installment_number`, `i`.`amount` AS `installment_amount`, `i`.`due_date` AS `due_date`, `i`.`percentage` AS `percentage`, `sib`.`student_id` AS `student_id`, `sib`.`total_amount` AS `total_amount`, `sib`.`amount_paid` AS `amount_paid`, `sib`.`balance` AS `balance`, `sib`.`is_overdue` AS `is_overdue`, `sib`.`last_payment_date` AS `last_payment_date`, `sib`.`school_year` AS `school_year`, `c`.`name` AS `class_name`, concat(`st`.`first_name`,' ',`st`.`last_name`) AS `student_name`, `st`.`registration_number` AS `registration_number` FROM (((`installments` `i` join `student_installment_balances` `sib` on(`i`.`id` = `sib`.`installment_id`)) join `classes` `c` on(`i`.`class_id` = `c`.`id`)) join `students` `st` on(`sib`.`student_id` = `st`.`id`)) ORDER BY `i`.`class_id` ASC, `i`.`installment_number` ASC, `st`.`first_name` ASC, `st`.`last_name` ASC ;

-- --------------------------------------------------------

--
-- Structure de la vue `v_payment_result`
--
DROP TABLE IF EXISTS `v_payment_result`;

CREATE ALGORITHM=UNDEFINED DEFINER=`isegroup`@`localhost` SQL SECURITY DEFINER VIEW `v_payment_result`  AS SELECT 'SUCCESS' AS `status`, `p`.`id` AS `payment_id`, `vpi`.`minimum_required` AS `minimum_required`, CASE WHEN `p`.`amount` >= `vpi`.`minimum_required` THEN `p`.`amount`- `vpi`.`minimum_required` ELSE 0 END AS `surplus_applied`, `vpi`.`total_tuition` AS `total_tuition`, `vpi`.`installment_amount` AS `remaining_tuition` FROM (`payments` `p` join `v_student_payment_calculated` `vpi` on(`p`.`student_id` = `vpi`.`student_id`)) ;

-- --------------------------------------------------------

--
-- Structure de la vue `v_process_inscription_payment`
--
DROP TABLE IF EXISTS `v_process_inscription_payment`;

CREATE ALGORITHM=UNDEFINED DEFINER=`isegroup`@`localhost` SQL SECURITY DEFINER VIEW `v_process_inscription_payment`  AS SELECT `p`.`id` AS `payment_id`, `p`.`student_id` AS `student_id`, `p`.`amount` AS `amount`, `p`.`payment_type` AS `payment_type`, `p`.`school_year` AS `school_year`, `vpi`.`minimum_required` AS `minimum_required`, `vpi`.`total_tuition` AS `total_tuition`, `vpi`.`installment_amount` AS `installment_amount`, CASE WHEN `p`.`amount` >= `vpi`.`minimum_required` THEN `p`.`amount`- `vpi`.`minimum_required` ELSE 0 END AS `surplus_amount` FROM (`payments` `p` join `v_student_payment_calculated` `vpi` on(`p`.`student_id` = `vpi`.`student_id`)) WHERE `p`.`payment_type` in ('inscription','finalisation','reinscription') ;

-- --------------------------------------------------------

--
-- Structure de la vue `v_process_versement_payment`
--
DROP TABLE IF EXISTS `v_process_versement_payment`;

CREATE ALGORITHM=UNDEFINED DEFINER=`isegroup`@`localhost` SQL SECURITY DEFINER VIEW `v_process_versement_payment`  AS SELECT `p`.`id` AS `payment_id`, `p`.`student_id` AS `student_id`, `p`.`amount` AS `amount`, `p`.`payment_type` AS `payment_type`, `p`.`school_year` AS `school_year`, `vpi`.`minimum_required` AS `minimum_required`, `vpi`.`total_tuition` AS `total_tuition`, `vpi`.`installment_amount` AS `installment_amount` FROM (`payments` `p` join `v_student_payment_calculated` `vpi` on(`p`.`student_id` = `vpi`.`student_id`)) WHERE `p`.`payment_type` = 'versement' ;

-- --------------------------------------------------------

--
-- Structure de la vue `v_student_payment_calculated`
--
DROP TABLE IF EXISTS `v_student_payment_calculated`;

CREATE ALGORITHM=UNDEFINED DEFINER=`isegroup`@`localhost` SQL SECURITY DEFINER VIEW `v_student_payment_calculated`  AS SELECT `v_student_payment_info`.`student_id` AS `student_id`, `v_student_payment_info`.`student_name` AS `student_name`, `v_student_payment_info`.`class_name` AS `class_name`, `v_student_payment_info`.`level_name` AS `level_name`, `v_student_payment_info`.`student_status` AS `student_status`, CASE `minimum_required` ELSE `v_student_payment_info`.`registration_fee_non_assigned` AS `end` END FROM `v_student_payment_info` ;

-- --------------------------------------------------------

--
-- Structure de la vue `v_student_payment_info`
--
DROP TABLE IF EXISTS `v_student_payment_info`;

CREATE ALGORITHM=UNDEFINED DEFINER=`isegroup`@`localhost` SQL SECURITY DEFINER VIEW `v_student_payment_info`  AS SELECT `s`.`id` AS `student_id`, concat(`s`.`first_name`,' ',`s`.`last_name`) AS `student_name`, `c`.`name` AS `class_name`, `l`.`display_name` AS `level_name`, `sa`.`is_assigned` AS `student_status`, `l`.`registration_fee_assigned` AS `registration_fee_assigned`, `l`.`registration_fee_non_assigned` AS `registration_fee_non_assigned`, `l`.`amount` AS `amount`, `l`.`amount_non_assigned` AS `amount_non_assigned` FROM ((((`students` `s` join `enrollments` `e` on(`s`.`id` = `e`.`student_id`)) join `classes` `c` on(`e`.`class_id` = `c`.`id`)) join `levels` `l` on(`c`.`level_id` = `l`.`id`)) join `student_assignments` `sa` on(`s`.`id` = `sa`.`student_id` and `sa`.`school_year` = `e`.`school_year`)) WHERE `e`.`status` = 'active' ;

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
