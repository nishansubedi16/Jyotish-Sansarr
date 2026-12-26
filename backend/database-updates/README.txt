ASK AN ASTROLOGER DATABASE SETUP

1. Export/backup your current Jyotish Sansar database in phpMyAdmin.
2. Select the existing Jyotish Sansar database.
3. Open the Import tab and import 2026-12-09-create-questions-table.sql (or open SQL and paste its contents).
4. This script creates only the new questions table. It does not alter existing users, appointments, roles, approval status, or booking records.

Profile photo fields already use the existing users.profilePhoto LONGTEXT column in this project. Confirm that column exists before using profile photo uploads. If it does not, back up first and add it separately with: ALTER TABLE users ADD COLUMN profilePhoto LONGTEXT NULL;
