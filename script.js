"use strict"

// Transaction class, blue print for creating transaction objects. 
class Transaction {
    constructor(description, type, value) {
        this.description = description;
        this.type = type;
        this.value = parseFloat(value);
    }

    getType(){
        return this.type;
    }

    getValue(){
        return this.value;
    }

    getDescription(){
        return this.description;
    }
}

// Budget class, blue print for creating budget objects. tracks the expenses and incomes in arrays
class Budget{
    constructor(){
        this.incomes = [];
        this.expenses = [];
    }

    addTransaction(transaction){
        if(transaction.getType() === 'income'){
            this.incomes.push(transaction);
        } else {
            this.expenses.push(transaction);
        }
    }

    // gets the sum of all income transactions 
    getTotalIncome(){
        let sum = 0;
        for (let i = 0; i < this.incomes.length; i++){
            sum += this.incomes[i].getValue();
        }
        return sum; 
    }

    // gets the sum of all expense transactions 
    getTotalExpenses(){
        let total = 0;
        for (let i = 0; i < this.expenses.length; i++){
            total += this.expenses[i].getValue();
        }
        return total; 
    }

    // returns total incomes - total expenses
    getBudget(){
        return this.getTotalIncome() - this.getTotalExpenses();
    }
}

// updates total budget, expense, and income
let updateTotals = () => {
    document.getElementById("income-total").textContent =
        budget.getTotalIncome().toFixed(2);

    document.getElementById("expense-total").textContent =
        budget.getTotalExpenses().toFixed(2);

    document.getElementById("budget-total").textContent =
        budget.getBudget().toFixed(2);
}

// creates html for each transaction object in the income and expense arrays
let renderTransactions = () => {
    const list = document.getElementById("transactions-list");
    list.innerHTML = "";

    budget.incomes.forEach((t, index) => {
        list.innerHTML += `
        <li class="income">
            <span>${t.getDescription()}: +$${t.getValue().toFixed(2)}</span>
            <button class="delete-btn" data-type="income" data-index="${index}">Delete</button>
        </li>`;
    });

    budget.expenses.forEach((t, index) => {
        list.innerHTML += `
        <li class="expense">
            <span>${t.getDescription()}: -$${t.getValue().toFixed(2)}</span>
            <button class="delete-btn" data-type="expense" data-index="${index}">Delete</button>
        </li>`;
    });

    // allows for deleting transactions
    deleteTransactions();
};


let deleteTransactions = () => {
    const buttons = document.querySelectorAll(".delete-btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            const type = btn.getAttribute("data-type");
            const index = parseInt(btn.getAttribute("data-index"));

            // use splice to remove 1 transaction at the desired index
            if(type === "income"){
                budget.incomes.splice(index, 1);
            } else {
                budget.expenses.splice(index, 1);
            }

            updateTotals();
            renderTransactions();
        });
    });
};

// budget logic 
const budget = new Budget(); 

document.getElementById('add-btn').addEventListener('click', () =>{
    const desc = document.getElementById("desc").value;
    const type = document.getElementById("type").value;
    const amount = document.getElementById("amount").value;
    
    // validation for description and amount
    if (!desc || !amount || isNaN(amount)) {
        alert("Please enter valid description and amount. Amount must be a number");
        return;
    }

    // create a new transaction and add it to the budget each time add button is clicked
    const t = new Transaction(desc, type, amount);
    budget.addTransaction(t);

    // updates the textContent for total income, total budget, total expenses
    updateTotals();
    
    // creates the HTML for the transactions
    renderTransactions();
});