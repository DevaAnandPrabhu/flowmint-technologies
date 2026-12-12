
const bcrypt = require("bcryptjs");
const db = require("./config/db");

const createAdmin = async () => {
  try {
    const username = "admin";
    const email ="admin@flowmint.com";
    const password = "Deva&12345";

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Check whether admin already exists
    const [existingAdmin] = await db.execute(
      "SELECT id FROM admins WHERE email = ?",
      [email]
    );

    if (existingAdmin.length > 0) {
      console.log("Admin account already exists.");
      return;
    }

    // Insert admin account
    await db.execute(
      "INSERT INTO admins (username, email, password) VALUES (?, ?, ?)",
      [username, email, hashedPassword]
    );

    console.log("Admin account created successfully!");

  } catch (error) {
    console.error("Admin creation error:", error);
  } finally {
    await db.end();
  }
};

createAdmin();
