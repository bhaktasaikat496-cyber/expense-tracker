// Get logged-in user

const userData =
    localStorage.getItem("user");

if (!userData) {
    window.location.href = "login.html";
}

const user =
    JSON.parse(userData);


// Show username

document.getElementById("welcome").textContent =
    "Hello, " + user.name;


// Expense form

const expenseForm =
    document.getElementById("expenseForm");


// Get expenses

async function getExpenses() {

    try {

        const response = await fetch(
            "/expenses/" +
                            user.id
        );

        const expenses =
            await response.json();

        showExpenses(expenses);

    } catch (error) {

        console.log(error);

    }
}


// Display expenses

function showExpenses(expenses) {

    const expenseList =
        document.getElementById("expenseList");

    expenseList.innerHTML = "";

    let total = 0;

    if (expenses.length === 0) {

        expenseList.innerHTML =
            "<p>No expenses yet.</p>";

    }

    expenses.forEach(function (expense) {

        total += expense.amount;

        const div =
            document.createElement("div");

        div.className = "expense";

        div.innerHTML = `

            <div>
                <h3>${expense.title}</h3>

                <p>
                    ${expense.category}
                    |
                    ${expense.date}
                </p>
            </div>

            <div>

                <strong>
                    ₹${expense.amount}
                </strong>

                <button
                    class="delete"
                    onclick="deleteExpense(${expense.id})"
                >
                    Delete
                </button>

            </div>

        `;

        expenseList.appendChild(div);

    });

    document.getElementById("total").textContent =
        "₹" + total;
}


// Add expense

expenseForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        const title =
            document.getElementById("title").value;

        const amount =
            document.getElementById("amount").value;

        const category =
            document.getElementById("category").value;

        const date =
            document.getElementById("date").value;

        try {

            const response = await fetch(
                "/expenses",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        userId: user.id,

                        title: title,

                        amount: amount,

                        category: category,

                        date: date

                    })
                }
            );

            const data =
                await response.json();

            if (!response.ok) {

                document.getElementById(
                    "message"
                ).textContent =
                    data.message;

                return;
            }

            document.getElementById(
                "message"
            ).textContent =
                "Expense added successfully!";

            expenseForm.reset();

            getExpenses();

        } catch (error) {

            console.log(error);

        }
    }
);


// Delete expense

async function deleteExpense(id) {

    try {

        await fetch(
            "/expenses/" + id,
            {
                method: "DELETE"
            }
        );

        getExpenses();

    } catch (error) {

        console.log(error);

    }
}


// Logout

document
    .getElementById("logout")
    .addEventListener(
        "click",
        function () {

            localStorage.removeItem("user");

            window.location.href =
                "login.html";

        }
    );


// Load expenses

getExpenses();