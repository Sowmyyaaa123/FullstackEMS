const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const path = require('path');
const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
const User = require('../models/User');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const run = async () => {
  const email = process.env.EMPLOYEE_EMAIL?.toLowerCase().trim();
  const password = process.env.EMPLOYEE_PASSWORD;

  if (!process.env.MONGO_URI || !email || !password) {
    throw new Error('Set MONGO_URI, EMPLOYEE_EMAIL, and EMPLOYEE_PASSWORD before seeding an employee');
  }

  await mongoose.connect(process.env.MONGO_URI);
  const passwordHash = await bcrypt.hash(password, 12);
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    existingUser.name = process.env.EMPLOYEE_NAME || 'Test Employee';
    existingUser.password = passwordHash;
    existingUser.role = 'employee';
    await existingUser.save();
    console.log(`Employee account updated for ${email}`);
  } else {
    await User.create({
      name: process.env.EMPLOYEE_NAME || 'Test Employee',
      email,
      password: passwordHash,
      role: 'employee',
    });
    console.log(`Employee account created for ${email}`);
  }
};

run()
  .catch((error) => {
    console.error(`Employee seed failed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
