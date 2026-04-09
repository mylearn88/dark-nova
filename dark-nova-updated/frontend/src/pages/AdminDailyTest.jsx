import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../admin/api";
import {
  FaArrowLeft,
  FaPlus,
  FaTrash,
  FaFilePdf,
  FaEdit,
  FaTimes,
} from "react-icons/fa";

const AdminDailyTest = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    date: "",
    title: "",
    pdfLink: "",
  });

  const fetchTests = async () => {
    try {
      setLoading(true);
      const res = await api.get("/api/daily-test");
      setTests(res.data);
    } catch {
      setError("Failed to fetch tests");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  const resetForm = () => {
    setForm({ date: "", title: "", pdfLink: "" });
    setEditingId(null);
    setError("");
  };

  const handleEdit = (test) => {
    setForm({
      date: test.date.split("T")[0],
      title: test.title,
      pdfLink: test.pdfLink,
    });
    setEditingId(test._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.date || !form.pdfLink) {
      setError("Date and PDF link required");
      return;
    }

    try {
      setUploading(true);
      setError("");

      if (editingId) {
        await api.put(`/api/daily-test/${editingId}`, {
          date: form.date,
          title: form.title || "Daily Test",
          pdfLink: form.pdfLink,
        });
      } else {
        await api.post("/api/daily-test", {
          date: form.date,
          title: form.title || "Daily Test",
          pdfLink: form.pdfLink,
        });
      }

      resetForm();
      fetchTests();
    } catch {
      setError("Failed to save test");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this test?")) return;

    try {
      await api.delete(`/api/daily-test/${id}`);
      fetchTests();
      if (editingId === id) resetForm();
    } catch {
      setError("Failed to delete test");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8F6] px-6 py-10">

      {/* HEADER */}

      <div className="max-w-6xl mx-auto flex justify-between items-center mb-10">
        <h1 className="text-4xl font-bold text-[#A52A2A] flex items-center gap-3">
          <FaFilePdf /> Admin Daily Tests
        </h1>

        <Link
          to="/admin"
          className="px-5 py-2 rounded-full border border-[#F1C0C0] text-[#7A1F1F] flex items-center gap-2"
        >
          <FaArrowLeft /> Back
        </Link>
      </div>

      {error && (
        <div className="max-w-6xl mx-auto mb-6 p-3 bg-red-100 text-red-700 rounded-xl border border-red-200">
          {error}
        </div>
      )}

      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">

        {/* FORM */}

        <div>

          <form
            onSubmit={handleSubmit}
            className="bg-white border border-[#F1C0C0] rounded-3xl shadow-lg p-6 space-y-4 sticky top-4"
          >
            <div className="flex justify-between items-center">

              <h2 className="text-xl font-bold text-[#7A1F1F]">
                {editingId ? "Edit Test" : "Add Test"}
              </h2>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-gray-500 flex items-center gap-1"
                >
                  <FaTimes /> Cancel
                </button>
              )}
            </div>

            <input
              type="date"
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
              className="w-full border border-[#F1C0C0] px-4 py-3 rounded-xl"
              required
            />

            <input
              type="text"
              placeholder="Title (optional)"
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
              className="w-full border border-[#F1C0C0] px-4 py-3 rounded-xl"
            />

            <input
              type="url"
              placeholder="Paste Google Drive PDF link"
              value={form.pdfLink}
              onChange={(e) =>
                setForm({ ...form, pdfLink: e.target.value })
              }
              className="w-full border border-[#F1C0C0] px-4 py-3 rounded-xl"
              required
            />

            <button
              disabled={uploading}
              className="w-full py-3 rounded-full text-white font-bold flex justify-center gap-2 bg-gradient-to-r from-[#7A1F1F] to-[#A52A2A]"
            >
              {editingId ? <FaEdit /> : <FaPlus />}
              {uploading
                ? "Saving..."
                : editingId
                ? "Update Test"
                : "Save Test"}
            </button>
          </form>
        </div>

        {/* TEST LIST */}

        <div className="lg:col-span-2 bg-white border border-[#F1C0C0] rounded-3xl shadow-lg p-6">

          <h2 className="text-2xl font-bold text-[#7A1F1F] mb-6">
            Existing Tests
          </h2>

          {loading ? (
            <p>Loading...</p>
          ) : tests.length === 0 ? (
            <p>No tests found</p>
          ) : (
            tests.map((test) => (
              <div
                key={test._id}
                className={`flex justify-between items-center p-4 rounded-xl mb-3 border ${
                  editingId === test._id
                    ? "border-[#A52A2A] bg-red-50"
                    : "border-[#F1C0C0]"
                }`}
              >
                <div>

                  <h3 className="font-bold text-[#7A1F1F]">
                    {test.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {new Date(test.date).toLocaleDateString()}
                  </p>

                  <a
                    href={test.pdfLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#A52A2A] flex items-center gap-2 mt-1"
                  >
                    <FaFilePdf /> Open PDF
                  </a>
                </div>

                <div className="flex gap-2">

                  <button
                    onClick={() => handleEdit(test)}
                    className="p-2 border border-[#F1C0C0] rounded-lg text-[#7A1F1F]"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => handleDelete(test._id)}
                    className="p-2 bg-red-600 text-white rounded-lg"
                  >
                    <FaTrash />
                  </button>

                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDailyTest;