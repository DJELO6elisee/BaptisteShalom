-- phpMyAdmin SQL Dump
-- version 5.2.2
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Aug 24, 2025 at 08:15 PM
-- Server version: 10.11.13-MariaDB-cll-lve
-- PHP Version: 8.4.10

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `isegroup_gestionscolaire`
--

-- --------------------------------------------------------

--
-- Table structure for table `student_installment_balances`
--

CREATE TABLE `student_installment_balances` (
  `id` int(11) NOT NULL,
  `student_id` int(11) NOT NULL,
  `installment_id` int(11) NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `amount_paid` decimal(10,2) NOT NULL DEFAULT 0.00,
  `balance` decimal(10,2) NOT NULL DEFAULT 0.00,
  `is_overdue` tinyint(1) NOT NULL DEFAULT 0,
  `last_payment_date` timestamp NULL DEFAULT NULL,
  `school_year` varchar(20) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `student_installment_balances`
--

INSERT INTO `student_installment_balances` (`id`, `student_id`, `installment_id`, `total_amount`, `amount_paid`, `balance`, `is_overdue`, `last_payment_date`, `school_year`, `created_at`, `updated_at`) VALUES
(19, 50, 25, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-08-24 19:13:49', '2025-08-24 19:13:49'),
(20, 50, 26, 60000.00, 0.00, 60000.00, 0, NULL, '2024-2025', '2025-08-24 19:13:49', '2025-08-24 19:13:49'),
(21, 50, 27, 40000.00, 0.00, 40000.00, 0, NULL, '2024-2025', '2025-08-24 19:13:49', '2025-08-24 19:13:49'),
(22, 50, 28, 50000.00, 0.00, 50000.00, 0, NULL, '2024-2025', '2025-08-24 19:13:49', '2025-08-24 19:13:49'),
(23, 50, 29, 20000.00, 20000.00, 0.00, 0, '2025-08-24 19:13:49', '2024-2025', '2025-08-24 19:13:49', '2025-08-24 19:13:49'),
(24, 50, 30, 80000.00, 0.00, 80000.00, 0, NULL, '2024-2025', '2025-08-24 19:13:49', '2025-08-24 19:13:49');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `student_installment_balances`
--
ALTER TABLE `student_installment_balances`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_student_installment` (`student_id`,`installment_id`,`school_year`),
  ADD KEY `installment_id` (`installment_id`),
  ADD KEY `school_year` (`school_year`),
  ADD KEY `is_overdue` (`is_overdue`),
  ADD KEY `idx_student_balances_overdue` (`is_overdue`,`school_year`),
  ADD KEY `idx_student_balances_student` (`student_id`,`school_year`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `student_installment_balances`
--
ALTER TABLE `student_installment_balances`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `student_installment_balances`
--
ALTER TABLE `student_installment_balances`
  ADD CONSTRAINT `student_installment_balances_ibfk_1` FOREIGN KEY (`student_id`) REFERENCES `students` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `student_installment_balances_ibfk_2` FOREIGN KEY (`installment_id`) REFERENCES `installments` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;