const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String },
    role: { type: String, enum: ['admin', 'employee'], default: 'employee' },
    avatar: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
