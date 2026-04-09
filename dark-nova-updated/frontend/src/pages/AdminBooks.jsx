import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaTrash, FaEdit, FaSave, FaPlus } from "react-icons/fa";
import { api, setToken } from "../admin/api";

const CATEGORIES = [
  "QAIDAY",
  "WORKS BOOKS",
  "KHUSKHATI",
  "URDU GRAMMERS",
  "ENGLISH GRAMMERS",
  "PRACTICE TEST",
  "EXAM POINTS",
  "MOCK TEST",
  "LEARNING MATERIAL",
  "SMART BOOKS",
  "MODEL PAPERS",
];

const AdminBooks = () => {
  const navigate = useNavigate();

  const logout = () => {
    setToken("");
    navigate("/admin");
  };

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const emptyForm = {
    _id: "",
    title: "",
    author: "",
    description: "",
    coverImage: "",
    price: "",
    pdfUrl: "",
    category: "General",
    classLevel: "",
    specs: { pages: "", language: "", ageGroup: "", isbn: "" },
  };

  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const isEditing = Boolean(form._id);

  const fetchBooks = async () => {
    try {
      setError("");
      setLoading(true);
      const res = await api.get(`/api/books`);
      setBooks(Array.isArray(res.data) ? res.data : []);
    } catch (e) {
      setError("Books load nahi ho rahe. Backend ya MongoDB check karein.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const onChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onSpecsChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      specs: { ...(prev.specs || {}), [key]: value },
    }));
  };

  const startEdit = (book) => {
    setForm({
      _id: book._id,
      title: book.title || "",
      author: book.author || "",
      description: book.description || "",
      coverImage: book.coverImage || "",
      price: book.price ?? "",
      pdfUrl: book.pdfUrl || "",
      category: book.category || "General",
      classLevel: book.classLevel || "",
      specs: {
        pages: book?.specs?.pages || "",
        language: book?.specs?.language || "",
        ageGroup: book?.specs?.ageGroup || "",
        isbn: book?.specs?.isbn || "",
      },
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetForm = () => setForm(emptyForm);

  const validate = () => {
    if (!form.title.trim()) return "Title required hai";
    if (!form.author.trim()) return "Author required hai";
    if (!form.description.trim()) return "Description required hai";
    if (!form.coverImage.trim()) return "Cover Image URL required hai";
    if (form.price === "" || Number.isNaN(Number(form.price)))
      return "Price number hona chahiye";
    return "";
  };

  const save = async () => {
    const msg = validate();
    if (msg) {
      setError(msg);
      return;
    }

    try {
      setSaving(true);

      const payload = {
        title: form.title,
        author: form.author,
        description: form.description,
        coverImage: form.coverImage,
        price: Number(form.price),
        pdfUrl: form.pdfUrl,
        category: form.category,
        classLevel: form.classLevel,
        specs: form.specs,
      };

      if (isEditing) await api.put(`/api/books/${form._id}`, payload);
      else await api.post(`/api/books`, payload);

      await fetchBooks();
      resetForm();
    } catch (e) {
      setError("Save nahi hua. Backend check karein.");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    const ok = window.confirm("Delete kar dein?");
    if (!ok) return;

    try {
      await api.delete(`/api/books/${id}`);
      await fetchBooks();
    } catch (e) {
      setError("Delete nahi hua.");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF8F6] px-6 py-10">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-8 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-[#A52A2A]">Admin Books</h1>

        <div className="flex gap-3">
          <Link
            to="/admin"
            className="px-4 py-2 rounded-full border border-[#F1C0C0] text-[#7A1F1F]"
          >
            Back
          </Link>

          <button
            onClick={logout}
            className="px-5 py-2 rounded-full bg-gradient-to-r from-[#7A1F1F] to-[#A52A2A] text-white font-semibold"
          >
            Logout
          </button>
        </div>
      </div>

      {/* FORM */}
      <div className="max-w-6xl mx-auto bg-white border border-[#F1C0C0] rounded-3xl shadow-lg p-8 mb-12">

        <h2 className="text-2xl font-bold text-[#7A1F1F] mb-6">
          {isEditing ? "Edit Book" : "Add New Book"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <Input label="Title" value={form.title} onChange={(v) => onChange("title", v)} />
          <Input label="Author" value={form.author} onChange={(v) => onChange("author", v)} />

          <Input label="Price" value={form.price} onChange={(v) => onChange("price", v)} />
          <Input label="Class Level" value={form.classLevel} onChange={(v) => onChange("classLevel", v)} />

          <Input label="Cover Image URL" value={form.coverImage} onChange={(v) => onChange("coverImage", v)} />
          <Input label="PDF URL" value={form.pdfUrl} onChange={(v) => onChange("pdfUrl", v)} />

          <div>
            <label className="block font-semibold mb-2 text-[#7A1F1F]">
              Category
            </label>

            <select
              value={form.category}
              onChange={(e) => onChange("category", e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-[#F1C0C0]"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5">
          <label className="block font-semibold mb-2 text-[#7A1F1F]">
            Description
          </label>

          <textarea
            value={form.description}
            onChange={(e) => onChange("description", e.target.value)}
            rows={4}
            className="w-full px-4 py-3 rounded-xl border border-[#F1C0C0]"
          />
        </div>

        <div className="flex gap-4 mt-6">
          <button
            onClick={save}
            className="flex-1 bg-gradient-to-r from-[#7A1F1F] to-[#A52A2A] text-white py-3 rounded-full font-bold flex items-center justify-center gap-2"
          >
            {isEditing ? <FaSave /> : <FaPlus />}
            {isEditing ? "Update Book" : "Add Book"}
          </button>

          <button
            onClick={fetchBooks}
            className="flex-1 border border-[#F1C0C0] py-3 rounded-full text-[#7A1F1F] font-bold"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* BOOK LIST */}

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
        {books.map((b) => (
          <div
            key={b._id}
            className="bg-white border border-[#F1C0C0] rounded-3xl shadow-lg p-4 flex gap-4 hover:scale-105 transition"
          >
            <img
              src={b.coverImage}
              alt={b.title}
              className="w-24 h-28 object-cover rounded-xl"
            />

            <div className="flex-1">

              <h3 className="text-lg font-bold text-[#7A1F1F]">{b.title}</h3>

              <p className="text-sm text-gray-600">{b.author}</p>

              <p className="text-sm mt-2 line-clamp-2">{b.description}</p>

              <div className="flex gap-2 mt-3">

                <button
                  onClick={() => startEdit(b)}
                  className="px-3 py-2 rounded-lg border border-[#F1C0C0]"
                >
                  <FaEdit />
                </button>

                <button
                  onClick={() => remove(b._id)}
                  className="px-3 py-2 rounded-lg bg-red-600 text-white"
                >
                  <FaTrash />
                </button>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Input = ({ label, value, onChange }) => (
  <div>
    <label className="block font-semibold mb-2 text-[#7A1F1F]">{label}</label>

    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 rounded-xl border border-[#F1C0C0]"
    />
  </div>
);

export default AdminBooks;