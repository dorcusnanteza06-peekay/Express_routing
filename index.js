const express = require('express');

const connectDB = require ('./db');

require('dotenv').config();

const app = express();

/// middleware example
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});


/// conection string; put senstive information that you
/// dont want the public to know about 
/// middleware to parse JSON request bodies
app.use(express.json());

/// Home route
app.get('/', (req, res) => {
    res.send('Welcome to my API');
});

/// About route
app.get('/about', (req, res) => {
    res.send('This is the about page');
});

/// Dynamic route parameter
app.get('/user/:id', (req, res) => {
    const userID = req.params.id;
    res.send(`User ID: ${userID}`);
});

/// Query parameters
app.get('/search', (req, res) => {
    const query = req.query.keyword;
    res.send(`Search keyword: ${query}`);
});

/// JSON response
app.get('/api/users', (req, res) => {
    const users = [
        { id: 1, name: "Job" },
        { id: 2, name: "Alice" },
        { id: 3, name: "Michael" },
        { id: 4, name: "Jet" }
    ];

    res.json(users);
});

/// POST request
app.post('/api/users', (req, res) => {
    const newUser = req.body;

    console.log('Received user data:', newUser);

    res.status(201).json({
        message: 'User created successfully',
        user: newUser
    });
});

/// Use PORT from .env or default to 3000
const PORT = process.env.PORT || 3000;

connectDB();
/// Start server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});

