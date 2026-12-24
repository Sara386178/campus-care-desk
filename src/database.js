const mysql = require('mysql2/promise');

const host = process.env.DB_HOST || '127.0.0.1';
if (!['127.0.0.1', 'localhost', '::1'].includes(host)) {
  throw new Error('Database host must be local. Configure DB_HOST=127.0.0.1.');
}
const pool = mysql.createPool({
  host,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'care_app',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'campus_care',
  waitForConnections: true,
  connectionLimit: 8,
  charset: 'utf8mb4',
  timezone: 'Z',
  decimalNumbers: true
});

async function initializeDatabase() {
  await pool.query(`CREATE TABLE IF NOT EXISTS complaints (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    reference_code CHAR(10) NOT NULL UNIQUE,
    student_name VARCHAR(80) NOT NULL,
    student_email VARCHAR(120) NOT NULL,
    category VARCHAR(60) NOT NULL,
    location VARCHAR(120) NOT NULL DEFAULT '',
    priority ENUM('Low','Normal','Urgent') NOT NULL DEFAULT 'Normal',
    title VARCHAR(120) NOT NULL,
    description VARCHAR(1500) NOT NULL,
    status ENUM('Received','In review','Referred','Waiting on student','Resolved','Closed') NOT NULL DEFAULT 'Received',
    resolution_note VARCHAR(500) NULL,
    assigned_team VARCHAR(100) NULL,
    consent_at TIMESTAMP NULL DEFAULT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_complaints_status_created (status, created_at),
    INDEX idx_complaints_category (category)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`);

  // Upgrade older local installations without deleting student submissions.
  await pool.query("ALTER TABLE complaints MODIFY category VARCHAR(60) NOT NULL, MODIFY status VARCHAR(40) NOT NULL DEFAULT 'Received', MODIFY location VARCHAR(120) NOT NULL DEFAULT ''");
  const [columns] = await pool.query('SHOW COLUMNS FROM complaints');
  const names = new Set(columns.map(column => column.Field));
  if (!names.has('assigned_team')) await pool.query('ALTER TABLE complaints ADD COLUMN assigned_team VARCHAR(100) NULL AFTER resolution_note');
  if (!names.has('consent_at')) await pool.query('ALTER TABLE complaints ADD COLUMN consent_at TIMESTAMP NULL DEFAULT NULL AFTER assigned_team');
  await pool.query("UPDATE complaints SET status=CASE status WHEN 'Submitted' THEN 'Received' WHEN 'In progress' THEN 'In review' ELSE status END");
  await pool.query("ALTER TABLE complaints MODIFY status ENUM('Received','In review','Referred','Waiting on student','Resolved','Closed') NOT NULL DEFAULT 'Received'");
  await pool.query(`CREATE TABLE IF NOT EXISTS case_notes (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
    complaint_id BIGINT UNSIGNED NOT NULL,
    note VARCHAR(1000) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_case_notes_complaint (complaint_id, created_at),
    CONSTRAINT fk_case_notes_complaint FOREIGN KEY (complaint_id) REFERENCES complaints(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`);
}
module.exports = { pool, initializeDatabase };
