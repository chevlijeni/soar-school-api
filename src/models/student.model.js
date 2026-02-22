const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  firstName: String,
  lastName: String,
  dob: Date,
  gender: String,
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School' },
  classroom: { type: mongoose.Schema.Types.ObjectId, ref: 'Classroom' },
  enrolledAt: { type: Date, default: Date.now }
});

module.exports =
  mongoose.models.Student ||
  mongoose.model('Student', studentSchema);