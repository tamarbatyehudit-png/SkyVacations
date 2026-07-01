-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: mysql:3306
-- Generation Time: Jun 30, 2026 at 06:46 PM
-- Server version: 8.0.46
-- PHP Version: 8.3.31

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `vacations_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `likes`
--

CREATE TABLE `likes` (
  `user_id` int NOT NULL,
  `vacation_id` int NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `likes`
--

INSERT INTO `likes` (`user_id`, `vacation_id`) VALUES
(5, 1),
(5, 2);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int NOT NULL,
  `first_name` varchar(50) NOT NULL,
  `last_name` varchar(250) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','admin') NOT NULL DEFAULT 'user'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `first_name`, `last_name`, `email`, `password`, `role`) VALUES
(1, 'Admin', 'User', 'admin@admin.com', '$2b$10$9T3iCDaQnxdNrO3L6zbszunz5URR8rZ.QJsnmxNSlP7cm68KcgyK.', 'admin'),
(2, 'Tamar', 'Bat Yehudit', 'tamar@example.com', '$2b$10$UZLTaTS/XtTrRCw8vF1Ya.T4dsYrI0wQpvkQGQ6R2m8BmFydZwarS', 'admin'),
(3, 'any', 'anyone', 'test@test.com', '$2b$10$0TXAGFQ9U4GhRN0B4sBhm.IDVI3mpEg4fjM2FR8M.GyvurNBC2sEi', 'user'),
(4, 'any', 'anyone', 'test1@test.com', '$2b$10$7w8oaVKDTa96YuOY6tgNPOCqIdNPAvHmG0n/cC1mJC8TO90HfG8tG', 'user'),
(5, 'any', 'anyone', 'test3@test.com', '$2b$10$lBsA14SEin8vE4K45xVRd.OPlI9OyhBAnKoKDaQqB8jZgPYqV7VdS', 'user'),
(6, 'Ray', 'Bradbury', 'ray@bradbury.com', '$2b$10$lWpd5i//qZ3khlJk9oI2h.2XkT0LK.husu1T0UdttnUZ1Hhgu0Rry', 'user');

-- --------------------------------------------------------

--
-- Table structure for table `vacations`
--

CREATE TABLE `vacations` (
  `id` int NOT NULL,
  `destination` varchar(100) NOT NULL,
  `description` text NOT NULL,
  `start_date` date NOT NULL,
  `end_date` date NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `image_filename` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Dumping data for table `vacations`
--

INSERT INTO `vacations` (`id`, `destination`, `description`, `start_date`, `end_date`, `price`, `image_filename`) VALUES
(1, 'Jaipur, India', 'Discover palaces, colorful bazaars, and rich Rajasthani culture in the Pink City.', '2026-07-08', '2026-07-15', 1849.00, 'jaipur.jpg'),
(2, 'Bali, Indonesia', 'Enjoy tropical beaches, lush rice terraces, temples, and peaceful island retreats.', '2026-07-20', '2026-07-28', 2190.00, 'bali.jpg'),
(3, 'Kandy, Sri Lanka', 'Experience green hills, sacred temples, tea country, and serene lakeside scenery.', '2026-08-03', '2026-08-10', 1695.00, 'kandy.jpg'),
(4, 'Hanga Roa, Easter Island, Chile', 'Visit the remote island famous for its moai statues, volcanic landscapes, and Polynesian heritage.', '2026-08-18', '2026-08-26', 2890.00, 'hanga-roa.jpg'),
(5, 'Cusco, Peru', 'Explore Incan history, mountain views, local markets, and the gateway to Machu Picchu.', '2026-09-05', '2026-09-13', 2390.00, 'cusco.jpg'),
(6, 'Reykjavik, Iceland', 'Discover geothermal wonders, dramatic landscapes, waterfalls, and Nordic city charm.', '2026-09-20', '2026-09-27', 2640.00, 'reykjavik.jpg'),
(7, 'Kyoto, Japan', 'Wander through shrines, bamboo groves, traditional streets, and seasonal beauty.', '2026-10-04', '2026-10-11', 2480.00, 'kyoto.jpg'),
(8, 'Marrakesh, Morocco', 'Enjoy bustling souks, stunning riads, vibrant colors, and unforgettable flavors.', '2026-10-16', '2026-10-23', 1780.00, 'marrakesh.jpg'),
(9, 'Santorini, Greece', 'Relax with sea views, whitewashed villages, sunsets, and charming island paths.', '2026-11-02', '2026-11-09', 2260.00, 'santorini.jpg'),
(10, 'Petra, Jordan', 'See ancient rock-cut architecture, desert landscapes, and one of the world’s great archaeological sites.', '2026-11-15', '2026-11-22', 1995.00, 'petra.jpg'),
(11, 'Lisbon, Portugal', 'Ride historic trams, enjoy ocean air, tiled streets, and lively neighborhoods.', '2026-12-01', '2026-12-08', 1725.00, 'lisbon.jpg'),
(12, 'Queenstown, New Zealand', 'Take in alpine scenery, lake views, and adventure-filled days in a stunning setting.', '2026-12-14', '2026-12-22', 3090.00, 'queenstown.jpg');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `likes`
--
ALTER TABLE `likes`
  ADD PRIMARY KEY (`user_id`,`vacation_id`),
  ADD KEY `vacation_id` (`vacation_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `vacations`
--
ALTER TABLE `vacations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `vacations`
--
ALTER TABLE `vacations`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `likes`
--
ALTER TABLE `likes`
  ADD CONSTRAINT `likes_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `likes_ibfk_2` FOREIGN KEY (`vacation_id`) REFERENCES `vacations` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
