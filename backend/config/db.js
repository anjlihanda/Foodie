
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline");
require("dotenv").config();

const User = require("./models/user");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function changePassword() {
  try {
    const password = await new Promise((resolve) => {
      rl.question("Enter your new admin password: ", resolve);
    });

    if (password.length < 12) {
      console.log("Password must be at least 12 characters.");
      return;
    }

    await mongoose.connect(process.env.MONGO_URI);

    const hashedPassword = await bcrypt.hash(password, 12);

    const result = await User.updateOne(
      {
        _id: "6adf3f8248e7d4f3dcba7f93",
        email: "anjlihanda959@gmail.com",
        role: "restaurantAdmin",
      },
      {
        $set: { password: hashedPassword },
        $inc: { tokenVersion: 1 },
      }
    );

    if (result.matchedCount === 0) {
      console.log("Admin account not found. No changes made.");
    } else {
      console.log("Admin password updated successfully!");
      console.log("Old login sessions will expire after backend deployment.");
    }
  } catch (error) {
    console.log("Error:", error.message);
  } finally {
    await mongoose.disconnect();
    rl.close();
  }
}

changePassword();
