require('dotenv').config();
const readline = require('readline');
const bcrypt = require('bcryptjs');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askQuestion(query) {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

async function createAdmin() {
  try {
    const { connectToDatabase } = await import('../utils/mongodb.js');
    const UserModule = await import('../models/User.js');
    const User = UserModule.default;

    await connectToDatabase();
    console.log('Connected to database.');

    const email = await askQuestion('Enter admin email: ');
    const password = await askQuestion('Enter admin password: ');
    const fullName = await askQuestion('Enter admin full name: ');

    const hashedPassword = await bcrypt.hash(password, 12);

    const admin = new User({
      email,
      password: hashedPassword,
      fullName,
      role: 'admin',
    });

    await admin.save();
    console.log('Admin user created successfully!');
  } catch (error) {
    console.error('Error creating admin:', error.message);
  } finally {
    rl.close();
    process.exit(0);
  }
}

createAdmin();