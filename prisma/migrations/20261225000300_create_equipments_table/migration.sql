CREATE TABLE `equipments` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `category` VARCHAR(30) NOT NULL,
  `pricePerDay` DECIMAL(10, 2) NOT NULL,
  `stock` INTEGER NOT NULL DEFAULT 0,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `equipments` (`id`, `name`, `category`, `pricePerDay`, `stock`) VALUES
(1, 'กล้อง DSLR', 'กล้อง', 350.00, 3), (2, 'ขาตั้งกล้อง', 'อุปกรณ์ถ่ายภาพ', 80.00, 5),
(3, 'ไมโครโฟนไร้สาย', 'เสียง', 150.00, 4), (4, 'โปรเจกเตอร์', 'ภาพและเสียง', 500.00, 2),
(5, 'สาย HDMI', 'อุปกรณ์เสริม', 30.00, 8), (6, 'โน้ตบุ๊ก', 'คอมพิวเตอร์', 600.00, 2),
(7, 'ลำโพงพกพา', 'เสียง', 120.00, 3), (8, 'ไฟ LED', 'อุปกรณ์ถ่ายภาพ', 100.00, 4),
(9, 'เมาส์ไร้สาย', 'คอมพิวเตอร์', 40.00, 6), (10, 'เว็บแคม', 'คอมพิวเตอร์', 90.00, 0);
