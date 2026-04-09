const mongoose = require('mongoose');

const dailyTestSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true
  },
  pdfLink: {
    type: String,
    required: true
  },
  title: {
    type: String,
    default: 'Daily Test'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('DailyTest', dailyTestSchema);
