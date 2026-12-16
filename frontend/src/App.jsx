
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "https://smartspend-backend-7mhl.onrender.com/api/expenses";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    description: ""
  });
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchExpenses = async () => {
    try {
      const res = await axios.get(API);
      setExpenses(res.data);
      setError("");
    } catch (err) {
      setError("Unable to load expenses. Check backend connection.");
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({
      title: "",
      amount: "",
      category: "Food",
      description: ""
    });
    setEditingId(null);
  };

  const addOrUpdateExpense = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || Number(form.amount) <= 0) {
      setError("Please enter a valid title and amount.");
      return;
    }

    try {
      const expenseData = {
        ...form,
        title: form.title.trim(),
        amount: Number(form.amount)
      };

      if (editingId) {
        await axios.put(`${API}/${editingId}`, expenseData);
        setError("");
      } else {
        await axios.post(API, expenseData);
        setError("");
      }

      resetForm();
      fetchExpenses();
    } catch (err) {
      setError(err.response?.data?.message || "Operation failed.");
    }
  };

  const startEdit = (item) => {
    setForm({
      title: item.title,
      amount: item.amount,
      category: item.category,
      description: item.description || ""
    });
    setEditingId(item._id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteExpense = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    try {
      await axios.delete(`${API}/${id}`);
      fetchExpenses();
    } catch (err) {
      setError("Could not delete expense.");
    }
  };

  const total = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN");

  return (
    <main className="container">
      <header>
        <h1>SmartSpend 💰</h1>
        <p>Track your money. Manage your future.</p>
      </header>

      <section className="summary">
        <h2>Total Expenses</h2>
        <h1>₹{total.toFixed(2)}</h1>
        <p>{expenses.length} transactions</p>
      </section>

      <section className="panel">
        <h2>{editingId ? "Edit Expense" : "Add New Expense"}</h2>

        <form onSubmit={addOrUpdateExpense}>
          <input
            name="title"
            placeholder="Expense title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            name="amount"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Amount (₹)"
            value={form.amount}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            {[
              "Food",
              "Transport",
              "Entertainment",
              "Utilities",
              "Other"
            ].map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <input
            name="description"
            placeholder="Description (optional)"
            value={form.description}
            onChange={handleChange}
          />

          <button type="submit">
            {editingId ? "Update Expense" : "Add Expense"}
          </button>

          {editingId && (
            <button type="button" onClick={resetForm}>
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      {error && <p className="error">{error}</p>}

      <section className="panel">
        <h2>Recent Expenses</h2>

        {expenses.length === 0 ? (
          <p>No expenses yet. Add your first expense!</p>
        ) : (
          expenses.map(item => (
            <div className="expense" key={item._id}>
              <div>
                <strong>{item.title}</strong>
                <p>
                  {item.category} · {formatDate(item.date)}
                </p>
                {item.description && (
                  <p>{item.description}</p>
                )}
              </div>

              <div className="expense-actions">
                <strong>
                  ₹{Number(item.amount).toFixed(2)}
                </strong>

                <button
                  type="button"
                  onClick={() => startEdit(item)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="delete"
                  onClick={() => deleteExpense(item._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

export default App;
