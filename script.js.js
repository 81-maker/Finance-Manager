let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("total-income");
const expenseEl = document.getElementById("total-expense");

const list = document.getElementById("transaction-list");
const currencySelect = document.getElementById("currency");

const deleteHistoryBtn = document.getElementById("delete-history");

// Full currency list + BDT added
const currencies = [
    "USD","EUR","GBP","JPY","CNY","INR","AUD","CAD","CHF","NZD",
    "ZAR","BRL","SGD","SEK","NOK","MXN","RUB","AED","HKD","KRW",
    "TRY","PLN","DKK","MYR","IDR","PHP","THB","SAR","EGP","NGN",
    "KES","GHS","BDT"
];

// Insert currencies to dropdown
currencies.forEach(cur => {
    const option = document.createElement("option");
    option.value = cur;
    option.textContent = cur;
    currencySelect.appendChild(option);
});

function updateUI() {
    list.innerHTML = "";

    let balance = 0, income = 0, expense = 0;

    transactions.forEach(t => {
        const item = document.createElement("li");
        item.classList.add(t.type);

        item.innerHTML = `
            <span>${t.description || "No Description"}</span>
            <span>${t.type === "income" ? "+" : "-"} ${t.currency} ${t.amount}</span>
        `;

        list.appendChild(item);

        if (t.type === "income") {
            income += t.amount;
            balance += t.amount;
        } else {
            expense += t.amount;
            balance -= t.amount;
        }
    });

    balanceEl.textContent = `${currencySelect.value} ${balance.toFixed(2)}`;
    incomeEl.textContent = `${currencySelect.value} ${income.toFixed(2)}`;
    expenseEl.textContent = `${currencySelect.value} ${expense.toFixed(2)}`;
}

// Add income
document.getElementById("add-income").onclick = () => {
    addTransaction("income");
};

// Add expense
document.getElementById("add-expense").onclick = () => {
    addTransaction("expense");
};

function addTransaction(type) {
    const description = document.getElementById("description").value || "";
    const amount = parseFloat(document.getElementById("amount").value);
    const currency = document.getElementById("currency").value;

    if (!amount) return;

    transactions.push({ description, amount, currency, type });

    document.getElementById("transaction-form").reset();
    saveAndUpdate();
}

// Delete history
deleteHistoryBtn.onclick = () => {
    if (confirm("Are you sure you want to delete all history?")) {
        transactions = [];
        saveAndUpdate();
    }
};

function saveAndUpdate() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateUI();
}

currencySelect.addEventListener("change", updateUI);

updateUI();