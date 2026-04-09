const express = require('express');
const mongoose = require('mongoose');
const Book = require('../models/Book');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

/**
 * @desc    Get all books
 * @route   GET /api/books
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        // Check if DB is connected
        if (mongoose.connection.readyState !== 1) {
            // If strictly needed, we could return mock data here as server.js did, 
            // but for a clean API, returning 503 or empty list might be better.
            // However, to preserve exact behavior:
            const mockBooks = require('../data/books');
            console.log("Database not connected, returning mock data.");
            return res.json(mockBooks);
        }

        const books = await Book.find({});
        res.json(books);
    } catch (error) {
        console.error("Error fetching books:", error);
        // Fallback to mock data
        const mockBooks = require('../data/books');
        res.json(mockBooks);
    }
});

/**
 * @desc    Get single book
 * @route   GET /api/books/:id
 * @access  Public
 */
router.get('/:id', async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
             return res.status(503).json({ message: 'Database not connected' });
        }
        const book = await Book.findById(req.params.id);
        if (book) {
            res.json(book);
        } else {
            res.status(404).json({ message: 'Book not found' });
        }
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

/**
 * @desc    Create a book
 * @route   POST /api/books
 * @access  Admin
 */
router.post('/', requireAdmin, async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({ message: 'Database not connected' });
        }

        const {
            title,
            author,
            description,
            coverImage,
            price,
            pdfUrl,
            category,
            classLevel,
            specs,
        } = req.body;

        if (!title || !author || !description || !coverImage || price === undefined) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        const created = await Book.create({
            title,
            author,
            description,
            coverImage,
            price,
            pdfUrl,
            category,
            classLevel,
            specs,
        });

        res.status(201).json(created);
    } catch (error) {
        console.error('Error creating book:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

/**
 * @desc    Update a book
 * @route   PUT /api/books/:id
 * @access  Admin
 */
router.put('/:id', requireAdmin, async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({ message: 'Database not connected' });
        }

        const updated = await Book.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!updated) return res.status(404).json({ message: 'Book not found' });
        res.json(updated);
    } catch (error) {
        console.error('Error updating book:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

/**
 * @desc    Delete a book
 * @route   DELETE /api/books/:id
 * @access  Admin
 */
router.delete('/:id', requireAdmin, async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).json({ message: 'Database not connected' });
        }

        const deleted = await Book.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Book not found' });

        res.json({ message: 'Book deleted' });
    } catch (error) {
        console.error('Error deleting book:', error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
