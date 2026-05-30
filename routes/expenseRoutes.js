const express = require('express');

const router = express.Router();

const Expense = require('../models/expenseModel');

// const authMiddleware = require('../middleware/authMiddleware');

// add route
router.post('/add', async (req, res) => {

  try {

    const { title, amount, category } = req.body;
    const expense = new Expense({
      title,
      amount,
      category,
    });

    await expense.save();

    res.status(201).json({
      message: 'Expense added',
      expense,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server error',
    });

  }

});

// get route
router.get('/', async (req, res) => {

  try {

    const expenses = await Expense.find({


    }).sort({ date: -1 });

    res.status(200).json(expenses);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server error',
    });

  }

});

// delete route

router.delete('/:id', async (req, res) => {

  try {

    const expense = await Expense.findOne({

      _id: req.params.id,

    

    });

    if (!expense) {

      return res.status(404).json({
        message: 'Expense not found',
      });

    }

    await expense.deleteOne();

    res.status(200).json({
      message: 'Expense deleted',
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server error',
    });

  }

});

// update

router.put('/:id',  async (req, res) => {

  try {

    const { title, amount, category } = req.body;

    const expense = await Expense.findOne({

      _id: req.params.id,

   

    });

    if (!expense) {

      return res.status(404).json({
        message: 'Expense not found',
      });

    }

    expense.title = title || expense.title;

    expense.amount = amount || expense.amount;

    expense.category = category || expense.category;

    await expense.save();

    res.status(200).json({

      message: 'Expense updated',

      expense,

    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server error',
    });

  }

});

module.exports = router;