import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../admin/api';
import { FaArrowLeft, FaPlus, FaSave, FaTrash, FaEdit, FaBars } from 'react-icons/fa';

const AdminNavbar = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [groups, setGroups] = useState([]);
  const [items, setItems] = useState([]);

  const emptyGroup = { _id: '', title: '', type: 'dropdown', path: '', order: 0, visible: true };
  const emptyItem = { _id: '', groupId: '', label: '', path: '', order: 0, visible: true };

  const [groupForm, setGroupForm] = useState(emptyGroup);
  const [itemForm, setItemForm] = useState(emptyItem);
  const [saving, setSaving] = useState(false);

  const isEditingGroup = Boolean(groupForm._id);
  const isEditingItem = Boolean(itemForm._id);

  const fetchAll = async () => {
    try {
      setError('');
      setLoading(true);
      const res = await api.get('/api/nav/admin');
      setGroups(res.data?.groups || []);
      setItems(res.data?.items || []);
    } catch (e) {
      const msg = e?.response?.data?.message || 'Load failed. Backend/MongoDB check karein.';
      setError(msg);
      // Login removed: do not redirect
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 🔓 Admin login removed: always allow
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const groupItems = useMemo(() => {
    const map = {};
    for (const it of items) {
      const key = String(it.groupId);
      if (!map[key]) map[key] = [];
      map[key].push(it);
    }
    return map;
  }, [items]);

  const saveGroup = async () => {
    if (!groupForm.title.trim()) return setError('Group title required');
    if (groupForm.type === 'link' && !groupForm.path.trim()) return setError('Link type ke liye path required');
    try {
      setError('');
      setSaving(true);
      if (isEditingGroup) {
        await api.put(`/api/nav/admin/groups/${groupForm._id}`, groupForm);
      } else {
        await api.post('/api/nav/admin/groups', groupForm);
      }
      setGroupForm(emptyGroup);
      await fetchAll();
    } catch (e) {
      setError(e?.response?.data?.message || 'Group save fail');
    } finally {
      setSaving(false);
    }
  };

  const deleteGroup = async (id) => {
    const ok = window.confirm('Group delete? Is group ke saare dropdown items bhi delete ho jayenge.');
    if (!ok) return;
    try {
      setError('');
      await api.delete(`/api/nav/admin/groups/${id}`);
      if (groupForm._id === id) setGroupForm(emptyGroup);
      if (itemForm.groupId === id) setItemForm(emptyItem);
      await fetchAll();
    } catch (e) {
      setError(e?.response?.data?.message || 'Delete fail');
    }
  };

  const saveItem = async () => {
    if (!itemForm.groupId) return setError('Item ke liye group select karein');
    if (!itemForm.label.trim()) return setError('Item label required');
    if (!itemForm.path.trim()) return setError('Item path required');
    try {
      setError('');
      setSaving(true);
      if (isEditingItem) {
        await api.put(`/api/nav/admin/items/${itemForm._id}`, itemForm);
      } else {
        await api.post('/api/nav/admin/items', itemForm);
      }
      setItemForm(emptyItem);
      await fetchAll();
    } catch (e) {
      setError(e?.response?.data?.message || 'Item save fail');
    } finally {
      setSaving(false);
    }
  };

  const deleteItem = async (id) => {
    const ok = window.confirm('Item delete?');
    if (!ok) return;
    try {
      setError('');
      await api.delete(`/api/nav/admin/items/${id}`);
      if (itemForm._id === id) setItemForm(emptyItem);
      await fetchAll();
    } catch (e) {
      setError(e?.response?.data?.message || 'Delete fail');
    }
  };

  if (loading) {
    return <div className="container mx-auto px-4 py-10 text-gray-600 dark:text-gray-300">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold dark:text-white inline-flex items-center gap-2"><FaBars /> Admin • Navbar</h1>
          <p className="text-gray-600 dark:text-gray-300">Navbar ke links/dropdowns ko add, update, delete karein.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin" className="px-4 py-2 rounded-xl border dark:border-slate-700 dark:text-white inline-flex items-center gap-2">
            <FaArrowLeft /> Back
          </Link>
        </div>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-lg bg-red-50 text-red-700 border border-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* GROUP FORM */}
        <div className="bg-white dark:bg-secondary rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-bold dark:text-white mb-4">Top Level Menu (Groups)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              value={groupForm.title}
              onChange={(e) => setGroupForm((p) => ({ ...p, title: e.target.value }))}
              placeholder="Title (e.g., Books)"
              className="px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            />
            <select
              value={groupForm.type}
              onChange={(e) => setGroupForm((p) => ({ ...p, type: e.target.value }))}
              className="px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            >
              <option value="dropdown">Dropdown</option>
              <option value="link">Simple Link</option>
            </select>
            <input
              value={groupForm.path}
              onChange={(e) => setGroupForm((p) => ({ ...p, path: e.target.value }))}
              placeholder="Path (only for link type)"
              className="px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            />
            <input
              value={groupForm.order}
              onChange={(e) => setGroupForm((p) => ({ ...p, order: Number(e.target.value) }))}
              placeholder="Order"
              type="number"
              className="px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            />
            <label className="flex items-center gap-2 text-sm dark:text-white">
              <input
                type="checkbox"
                checked={Boolean(groupForm.visible)}
                onChange={(e) => setGroupForm((p) => ({ ...p, visible: e.target.checked }))}
              />
              Visible
            </label>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              onClick={saveGroup}
              disabled={saving}
              className="px-4 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold inline-flex items-center gap-2 disabled:opacity-60"
            >
              {isEditingGroup ? <FaSave /> : <FaPlus />} {isEditingGroup ? 'Update Group' : 'Add Group'}
            </button>
            <button
              onClick={() => setGroupForm(emptyGroup)}
              className="px-4 py-3 rounded-xl border dark:border-slate-700 dark:text-white"
            >
              Clear
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {groups.map((g) => (
              <div key={g._id} className="p-4 rounded-2xl border dark:border-slate-700 bg-white/60 dark:bg-slate-900">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="font-bold dark:text-white">{g.title} <span className="text-xs text-gray-500">({g.type})</span></div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">order: {g.order} • visible: {String(g.visible)}</div>
                    {g.type === 'link' && <div className="text-sm text-gray-600 dark:text-gray-300">path: {g.path}</div>}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setGroupForm({ _id: g._id, title: g.title, type: g.type, path: g.path || '', order: g.order || 0, visible: Boolean(g.visible) })}
                      className="p-2 rounded-lg border dark:border-slate-700 dark:text-white"
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => deleteGroup(g._id)}
                      className="p-2 rounded-lg bg-red-600 text-white"
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>

                {g.type === 'dropdown' && (
                  <div className="mt-3">
                    <div className="text-sm font-semibold dark:text-white mb-2">Dropdown Items:</div>
                    <div className="space-y-2">
                      {(groupItems[String(g._id)] || []).map((it) => (
                        <div key={it._id} className="flex items-center justify-between gap-3 text-sm">
                          <div className="dark:text-white">
                            <span className="font-semibold">{it.label}</span>
                            <span className="text-gray-500"> • {it.path} • order: {it.order} • visible: {String(it.visible)}</span>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => setItemForm({ _id: it._id, groupId: String(it.groupId), label: it.label, path: it.path, order: it.order || 0, visible: Boolean(it.visible) })}
                              className="p-2 rounded-lg border dark:border-slate-700 dark:text-white"
                              title="Edit Item"
                            >
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => deleteItem(it._id)}
                              className="p-2 rounded-lg bg-red-600 text-white"
                              title="Delete Item"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ITEM FORM */}
        <div className="bg-white dark:bg-secondary rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-bold dark:text-white mb-4">Dropdown Item (Add/Edit)</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={itemForm.groupId}
              onChange={(e) => setItemForm((p) => ({ ...p, groupId: e.target.value }))}
              className="px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            >
              <option value="">Select Dropdown Group</option>
              {groups.filter((g) => g.type === 'dropdown').map((g) => (
                <option key={g._id} value={g._id}>{g.title}</option>
              ))}
            </select>
            <input
              value={itemForm.label}
              onChange={(e) => setItemForm((p) => ({ ...p, label: e.target.value }))}
              placeholder="Label"
              className="px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            />
            <input
              value={itemForm.path}
              onChange={(e) => setItemForm((p) => ({ ...p, path: e.target.value }))}
              placeholder="Path (e.g., /books)"
              className="px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            />
            <input
              value={itemForm.order}
              onChange={(e) => setItemForm((p) => ({ ...p, order: Number(e.target.value) }))}
              placeholder="Order"
              type="number"
              className="px-4 py-3 rounded-xl border bg-white dark:bg-slate-800 dark:text-white"
            />
            <label className="flex items-center gap-2 text-sm dark:text-white">
              <input
                type="checkbox"
                checked={Boolean(itemForm.visible)}
                onChange={(e) => setItemForm((p) => ({ ...p, visible: e.target.checked }))}
              />
              Visible
            </label>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              onClick={saveItem}
              disabled={saving}
              className="px-4 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold inline-flex items-center gap-2 disabled:opacity-60"
            >
              {isEditingItem ? <FaSave /> : <FaPlus />} {isEditingItem ? 'Update Item' : 'Add Item'}
            </button>
            <button
              onClick={() => setItemForm(emptyItem)}
              className="px-4 py-3 rounded-xl border dark:border-slate-700 dark:text-white"
            >
              Clear
            </button>
          </div>

          <div className="mt-6 text-sm text-gray-600 dark:text-gray-300">
            Tip: Dropdown items sirf dropdown type groups me add honge.
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNavbar;
