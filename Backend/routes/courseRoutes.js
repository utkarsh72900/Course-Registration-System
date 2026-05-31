const express = require('express');
const router = express.Router();
const db = require('../config/db');
const auth = require('../middleware/authMiddleware');

// @route   GET /api/courses
// @desc    Get all available courses
router.get('/', async (req, res) => {
    try {
        const { program } = req.query;
        let query = 'SELECT * FROM courses';
        let queryParams = [];

        if (program && program !== 'All') {
            query += ' WHERE program = ?';
            queryParams.push(program);
        }

        const [courses] = await db.query(query, queryParams);
        res.json(courses);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   POST /api/courses/register
// @desc    Register courses for logged-in user
router.post('/register', auth, async (req, res) => {
    try {
        const userId = req.user.id;
        const { courseIds } = req.body;

        if (!courseIds || !Array.isArray(courseIds) || courseIds.length === 0) {
            return res.status(400).json({ message: 'No courses provided' });
        }

        const uniqueCourseIds = [...new Set(courseIds.map(Number))].filter(Number.isInteger);
        if (uniqueCourseIds.length !== courseIds.length) {
            return res.status(400).json({ message: 'Course IDs must be valid numbers' });
        }

        const [existingRegistrations] = await db.query(
            'SELECT course_id FROM user_courses WHERE user_id = ? LIMIT 1',
            [userId]
        );
        if (existingRegistrations.length > 0) {
            return res.status(409).json({ message: 'You are already registered. Registration is allowed only one time.' });
        }

        // Insert ignore or insert them
        const values = uniqueCourseIds.map(courseId => [userId, courseId]);

        await db.query('INSERT IGNORE INTO user_courses (user_id, course_id) VALUES ?', [values]);

        const [registeredCourses] = await db.query(
            `SELECT c.* FROM courses c
             JOIN user_courses uc ON c.id = uc.course_id
             WHERE uc.user_id = ?
             ORDER BY c.code`,
            [userId]
        );

        res.status(200).json({
            message: 'Successfully registered for courses',
            courses: registeredCourses
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/courses/my-courses
// @desc    Get user's registered courses
router.get('/my-courses', auth, async (req, res) => {
    try {
        const userId = req.user.id;
        const [courses] = await db.query(
            `SELECT c.* FROM courses c 
             JOIN user_courses uc ON c.id = uc.course_id 
             WHERE uc.user_id = ?`, 
            [userId]
        );
        res.json(courses);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
