const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/expenseDB")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Schema
const ExpenseSchema = new mongoose.Schema({
    amount: Number,
    category: String,
    date: String
});

const Expense = mongoose.model("Expense", ExpenseSchema);

// Routes
app.get("/expenses", async (req, res) => {
    const data = await Expense.find();
    res.json(data);
});

app.post("/expenses", async (req, res) => {
    const newExpense = new Expense(req.body);
    await newExpense.save();
    res.json(newExpense);
});
app.delete("/expenses/:id", async (req, res) => {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});


app.listen(5000, () => console.log("Server running on port 5000"));
