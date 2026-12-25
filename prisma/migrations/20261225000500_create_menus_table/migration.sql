CREATE TABLE `menus` (
  `id` INTEGER NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL,
  `category` VARCHAR(30) NOT NULL,
  `price` DECIMAL(10, 2) NOT NULL,
  `spicyLevel` INTEGER NOT NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO `menus` (`id`, `name`, `category`, `price`, `spicyLevel`) VALUES
(1, 'ข้าวกะเพราไก่', 'อาหารจานเดียว', 65.00, 3), (2, 'ข้าวผัดหมู', 'อาหารจานเดียว', 60.00, 0),
(3, 'ต้มยำกุ้ง', 'แกง', 150.00, 4), (4, 'ผัดไทยกุ้งสด', 'เส้น', 90.00, 1),
(5, 'ส้มตำไทย', 'สลัด', 55.00, 2), (6, 'แกงเขียวหวานไก่', 'แกง', 100.00, 3),
(7, 'ผัดซีอิ๊ว', 'เส้น', 65.00, 0), (8, 'ยำวุ้นเส้น', 'ยำ', 80.00, 2),
(9, 'ข้าวมันไก่', 'อาหารจานเดียว', 60.00, 0), (10, 'แกงพะแนงหมู', 'แกง', 95.00, 4);
