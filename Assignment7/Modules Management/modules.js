const { db } = require("./config/db");

// 1. Get all modules
async function getAllModules() {
  const [rows] = await db.execute("SELECT * FROM modules");

  return rows;
}

// 2. Get module by ID
async function getModuleById(moduleId) {
  const [rows] = await db.execute("SELECT * FROM modules WHERE module_id = ?", [
    moduleId,
  ]);

  return rows.length > 0 ? rows[0] : null;
}

// 3. Get modules by course ID
async function getModulesByCourse(courseId) {
  const [rows] = await db.execute("SELECT * FROM modules WHERE course_id = ?", [
    courseId,
  ]);

  return rows;
}

// 4. Create a new module
async function createModule(courseId, moduleName, description, plannedHours) {
  const [result] = await db.execute(
    `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`,
    [courseId, moduleName, description, plannedHours],
  );

  return result.insertId;
}

// 5. Update module details
async function updateModule(moduleId, moduleName, description, plannedHours) {
  const [result] = await db.execute(
    `UPDATE modules
         SET module_name = ?,
             description = ?,
             planned_hours = ?
         WHERE module_id = ?`,
    [moduleName, description, plannedHours, moduleId],
  );

  return result.affectedRows;
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
  const [result] = await db.execute(
    "UPDATE modules SET status = ? WHERE module_id = ?",
    [status, moduleId],
  );

  return result.affectedRows;
}

// 7. Delete module
async function deleteModule(moduleId) {
  const [result] = await db.execute("DELETE FROM modules WHERE module_id = ?", [
    moduleId,
  ]);

  return result.affectedRows;
}

module.exports = {
  getAllModules,
  getModuleById,
  getModulesByCourse,
  createModule,
  updateModule,
  updateModuleStatus,
  deleteModule,
};
