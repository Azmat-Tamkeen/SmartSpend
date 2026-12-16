const express = require("express");
const router = express.Router();

const {
  getExpenses,
  createExpense,
  getExpenseById,
  updateExpense,
  deleteExpense
} = require("../controllers/expenseController");

// Get all expenses and add expense
router.route("/")
  .get(getExpenses)
  .post(createExpense);

// Get, update and delete expense by ID
router.route("/:id")
  .get(getExpenseById)
  .put(updateExpense)
  .delete(deleteExpense);

module.exports = router;