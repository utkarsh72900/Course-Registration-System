USE crs_db;
ALTER TABLE courses ADD COLUMN IF NOT EXISTS program VARCHAR(100) NOT NULL DEFAULT 'General';
UPDATE courses SET program = 'Computer Science' WHERE code LIKE 'CS%';
UPDATE courses SET program = 'Mathematics' WHERE code LIKE 'MATH%';
UPDATE courses SET program = 'Physics' WHERE code LIKE 'PHY%';
UPDATE courses SET program = 'English' WHERE code LIKE 'ENG%';
