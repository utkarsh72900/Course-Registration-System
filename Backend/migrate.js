const path = require('path');
const mysql = require('mysql2/promise');

require('dotenv').config({ path: path.join(__dirname, '.env') });

async function migrate() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    });

    try {
        const [programColumns] = await connection.query(
            "SHOW COLUMNS FROM courses LIKE 'program'"
        );

        if (programColumns.length === 0) {
            await connection.query(
                "ALTER TABLE courses ADD COLUMN program VARCHAR(100) NOT NULL DEFAULT 'General'"
            );
        }

        await connection.query(
            "UPDATE courses SET program = 'Computer Science' WHERE code LIKE 'CS%'"
        );
        await connection.query(
            "UPDATE courses SET program = 'Mathematics' WHERE code LIKE 'MATH%'"
        );
        await connection.query(
            "UPDATE courses SET program = 'Physics' WHERE code LIKE 'PHY%'"
        );
        await connection.query(
            "UPDATE courses SET program = 'English' WHERE code LIKE 'ENG%'"
        );

        await connection.query(
            `INSERT IGNORE INTO courses (code, name, instructor, credits, schedule, program) VALUES
            ('CS210', 'Database Management Systems', 'Dr. Sanjay Sen', 3, 'Mon/Wed 12:00 PM', 'Computer Science'),
            ('CS220', 'Operating Systems', 'Prof. Anil Mehta', 4, 'Tue/Thu 1:00 PM', 'Computer Science'),
            ('CS330', 'Computer Networks', 'Dr. Vikram Nair', 3, 'Wed/Fri 10:00 AM', 'Computer Science'),
            ('MATH201', 'Linear Algebra', 'Dr. Aditi Kapoor', 3, 'Tue/Thu 9:00 AM', 'Mathematics'),
            ('MATH220', 'Discrete Mathematics', 'Prof. K. Srinivasa Rao', 3, 'Mon/Wed 2:00 PM', 'Mathematics'),
            ('MATH301', 'Probability and Statistics', 'Dr. Devendra Verma', 4, 'Tue/Thu 11:00 AM', 'Mathematics'),
            ('MATH330', 'Differential Equations', 'Prof. Harpal Singh', 3, 'Fri 12:00 PM', 'Mathematics'),
            ('ENG201', 'British Literature', 'Prof. Meenakshi Sundaram', 3, 'Mon/Wed 10:30 AM', 'English'),
            ('ENG220', 'Creative Writing', 'Dr. Vikram Seth', 3, 'Tue 3:00 PM', 'English'),
            ('ENG250', 'Academic Writing and Research', 'Prof. Shashi Tharoor', 3, 'Thu 1:00 PM', 'English'),
            ('ENG310', 'Modern Poetry', 'Dr. Arundhati Roy', 3, 'Wed/Fri 9:30 AM', 'English'),
            ('PHY201', 'Classical Mechanics', 'Prof. Rajesh Kumar', 4, 'Tue/Thu 12:00 PM', 'Physics'),
            ('PHY220', 'Electricity and Magnetism', 'Dr. C.V. Raman', 4, 'Mon/Wed 3:00 PM', 'Physics'),
            ('PHY301', 'Quantum Physics', 'Prof. Ashoke Sen', 3, 'Fri 10:00 AM', 'Physics'),
            ('PHY330', 'Thermodynamics', 'Dr. G. Patel', 3, 'Tue/Thu 2:30 PM', 'Physics')`
        );

        const [programs] = await connection.query(
            'SELECT program, COUNT(*) AS count FROM courses GROUP BY program ORDER BY program'
        );
        console.table(programs);
        console.log('Migration completed successfully.');
    } finally {
        await connection.end();
    }
}

migrate().catch((error) => {
    console.error('Migration failed:', error.message);
    process.exit(1);
});
