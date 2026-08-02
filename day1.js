//task1
console.log("JS is running successfully");

//2
alert("JS is running successfully!");


//3
let productName = "Laptop";
let price = 15000;
let isAvailable = true;

console.log(typeof productName);
console.log(typeof price);
console.log(typeof isAvailable);

//4
document.getElementById("mainTitle").innerHTML = "Practice Time";

//5
let city = "Cairo";
let country = "Egypt";
console.log(city + " "+country);

let Location=console.log(`${city} - ${country}`);  //6

//7 
let quantity = 3;
let itemPrice = 120;

console.log("Total:", 360);
console.log("Difference:" ,40);
console.log("Mult",120*3);
console.log("Division",itemPrice / quantity);
console.log("Remainder",itemPrice % quantity);
console.log(2 ** quantity);

//8
let Color = prompt("Enter your favorite color");
console.log("Your favorite color is:" +" "+ color);

//9 
let score = 20;
let textScore = "20";
console.log(score == textScore); // True => هنا بتركز ع القيمة لكل متغير فـ الاتنين 20 وهما مساويين لبعض فتمام
console.log(score === textScore);//False => هنا في اتنين كونديشن لازم يتحققوا التساوي + نوع كل متغير وهنا عندي واحدة نص وواحدة رقم فخطأ

//10
let value = prompt("Enter the units :");
let quantity1 = Number(value);
console.log(typeof quantity1);
let quantity3 = +value;
console.log(typeof quantity3);
let quantity2 = parseInt(value);
console.log(typeof quantity2);

//11
let fruits = ["apple", "banana", "mango"];
console.log(fruits[1]);
fruits[1]="orange";
fruits.push("grape");
console.log(fruits);

//12
let course = {
    title: "NTI",
    hours: 90,
    level: "Beginner"
};

course.title = "iteda";
console.log(course.hours);
console.log(course);

//13
let hasAccount = true;
let isVerified = false;
console.log(hasAccount && isVerified);
console.log(hasAccount || isVerified);
console.log(!isVerified);

//14
let balance = 50;
balance += 30; 
balance *= 2;  
balance -= 20; 
console.log(balance);

//15
let hotelName = prompt("hotel name");
let nights = prompt("number of nights");
let confirmed = confirm("confirmed?");
let message = `hotel: ${hotelName}, Nights: ${nights}, confirmed: ${confirmed}`;
alert(message);
console.log(message);
//16'
console.log(2 + 8 + "0"); //100
console.log("2" + 8 + 0);//280 زي اللي كانت في المحاضرة
console.log(2 + "8" + 0);//280

//17

var city1 = "Alex";
var city2 = city1;
city2 = "Giza"; // في update حصل هنا 
console.log(city1, city2); // Alex Giza

var car1 = { brand: "Toyota" };
var car2 = car1;
car2.brand = "Honda";
console.log(car1, car2); // هيا زي اللي فوق بس مكتوب في السؤال اللي بعده اني مخلهاش تأثر فأكيد هتأثر :)
//Honda  Honda


//18
let mixedBag = ["Sief",20,true,null,undefined,{ uni: "E-JUST" },[1, 2, 3] ];
console.log(typeof mixedBag[0]);
console.log(typeof mixedBag[1]); 
console.log(typeof mixedBag[2]); 
console.log(typeof mixedBag[3]); // object
console.log(typeof mixedBag[4]); 
console.log(typeof mixedBag[5]);
console.log(typeof mixedBag[6]); 

//انا بحثت على موضوع => null ﻫﺘﻄﻠﻊ "object"  
 // historical bug  => عشان البرنامج ميوقفش


 //19
let customerName = prompt("customer name");
let orderPrice = Number(prompt("order price"));
let isPaid = confirm("completed?");
let message = `Customer: ${customerName}, Price: ${orderPrice}, Paid: ${isPaid}`;
console.log(message);
alert(message);
document.getElementById("result").innerText = message;

//20
let num1 = Number(prompt("Enter the first number:"));
let num2 = Number(prompt("Enter the second number:"));
console.log(`${num1}+${num2}=${num1 + num2}`);
console.log(`${num1}-${num2}=${num1 - num2}`);
console.log(`${num1}*${num2}=${num1 * num2}`);
console.log(`${num1}/${num2}=${num1 / num2}`);
console.log(`${num1}%${num2}=${num1 % num2}`);
console.log(`${num1}**${num2}=${num1 ** num2}`);

//21
var a = 40;
var b = 50;
var c = "60"; //=>المشكلة هنا بنجمل string with number 
var d = 30;
var e = 30;
console.log(a + b + c + d + e);// console.log(a + b + Number(c) + d + e);

//22
function makeInvoiceLine(item, qty, paid) {
    return `Invoice => Item: ${item} | Qty: ${qty} | Paid: ${paid}`;
}
let item = prompt("item name:");
let qty = Number(prompt("quantity:"));
let paid = confirm("paid?");

let result = makeInvoiceLine(item, qty, paid);
console.log(result);
document.getElementById("result").innerHTML = result;

//23
function saveUsername() {
    let username = document.getElementById("username").value;
    let result = document.getElementById("result");

    if (username == "") {
        result.innerHTML = "Username is required";
    } else {
        result.innerHTML = "Saved successfully: " + username;

        console.log({username: username , status: "saved"
        });}
}

//24
var a = "15";
var b = 15;
var c = null;
var d;
var e = [15];
var f = { value: 15 };

console.log(`a: ${a} | ${typeof a} | ==15: ${a == 15} | ===15: ${a === 15}`);
console.log(`a: ${b} | ${typeof b} | ==15: ${b == 15} | ===15: ${b === 15}`);
console.log(`a: ${c} | ${typeof c} | ==15: ${c == 15} | ===15: ${c === 15}`);
console.log(`a: ${d} | ${typeof d} | ==15: ${d == 15} | ===15: ${d === 15}`);
console.log(`a: ${e} | ${typeof e} | ==15: ${e == 15} | ===15: ${e === 15}`);

//25
let productName = prompt("product name");
let brand = prompt("brand");
let price = Number(prompt("price "));
let category = prompt("category ");
let inStock = confirm("in stock?");

let productInfo = {
    productName: productName,
    brand: brand,
    price: price,
    category: category,
    inStock: inStock
};

let message = `Product: ${productName} , Brand: ${brand} , Price: ${price} ,Category: ${category} ,In Stock: ${inStock}`;
document.getElementById("mainTitle").innerHTML = "Product Card";
document.getElementById("result").innerHTML = message;
alert(message);
console.log(productInfo);
console.log(productInfo.productName[0]); //first letter