
const { db } = require("./config/db");

// 1. Get all courses
async function getAllCourses() {
    const [rows] = await db.execute(
        "SELECT * FROM courses"
    );

    return rows;
}

// 2. Get course by ID
async function getCourseById(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE course_id = ?",
        [courseId]
    );

    return rows.length > 0 ? rows[0] : null;
}

// 3. Create a new course
async function createCourse(
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours
) {
    const [result] = await db.execute(
        `INSERT INTO courses
        (course_name, description, start_date, end_date,
         total_planned_hours)
         VALUES (?, ?, ?, ?, ?)`,
        [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        ]
    );

    return result.insertId;
}

// 4. Update course details
async function updateCourse(
    courseId,
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours
) {
    const [result] = await db.execute(
        `UPDATE courses
         SET course_name = ?,
             description = ?,
             start_date = ?,
             end_date = ?,
             total_planned_hours = ?
         WHERE course_id = ?`,
        [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours,
            courseId
        ]
    );

    return result.affectedRows;
}

// 5. Update course status
async function updateCourseStatus(courseId, status) {
    const [result] = await db.execute(
        "UPDATE courses SET status = ? WHERE course_id = ?",
        [status, courseId]
    );

    return result.affectedRows;
}

// 6. Delete course
async function deleteCourse(courseId) {
    const [result] = await db.execute(
        "DELETE FROM courses WHERE course_id = ?",
        [courseId]
    );

    return result.affectedRows;
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE status = ?",
        [status]
    );

    return rows;
}

module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
};
