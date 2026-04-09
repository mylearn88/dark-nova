const mongoose = require('mongoose');
const Book = require('./models/Book');
const NavGroup = require('./models/NavGroup');
const NavItem = require('./models/NavItem');

const books = [
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A novel set in the Jazz Age that tells the story of Jay Gatsby.",
        coverImage: "https://example.com/gatsby.jpg",
        price: 15.99,
        category: "Fiction"
    },
    {
        title: "1984",
        author: "George Orwell",
        description: "A dystopian social science fiction novel.",
        coverImage: "https://example.com/1984.jpg",
        price: 12.99,
        category: "Science Fiction"
    },
    {
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        description: "A novel about the serious issues of rape and racial inequality.",
        coverImage: "https://example.com/mockingbird.jpg",
        price: 10.99,
        category: "Fiction"
    },
    // Add more dummy data as needed
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        description: "A Handbook of Agile Software Craftsmanship.",
        coverImage: "https://example.com/cleancode.jpg",
        price: 29.99,
        category: "Technology"
    }
];

const seedData = async () => {
    try {
        const count = await Book.countDocuments();
        if (count === 0) {
            console.log('Database empty, seeding data...');
            await Book.insertMany(books);
            console.log('Data seeded successfully!');
        } else {
            console.log('Database already has data, skipping seed.');
        }

        // Seed navbar config (only if empty)
        const navCount = await NavGroup.countDocuments();
        if (navCount === 0) {
            console.log('Navbar empty, seeding navbar config...');

            const groups = await NavGroup.insertMany([
                { title: 'Home', type: 'link', path: '/', order: 1, visible: true },
                { title: 'About', type: 'link', path: '/about', order: 2, visible: true },
                { title: 'Books', type: 'dropdown', order: 3, visible: true },
                { title: 'Examination', type: 'dropdown', order: 4, visible: true },
                { title: 'Download', type: 'dropdown', order: 5, visible: true },
                { title: 'Past Papers', type: 'link', path: '/past-papers', order: 6, visible: true },
                { title: 'Teacher Trainings', type: 'link', path: '/teacher-training', order: 7, visible: true },
                { title: 'News', type: 'link', path: '/news', order: 8, visible: true },
                { title: 'Contact', type: 'link', path: '/contact', order: 9, visible: true },
            ]);

            const groupByTitle = Object.fromEntries(groups.map(g => [g.title, g]));

            const items = [
                // Books
                { groupId: groupByTitle['Books']._id, label: 'All Books', path: '/books', order: 1 },
                { groupId: groupByTitle['Books']._id, label: 'Class 9', path: '/books/class-9', order: 2 },
                { groupId: groupByTitle['Books']._id, label: 'Class 10', path: '/books/class-10', order: 3 },
                { groupId: groupByTitle['Books']._id, label: 'Class 11', path: '/books/class-11', order: 4 },
                { groupId: groupByTitle['Books']._id, label: 'Class 12', path: '/books/class-12', order: 5 },
                { groupId: groupByTitle['Books']._id, label: 'Notes', path: '/books/notes', order: 6 },
                { groupId: groupByTitle['Books']._id, label: 'Guess Papers', path: '/books/guess-papers', order: 7 },

                // Examination
                { groupId: groupByTitle['Examination']._id, label: 'Daily Test', path: '/daily-test', order: 1 },
                { groupId: groupByTitle['Examination']._id, label: 'Test System', path: '/dyl', order: 2 },
                { groupId: groupByTitle['Examination']._id, label: 'Mock Test', path: '/mock-test', order: 3 },
                { groupId: groupByTitle['Examination']._id, label: 'Monthly Test', path: '/monthly-test', order: 4 },
                { groupId: groupByTitle['Examination']._id, label: 'Internal Test', path: '/internal-test', order: 5 },
                { groupId: groupByTitle['Examination']._id, label: 'Quiz', path: '/quiz', order: 6 },
                { groupId: groupByTitle['Examination']._id, label: 'Paper Maker Software', path: '/paper-maker-software', order: 7 },

                // Download
                { groupId: groupByTitle['Download']._id, label: 'Our Profile', path: '/download/our-profile', order: 1 },
                { groupId: groupByTitle['Download']._id, label: 'Price List 2025', path: '/download/price-list-2025', order: 2 },
            ];

            await NavItem.insertMany(items.map(i => ({ ...i, visible: true })));
            console.log('Navbar seeded successfully!');
        }
    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

module.exports = seedData;
