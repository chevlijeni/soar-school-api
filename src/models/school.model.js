const mongoose = require('mongoose');

const schoolSchema = new mongoose.Schema({
  name: String,
  address: String,
  phone: String,
  email: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports =
  mongoose.models.School ||
  mongoose.model('School', schoolSchema);