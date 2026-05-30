const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Expense = require('./models/expenseModel');
const authRoutes = require('./routes/authRoutes');
const expenseRoutes =require('./routes/expenseRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/auth',authRoutes);

app.use('/api/expenses', expenseRoutes);

mongoose.connect(
    "mongodb+srv://shrutikay45_db_user:Shruti123@cluster0.x24d8ia.mongodb.net/expenseDB?retryWrites=true&w=majority&appName=Cluster0"
)

.then(() => {
    console.log('MongoDB Connected');
})

.catch((error) => {
    console.log(error);
});


// ADD EXPENSE API -> post
app.post('/add-expense', async (req, res) => {

    try {
        const expense = new Expense({
            title: req.body.title,
            amount: req.body.amount,
            category: req.body.category,
        });
        await expense.save();
        res.status(201).json({
            message: 'Expense Added',
        });
    }
    catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});

app.get('/', (req, res) => {
    res.send('API Working');
});

// get api

app.get('/get-expenses', async (req, res) => {
    try {
        const expenses = await Expense.find();
        res.json(expenses);
    }
    catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});

// delete  api

app.delete('/delete-expense/:id', async (req, res) => {

    try {

        await Expense.findByIdAndDelete(
            req.params.id,
        );

        res.json({
            message: 'Expense Deleted',
        });

    }

    catch (error) {

        res.status(500).json({
            error: error.message,
        });

    }

});

// update api

app.put('/update-expense/:id', async (req, res) => {

    try {
        await Expense.findByIdAndUpdate(
            req.params.id,
            {
                title: req.body.title,
                amount: req.body.amount,
            }
        );
        res.json({
            message: 'Expense Updated',
        });
    }
    catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Server running on port 3000');
});