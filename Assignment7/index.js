const { db, testConnection } = require("./config/db");

const users = require("./users");
const courses = require("./courses");
const modules = require("./modules");

async function main() {
  try {
    await testConnection();

    console.log("\n========== USERS MANAGEMENT ==========\n");

    // Create user
    const userId = await users.createUser(
      "Rehan Mulla",
      "rehan@example.com",
      "test123",
      "9876543210",
      "Student",
      "user",
    );

    console.log("New User ID:", userId);

    // Get all users
    console.log("\nAll Users:");
    console.log(await users.getAllUsers());

    // Get user by ID
    console.log("\nUser By ID:");
    console.log(await users.getUserById(userId));

    // Get user by email
    console.log("\nUser By Email:");
    console.log(await users.getUserByEmail("rehan@example.com"));

    // Update user
    console.log("\nUpdate User:");
    console.log(
      await users.updateUser(
        userId,
        "Rehan Mulla Updated",
        "9876543211",
        "Developer",
      ),
    );

    // Update user status
    console.log("\nUpdate User Status:");
    console.log(await users.updateUserStatus(userId, "inactive"));

    console.log("\n========== COURSES MANAGEMENT ==========\n");

    // Create course
    const courseId = await courses.createCourse(
      "MERN Stack Development",
      "Full Stack Web Development Course",
      "2026-12-01",
      "2027-03-31",
      120,
    );

    console.log("New Course ID:", courseId);

    // Get all courses
    console.log("\nAll Courses:");
    console.log(await courses.getAllCourses());

    // Get course by ID
    console.log("\nCourse By ID:");
    console.log(await courses.getCourseById(courseId));

    // Update course
    console.log("\nUpdate Course:");
    console.log(
      await courses.updateCourse(
        courseId,
        "Advanced MERN Stack",
        "Advanced Full Stack Development",
        "2026-12-01",
        "2027-04-30",
        150,
      ),
    );

    // Update course status
    console.log("\nUpdate Course Status:");
    console.log(await courses.updateCourseStatus(courseId, "active"));

    // Get courses by status
    console.log("\nCourses By Status:");
    console.log(await courses.getCoursesByStatus("active"));

    console.log("\n========== MODULES MANAGEMENT ==========\n");

    // Create module
    const moduleId = await modules.createModule(
      courseId,
      "Node.js",
      "Introduction to Node.js",
      20,
    );

    console.log("New Module ID:", moduleId);

    // Get all modules
    console.log("\nAll Modules:");
    console.log(await modules.getAllModules());

    // Get module by ID
    console.log("\nModule By ID:");
    console.log(await modules.getModuleById(moduleId));

    // Get modules by course
    console.log("\nModules By Course:");
    console.log(await modules.getModulesByCourse(courseId));

    // Update module
    console.log("\nUpdate Module:");
    console.log(
      await modules.updateModule(
        moduleId,
        "Advanced Node.js",
        "Advanced Node.js Concepts",
        30,
      ),
    );

    // Update module status
    console.log("\nUpdate Module Status:");
    console.log(await modules.updateModuleStatus(moduleId, "active"));

    // Delete module
    console.log("\nDelete Module:");
    console.log(await modules.deleteModule(moduleId));

    // Delete course
    console.log("\nDelete Course:");
    console.log(await courses.deleteCourse(courseId));

    // Delete user
    console.log("\nDelete User:");
    console.log(await users.deleteUser(userId));

    console.log("\nAll 21 database functions tested successfully!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await db.end();
  }
}

main();
