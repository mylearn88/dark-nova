const mongoose = require('mongoose');

// A top-level navbar entry.
// type:
// - link: direct link in navbar (e.g., Home, About)
// - dropdown: shows items as dropdown (e.g., Books, Examination)
const navGroupSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: { type: String, enum: ['link', 'dropdown'], default: 'dropdown' },
    path: { type: String, default: '' }, // only for type=link
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('NavGroup', navGroupSchema);
