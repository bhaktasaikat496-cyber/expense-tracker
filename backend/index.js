const express = require("express");
const cors = require("cors");
const path = require("path");

const { data, saveData } = require("./data");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Home page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Signup
app.post("/signup", (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please fill all fields"
        });
    }

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = data.users.find(
        user => user.email === cleanEmail
    );

    if (existingUser) {
        return res.status(400).json({
            message: "Email already registered"
        });
    }

    const newUser = {
        id:
            data.users.length > 0
                ? Math.max(...data.users.map(user => user.id)) + 1
                : 1,

        name: name.trim(),
        email: cleanEmail,
        password: password
    };

    data.users.push(newUser);

    saveData(data);

    res.status(201).json({
        message: "Signup successful"
    });
});

// Login
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Please enter email and password"
        });
    }

    const cleanEmail = email.trim().toLowerCase();

    const user = data.users.find(
        user =>
            user.email === cleanEmail &&
            user.password === password
    );

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    res.json({
        message: "Login successful",

        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    });
});

// Get expenses
app.get("/expenses/:userId", (req, res) => {
    const userId = Number(req.params.userId);

    if (!data.users.some(user => user.id === userId)) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const userExpenses = data.expenses.filter(
        expense => expense.userId === userId
    );

    res.json(userExpenses);
});

// Add expense
app.post("/expenses", (req, res) => {
    const {
        userId,
        title,
        amount,
        category,
        date
    } = req.body;

    if (
        !userId ||
        !title ||
        !amount ||
        !category ||
        !date
    ) {
        return res.status(400).json({
            message: "Please fill all expense fields"
        });
    }

    const numericUserId = Number(userId);
    const numericAmount = Number(amount);

    if (numericAmount <= 0) {
        return res.status(400).json({
            message: "Amount must be greater than 0"
        });
    }

    if (
        !data.users.some(
            user => user.id === numericUserId
        )
    ) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    const newExpense = {
        id:
            data.expenses.length > 0
                ? Math.max(
                      ...data.expenses.map(
                          expense => expense.id
                      )
                  ) + 1
                : 1,

        userId: numericUserId,
        title: title.trim(),
        amount: numericAmount,
        category,
        date
    };

    data.expenses.push(newExpense);

    saveData(data);

    res.status(201).json({
        message: "Expense added successfully",
        expense: newExpense
    });
});

// Delete expense
app.delete("/expenses/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = data.expenses.findIndex(
        expense => expense.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Expense not found"
        });
    }

    data.expenses.splice(index, 1);

    saveData(data);

    res.json({
        message: "Expense deleted successfully"
    });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(
        `Server running on port ${PORT}`
    );
});