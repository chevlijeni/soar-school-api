const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: { type: String, enum: ['superadmin', 'school_admin'] },
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' }
});

module.exports =
  mongoose.models.User ||
  mongoose.model('User', userSchema);