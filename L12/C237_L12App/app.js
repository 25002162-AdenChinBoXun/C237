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
// HOME PAGE
app.get('/', (req, res) => {
    let totalSpent = 0
    for (let i = 0; i < Expenses.length; i++) {
        totalSpent = totalSpent + Number(Expenses[i].amount);
    }
    res.render('index', { expenses: Expenses, total: totalSpent });
});
// ADD EXPENSE
app.get('/add', (req, res) => {
    res.render('add');
});

app.post('/add', (req, res) => {
    let itemName = req.body.item;
    let itemPrice = req.body.price;

    Expenses.push({ 
        item: itemName, 
        price: itemPrice 
    });

    res.redirect('/');
});


// DELETE EXPENSE
app.post('/delete/:id', (req, res) => {
    let id = req.params.id;
    expenses.splice(id, 1); // Removes 1 item at the specific index
    res.redirect('/');
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});