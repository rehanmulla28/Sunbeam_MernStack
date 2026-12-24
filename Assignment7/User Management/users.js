const { db } = require("./config/db");

// 1. Get all users
async function getAllUsers() {
  const [rows] = await db.execute("SELECT * FROM users");

  return rows;
}

// 2. Get user by ID
async function getUserById(userId) {
  const [rows] = await db.execute("SELECT * FROM users WHERE user_id = ?", [
    userId,
  ]);

  return rows.length > 0 ? rows[0] : null;
}

// 3. Get user by email
async function getUserByEmail(email) {
  const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [
    email,
  ]);

  return rows.length > 0 ? rows[0] : null;
}

// 4. Create a new user
async function createUser(name, email, password, phone, designation, role) {
  const [result] = await db.execute(
    `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`,
    [name, email, password, phone, designation, role],
  );

  return result.insertId;
}

// 5. Update user details
async function updateUser(userId, name, phone, designation) {
  const [result] = await db.execute(
    `UPDATE users
         SET name = ?, phone = ?, designation = ?
         WHERE user_id = ?`,
    [name, phone, designation, userId],
  );

  return result.affectedRows;
}

// 6. Update user status
async function updateUserStatus(userId, status) {
  const [result] = await db.execute(
    "UPDATE users SET status = ? WHERE user_id = ?",
    [status, userId],
  );

  return result.affectedRows;
}

// 7. Delete user
async function deleteUser(userId) {
  const [result] = await db.execute("DELETE FROM users WHERE user_id = ?", [
    userId,
  ]);

  return result.affectedRows;
}

module.exports = {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  updateUserStatus,
  deleteUser,
};
