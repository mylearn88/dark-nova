const express = require('express');
const router = express.Router();
const DailyTest = require('../models/DailyTest');

// @route   POST /api/daily-test
// @desc    Add daily test (PDF LINK)
// @access  Public
router.post('/', async (req, res) => {
    try {
        const { date, title, pdfLink } = req.body;

        if (!date || !pdfLink) {
            return res.status(400).json({
                message: 'Date and PDF link are required'
            });
        }

        const newTest = new DailyTest({
            date,
            title: title || 'Daily Test',
            pdfLink
        });

        await newTest.save();
        res.status(201).json(newTest);
    } catch (error) {
        console.error('Error creating daily test:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   GET /api/daily-test
// @desc    Get all daily tests
// @access  Public
router.get('/', async (req, res) => {
    try {
        const tests = await DailyTest.find().sort({ date: -1 });
        res.json(tests);
    } catch (error) {
        console.error('Error fetching daily tests:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   DELETE /api/daily-test/:id
// @desc    Delete a daily test
// @access  Public
router.delete('/:id', async (req, res) => {
    try {
        const test = await DailyTest.findById(req.params.id);
        if (!test) {
            return res.status(404).json({ message: 'Test not found' });
        }

        await DailyTest.findByIdAndDelete(req.params.id);
        res.json({ message: 'Test deleted successfully' });
    } catch (error) {
        console.error('Error deleting daily test:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

// @route   PUT /api/daily-test/:id
// @desc    Update a daily test
// @access  Public
router.put('/:id', async (req, res) => {
    try {
        const { date, title, pdfLink } = req.body;

        if (!date || !pdfLink) {
            return res.status(400).json({
                message: 'Date and PDF link are required'
            });
        }

        const updatedTest = await DailyTest.findByIdAndUpdate(
            req.params.id,
            {
                date,
                title: title || 'Daily Test',
                pdfLink
            },
            { new: true }
        );

        if (!updatedTest) {
            return res.status(404).json({ message: 'Test not found' });
        }

        res.json(updatedTest);
    } catch (error) {
        console.error('Error updating daily test:', error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
