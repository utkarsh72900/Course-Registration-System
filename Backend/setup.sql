CREATE DATABASE IF NOT EXISTS crs_db;
USE crs_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    instructor VARCHAR(255) NOT NULL,
    credits INT NOT NULL,
    schedule VARCHAR(255) NOT NULL,
    program VARCHAR(100) NOT NULL DEFAULT 'General'
);

CREATE TABLE IF NOT EXISTS user_courses (
    user_id INT NOT NULL,
    course_id INT NOT NULL,
    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, course_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
);

-- Insert some dummy courses if not exist
INSERT IGNORE INTO courses (code, name, instructor, credits, schedule, program) VALUES
('CS101', 'Introduction to Programming', 'Dr. Amit Sharma', 3, 'Mon/Wed 9:00 AM', 'Computer Science'),
('CS201', 'Data Structures', 'Dr. Rajesh Patel', 4, 'Tue/Thu 10:30 AM', 'Computer Science'),
('CS210', 'Database Management Systems', 'Dr. Sanjay Sen', 3, 'Mon/Wed 12:00 PM', 'Computer Science'),
('CS220', 'Operating Systems', 'Prof. Anil Mehta', 4, 'Tue/Thu 1:00 PM', 'Computer Science'),
('CS330', 'Computer Networks', 'Dr. Vikram Nair', 3, 'Wed/Fri 10:00 AM', 'Computer Science'),
('MATH101', 'Calculus I', 'Prof. Suresh Iyer', 4, 'Mon/Wed/Fri 11:00 AM', 'Mathematics'),
('MATH201', 'Linear Algebra', 'Dr. Aditi Kapoor', 3, 'Tue/Thu 9:00 AM', 'Mathematics'),
('MATH220', 'Discrete Mathematics', 'Prof. K. Srinivasa Rao', 3, 'Mon/Wed 2:00 PM', 'Mathematics'),
('MATH301', 'Probability and Statistics', 'Dr. Devendra Verma', 4, 'Tue/Thu 11:00 AM', 'Mathematics'),
('MATH330', 'Differential Equations', 'Prof. Harpal Singh', 3, 'Fri 12:00 PM', 'Mathematics'),
('ENG101', 'English Composition', 'Dr. Priya Sharma', 3, 'Tue/Thu 2:00 PM', 'English'),
('ENG201', 'British Literature', 'Prof. Meenakshi Sundaram', 3, 'Mon/Wed 10:30 AM', 'English'),
('ENG220', 'Creative Writing', 'Dr. Vikram Seth', 3, 'Tue 3:00 PM', 'English'),
('ENG250', 'Academic Writing and Research', 'Prof. Shashi Tharoor', 3, 'Thu 1:00 PM', 'English'),
('ENG310', 'Modern Poetry', 'Dr. Arundhati Roy', 3, 'Wed/Fri 9:30 AM', 'English'),
('PHY101', 'Physics I', 'Dr. Sandip Trivedi', 4, 'Mon/Wed 1:00 PM', 'Physics'),
('PHY201', 'Classical Mechanics', 'Prof. Rajesh Kumar', 4, 'Tue/Thu 12:00 PM', 'Physics'),
('PHY220', 'Electricity and Magnetism', 'Dr. C.V. Raman', 4, 'Mon/Wed 3:00 PM', 'Physics'),
('PHY301', 'Quantum Physics', 'Prof. Ashoke Sen', 3, 'Fri 10:00 AM', 'Physics'),
('PHY330', 'Thermodynamics', 'Dr. G. Patel', 3, 'Tue/Thu 2:30 PM', 'Physics'),
('CS301', 'Web Development', 'Prof. Deepak Phatak', 3, 'Fri 9:00 AM', 'Computer Science');
