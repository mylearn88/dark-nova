const mongoose = require('mongoose');

const navItemSchema = new mongoose.Schema(
  {
    groupId: { type: mongoose.Schema.Types.ObjectId, ref: 'NavGroup', required: true },
    label: { type: String, required: true, trim: true },
    path: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 },
    visible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('NavItem', navItemSchema);
