-- Run this file while connected as a MySQL administrator.
-- Change the example password here and in .env before using this project.
CREATE DATABASE IF NOT EXISTS books_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'books_dev'@'127.0.0.1'
  IDENTIFIED BY 'local_dev_pass';

GRANT ALL PRIVILEGES ON books_db.* TO 'books_dev'@'127.0.0.1';
GRANT ALL PRIVILEGES ON `prisma_migrate_shadow_db%`.* TO 'books_dev'@'127.0.0.1';
