-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1
-- Thời gian đã tạo: Th10 04, 2025 lúc 03:50 PM
-- Phiên bản máy phục vụ: 10.4.32-MariaDB
-- Phiên bản PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `quiz_math`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `quiz`
--

CREATE TABLE `quiz` (
  `quiz_id` int(11) NOT NULL,
  `question` text NOT NULL,
  `options` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL CHECK (json_valid(`options`)),
  `answer` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Đang đổ dữ liệu cho bảng `quiz`
--

INSERT INTO `quiz` (`quiz_id`, `question`, `options`, `answer`) VALUES
(1, 'Chu vi hình vuông có cạnh là 5cm là bao nhiêu?', '[\"15cm\", \"20cm\", \"25cm\", \"10cm\"]', '20cm'),
(2, 'Diện tích hình vuông có cạnh 6cm là bao nhiêu?', '[\"12cm²\", \"24cm²\", \"36cm²\", \"18cm²\"]', '36cm²'),
(3, 'Chu vi hình chữ nhật có chiều dài 8cm và chiều rộng 4cm là bao nhiêu?', '[\"24cm\", \"32cm\", \"12cm\", \"20cm\"]', '24cm'),
(4, 'Diện tích hình chữ nhật có chiều dài 7cm và chiều rộng 3cm là bao nhiêu?', '[\"10cm²\", \"21cm²\", \"14cm²\", \"28cm²\"]', '21cm²'),
(5, 'Một hình tam giác có đáy 10cm và chiều cao 6cm, diện tích là bao nhiêu?', '[\"30cm²\", \"60cm²\", \"15cm²\", \"40cm²\"]', '30cm²'),
(6, 'Tổng của 125 và 275 là bao nhiêu?', '[\"300\", \"400\", \"500\", \"450\"]', '400'),
(7, 'Hiệu của 600 và 275 là bao nhiêu?', '[\"325\", \"350\", \"300\", \"375\"]', '325'),
(8, 'Tích của 12 và 8 là bao nhiêu?', '[\"96\", \"84\", \"108\", \"88\"]', '96'),
(9, 'Thương của 56 chia cho 7 là bao nhiêu?', '[\"6\", \"7\", \"8\", \"9\"]', '8'),
(10, 'Số liền sau của 999 là số nào?', '[\"1000\", \"998\", \"1001\", \"9999\"]', '1000'),
(11, 'Số liền trước của 250 là số nào?', '[\"249\", \"251\", \"240\", \"260\"]', '249'),
(12, 'Một giờ có bao nhiêu phút?', '[\"30\", \"60\", \"90\", \"120\"]', '60'),
(13, 'Một ngày có bao nhiêu giờ?', '[\"12\", \"24\", \"48\", \"60\"]', '24'),
(14, 'Một mét bằng bao nhiêu centimet?', '[\"10\", \"100\", \"1000\", \"10000\"]', '100'),
(15, 'Nửa của 80 là bao nhiêu?', '[\"30\", \"40\", \"50\", \"60\"]', '40'),
(16, 'Một tá bút chì có bao nhiêu chiếc bút?', '[\"10\", \"12\", \"20\", \"24\"]', '12'),
(17, 'Số nào lớn nhất trong các số sau: 345, 354, 435, 453?', '[\"345\", \"354\", \"435\", \"453\"]', '453'),
(18, 'Tổng của các chữ số trong số 345 là bao nhiêu?', '[\"10\", \"11\", \"12\", \"13\"]', '12'),
(19, 'Một nửa giờ bằng bao nhiêu phút?', '[\"10\", \"15\", \"30\", \"45\"]', '30');

--
-- Chỉ mục cho các bảng đã đổ
--

--
-- Chỉ mục cho bảng `quiz`
--
ALTER TABLE `quiz`
  ADD PRIMARY KEY (`quiz_id`);

--
-- AUTO_INCREMENT cho các bảng đã đổ
--

--
-- AUTO_INCREMENT cho bảng `quiz`
--
ALTER TABLE `quiz`
  MODIFY `quiz_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
