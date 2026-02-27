const balance = document.getElementById("balance");
const incomeEl= document.getElementById("income");
const expenseEl = document.getElementById("expense");
const transactionList = document.getElementById("transaction-list");
const form = document.getElementById("transaction-form");
const text = document.getElementById("text");
const amount= document.getElementById("amount");

const localStorageTransactions = JSON.parse(localStorage.getItem("transactions"));
let transactions = localStorage.getItem("transactions") !== null ? localStorageTransactions : [];
function addTransaction(e){
    e.preventDefault();
    if(text.value.trim() === '' || amount.value.trim() === ''){
        alert("Please enter description and amount");
        return;
    }
    const transaction = {
        id:Date.now(),
        text: text.value,
        amount: +amount.value
    };
    transactions.push(transaction);
    updateLocalStorage();
    addTransactionDOM(transaction);
    updateValues();
    text.value='';
    amount.value='';
}
function addTransactionDOM(transaction){
    const li=document.createElement("li");
    li.classList.add(transaction.amount >0 ? "income" : "expense");
    li.innerHTML=`
        ${transaction.text}
        <span>
            ${transaction.amount >0 ? "+" : ""}${transaction.amount}
            <button onclick="removeTransaction(${transaction.id})">x</button>
        </span>
    `;
    transactionList.appendChild(li);
}
function updateValues(){
    const amounts = transactions.map(t => t.amount);
    const total=amounts.reduce((acc, item) => acc + item, 0).toFixed(2);
    const income=amounts
        .filter(item => item > 0)
        .reduce((acc, item) => acc + item, 0)
        .toFixed(2);

        const expense=(
            amounts
            .filter(item => item < 0)
            .reduce((acc, item) => acc + item, 0) * -1
        ).toFixed(2);
    balance.innerText=`$${total}`;
    incomeEl.innerText=`$${income}`;
    expenseEl.innerText=`$${expense}`;
}
function removeTransaction(id){
    transactions=transactions.filter(t => t.id !== id);
    updateLocalStorage();

    transactionList.innerHTML='';
    transactions.forEach(addTransactionDOM);
    updateValues();
}
function updateLocalStorage(){
    localStorage.setItem("transactions", JSON.stringify(transactions));
}
form.addEventListener("submit", addTransaction);
function init(){
    transactionList.innerHTML='';
    transactions.forEach(addTransactionDOM);
    updateValues();
}
init();
        