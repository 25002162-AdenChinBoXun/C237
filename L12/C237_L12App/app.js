// Import required modules
const express = require('express');

// Create an Express application
const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse request bodies
app.use(express.urlencoded({ extended: true }));

// Declare any necessary variables or in-memory data structures here
let Expenses = []; // Example in-memory data structure to store expenses



// TASK: Define appropriate routes below
app.get('/expenses', (req, res) => {
    res.render('expenses', { expenses: Expenses });
});

app.post('/expenses', (req, res) => {
    const { description, amount } = req.body;
    Expenses.push({ description, amount });
    res.redirect('/expenses');
});

//Define a route to render the index page
app.get('/', (req, res) => {
    res.render('index');
});

// ---------------------------------------------------

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});