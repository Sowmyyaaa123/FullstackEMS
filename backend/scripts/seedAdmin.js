const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
const path = require('path');
const dns = require('dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
const User = require('../models/User');

dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const run = async () => {
  const email = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;

  if (!process.env.MONGO_URI || !email || !password) {
    throw new Error('Set MONGO_URI, ADMIN_EMAIL, and ADMIN_PASSWORD before seeding an admin');
  }

  await mongoose.connect(process.env.MONGO_URI);
  const passwordHash = await bcrypt.hash(password, 12);
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    existingUser.name = process.env.ADMIN_NAME || 'System Administrator';
    existingUser.password = passwordHash;
    existingUser.role = 'admin';
    await existingUser.save();
    console.log(`Admin account updated for ${email}`);
  } else {
    await User.create({
      name: process.env.ADMIN_NAME || 'System Administrator',
      email,
      password: passwordHash,
      role: 'admin',
    });
    console.log(`Admin account created for ${email}`);
  }
};

run()
  .catch((error) => {
    console.error(`Admin seed failed: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
