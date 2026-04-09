const mongoose = require('mongoose');

const specsSchema = new mongoose.Schema(
    {
        pages: { type: String, default: '' },
        language: { type: String, default: '' },
        ageGroup: { type: String, default: '' },
        isbn: { type: String, default: '' },
    },
    { _id: false }
);

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    coverImage: {
        type: String, // URL or path
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    pdfUrl: {
        type: String,
        required: false // Optional if some books don't have PDFs
    },
    classLevel: {
        type: String,
        required: false,
        default: ''
    },
    category: {
        type: String,
        default: 'General'
    },
    specs: {
        type: specsSchema,
        default: () => ({})
    }
}, {
    timestamps: true
});

const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
