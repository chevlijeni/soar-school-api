const mongoose = require('mongoose');

const classroomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  capacity: Number,
  school: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  resources: [String]
});

module.exports =
  mongoose.models.Classroom ||
  mongoose.model('Classroom', classroomSchema);