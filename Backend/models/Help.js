const mongoose = require('mongoose');

const HelpSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String },
  issue: { type: String, required: true },
  location: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Help', HelpSchema);
