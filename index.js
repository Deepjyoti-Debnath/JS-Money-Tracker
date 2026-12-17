let main = document.querySelector("#main")
let cursor = document.querySelector(".cursor")
let slide = document.querySelector(".slide")
const modeToggle = document.querySelector(".mode-toggle");

function applyTheme(theme){
    const isDark = theme === "dark";
    main.classList.toggle("dark-theme", isDark);
    modeToggle.setAttribute("aria-pressed", String(isDark));
    modeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

const savedTheme = localStorage.getItem("fintrackTheme");
applyTheme(savedTheme === "dark" ? "dark" : "light");

modeToggle.addEventListener("click", function(){
    const nextTheme = main.classList.contains("dark-theme") ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("fintrackTheme", nextTheme);
});

main.addEventListener("mousemove", function(dets){
    gsap.to(cursor, {
        x:dets.x,
        y:dets.y,
        duration:0.3
    })
})
slide.addEventListener("mouseenter", function(){
    cursor.style.backgroundColor = "white"
})
slide.addEventListener("mouseleave", function(){
    cursor.style.backgroundColor = "#7449d1"
})

const form = document.querySelector("#form");

const descriptionInput = document.querySelector("#description");

const amountInput = document.querySelector("#amount");

const typeInput = document.querySelector("#type");

const categoryInput = document.querySelector("#category");

const dateInput = document.querySelector("#date");

const balance = document.querySelector(".balance h2");

const totalIncome = document.querySelector(".total h2");

const expense = document.querySelector(".expense h2");

const formMessage = document.querySelector("#message");

const transactionList = document.querySelector(".transaction-list");

const emptyMessage = document.querySelector("#emptyMessage");

const transactionPanel = document.querySelector(".panel2");

const filterType = document.querySelector("#filterType");

const addTransaction = document.querySelector(".btn")


let transactions =[];
let currentFilter = "all";

// local storage

function saveTransations(){
    localStorage.setItem("expenseTransations", JSON.stringify(transactions));
}

// functions to read data
function loadTransactions(){
    const savedData = localStorage.getItem("expenseTransations");
    if(savedData == null){
        return;
    }
    try{
        const parsedData = JSON.parse(savedData);
        if(Array.isArray(parsedData)){
            transactions = parsedData
        }
    } catch(error){
        transactions = []
    }

}

// currency

function formatCurrency(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2
    }).format(amount);
}

// calculation

function calculateTotal(){
    const totalEarnings = transactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);
    
        const totalExpense = transactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);
    
        const Balance = totalEarnings - totalExpense;

        balance.textContent = formatCurrency(Balance);
        totalIncome.textContent = formatCurrency(totalEarnings);
        expense.textContent = formatCurrency(totalExpense);
}

// render transactions
function filterTransactions(){
    if(currentFilter == "all"){
        return transactions
    } 
    return transactions.filter(
        transaction=>transaction.type === currentFilter
    )
}

// render function = displaying
function renderTransactions(){
    transactionList.replaceChildren(emptyMessage);

    const displayTransaction = filterTransactions();

    displayTransaction.forEach(transaction => {
        const item = document.createElement("article");
        item.className = "transaction-item";

        const info = document.createElement("div");
        info.className = "transaction-info";

        const description = document.createElement("p");
        description.className = "transaction-description";
        description.textContent = transaction.description

        const meta = document.createElement("p");
        meta.className = "transaction-meta";
        meta.textContent = `${transaction.category} . ${transaction.date}`;
        info.append(description, meta);

        const right = document.createElement("div");
        right.className = "transaction-right";

        const amount = document.createElement("span");
        amount.className = `transaction-amount ${transaction.type}`;

        const sign = transaction.type === "income" ? "+" : "-";

        amount.textContent = `${sign}${formatCurrency(transaction.amount)}`;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "delete";
        deleteButton.dataset.id = transaction.id;

        right.append(amount, deleteButton);
        item.append(info, right);

        transactionList.append(item);

    });
    emptyMessage.hidden = displayTransaction.length > 0;
    transactionPanel.classList.toggle("has-transactions", transactions.length > 0);
    calculateTotal();
}

// filter transactons 

filterType.addEventListener("change", function(){
    currentFilter = filterType.value;

    renderTransactions()
})

// form submit

form.addEventListener("submit", function(event){
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    if(description == "" || !Number.isFinite(amount) || amount <= 0 || date === "")
    {
        formMessage.textContent = "Please enter valid transaction details.";
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: date,
    }
    transactions.unshift(transaction);
    saveTransations()

    form.reset();
    formMessage.textContent = "";
    
    renderTransactions()

})

transactionList.addEventListener("click", function(event){

    const deleteButton = event.target.closest(".delete-btn");

    if(!deleteButton){
        return;
    }

    const transactionId = Number(deleteButton.dataset.id);

    transactions = transactions.filter(
        transaction => transaction.id !== transactionId
    );

    saveTransations();

    renderTransactions();

});


loadTransactions();
renderTransactions()
// ----------------------------->>>>>>>>>>>>>>>>>>>

    


