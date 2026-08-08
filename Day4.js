//================= Task 1 =======================

var items = [];


function addItem(item) {
    items.push(item);
}
function readItem() {
    items.forEach(function(item) {
        console.log(item);
    });
}
function updateItem(index, newItem) {
    items[index] = newItem;
}
function deleteItem(index) {
    items.splice(index, 1);
}

addItem("Apple");
addItem("Banana");
addItem("Orange");

console.log("Items:");
readItem();
updateItem(1, "Mango");
console.log("After Update:");
readItem();
deleteItem(0);
readItem();


//======================= Task 2 =====================

function multiply(a, b) {
    return a * b;
}
function calculate(x, y, operation) {
    return operation(x, y);
}
function displayResult(result) {
    console.log(result);
}
var result = calculate(2, 6, multiply);
displayResult(result);


//=================================== Task 3 ===============================

function greetUser() {
    setTimeout(function() {
        console.log("Hello, User!");
    }, 3000);
}
greetUser();


function countdown() {
    var number = 10;
    var interval = setInterval(function() {
        console.log(number);
        number--;
        if (number === 0) {
            console.log("Time's up!");
            clearInterval(interval);
        }
    }, 1000);
}

countdown();




function countdownFiveSeconds() {
    var number = 10;
    var interval = setInterval(function() {
        console.log(number);
        number--;
    }, 1000);
    setTimeout(function() {
        clearInterval(interval);
    }, 5000);
}
countdownFiveSeconds();



var message = setTimeout(function() {
    console.log("This will be cleared!");
}, 5000);

clearTimeout(message);

