const express = require('express');
const NavGroup = require('../models/NavGroup');
const NavItem = require('../models/NavItem');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Public navbar config
// GET /api/nav
router.get('/', async (req, res) => {
  try {
    const groups = await NavGroup.find({ visible: true }).sort({ order: 1, createdAt: 1 }).lean();
    const ids = groups.map((g) => g._id);
    const items = await NavItem.find({ groupId: { $in: ids }, visible: true }).sort({ order: 1, createdAt: 1 }).lean();

    const byGroup = {};
    for (const it of items) {
      const key = String(it.groupId);
      if (!byGroup[key]) byGroup[key] = [];
      byGroup[key].push({ id: it._id, label: it.label, path: it.path, order: it.order, visible: it.visible });
    }

    res.json({
      groups: groups.map((g) => ({
        id: g._id,
        title: g.title,
        type: g.type,
        path: g.path,
        order: g.order,
        visible: g.visible,
        items: byGroup[String(g._id)] || [],
      })),
    });
  } catch (e) {
    console.error('nav get error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

// --- Admin CRUD (protected) ---

// GET /api/admin/nav
router.get('/admin', requireAdmin, async (req, res) => {
  try {
    const groups = await NavGroup.find({}).sort({ order: 1, createdAt: 1 }).lean();
    const items = await NavItem.find({}).sort({ order: 1, createdAt: 1 }).lean();
    res.json({ groups, items });
  } catch (e) {
    console.error('nav admin get error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

// POST /api/admin/nav/groups
router.post('/admin/groups', requireAdmin, async (req, res) => {
  try {
    const { title, type = 'dropdown', path = '', order = 0, visible = true } = req.body || {};
    if (!title) return res.status(400).json({ message: 'title required' });
    if (type === 'link' && !path) return res.status(400).json({ message: 'path required for link type' });
    const created = await NavGroup.create({ title, type, path, order, visible });
    res.status(201).json(created);
  } catch (e) {
    console.error('nav group create error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

// PUT /api/admin/nav/groups/:id
router.put('/admin/groups/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await NavGroup.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Group not found' });
    res.json(updated);
  } catch (e) {
    console.error('nav group update error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

// DELETE /api/admin/nav/groups/:id
router.delete('/admin/groups/:id', requireAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await NavGroup.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Group not found' });
    await NavItem.deleteMany({ groupId: id });
    res.json({ message: 'Group deleted' });
  } catch (e) {
    console.error('nav group delete error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

// POST /api/admin/nav/items
router.post('/admin/items', requireAdmin, async (req, res) => {
  try {
    const { groupId, label, path, order = 0, visible = true } = req.body || {};
    if (!groupId || !label || !path) return res.status(400).json({ message: 'groupId, label, path required' });
    const created = await NavItem.create({ groupId, label, path, order, visible });
    res.status(201).json(created);
  } catch (e) {
    console.error('nav item create error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

// PUT /api/admin/nav/items/:id
router.put('/admin/items/:id', requireAdmin, async (req, res) => {
  try {
    const updated = await NavItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Item not found' });
    res.json(updated);
  } catch (e) {
    console.error('nav item update error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

// DELETE /api/admin/nav/items/:id
router.delete('/admin/items/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await NavItem.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted' });
  } catch (e) {
    console.error('nav item delete error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
