let chart;

console.log("JS loaded");

// ➕ Add Expense
async function addExpense() {
    let amount = document.getElementById("amount").value;
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;


    if (!amount || !category) {
        alert("Please fill all fields");
        return;
    }

    await fetch("http://localhost:5000/expenses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            amount: Number(amount),
            category: category,
             date: date
        })
    });

    loadExpenses();
}

// 📋 Load Expenses
async function loadExpenses() {
    let res = await fetch("http://localhost:5000/expenses");
    let data = await res.json();

    let list = document.getElementById("list");
    list.innerHTML = "";

    let total = 0; // 👈 yahan add kiya
    let categoryData = {};

    data.forEach(item => {
        total += item.amount; // 👈 yahan add kiya
       categoryData[item.category] = (categoryData[item.category] || 0) + item.amount;

        list.innerHTML += `<li>
            ${item.amount} - ${item.category} (${item.date || ""})

            <button onclick="deleteExpense('${item._id}')">❌</button>
        </li>`;
    });

    document.getElementById("total").innerText = total;
    let labels = Object.keys(categoryData);
let values = Object.values(categoryData);

if (chart) {
    chart.destroy();
}

let ctx = document.getElementById("myChart").getContext("2d");

chart = new Chart(ctx, {
    type: "pie",
    data: {
        labels: labels,
        datasets: [{
            label: "Expenses",
            data: values
        }]
    }
});


     // 👈 yahan add kiya
}



// ❌ Delete Expense
async function deleteExpense(id) {
    await fetch(`http://localhost:5000/expenses/${id}`, {
        method: "DELETE"
    });

    loadExpenses();
}

// Page load pe data dikhao
loadExpenses();
