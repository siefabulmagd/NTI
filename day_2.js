//Task1 - first file 
var name ="Sief";
var age = 20;
var CSIT = true;
var X = null;
var Y = undefined;


console.log(name);
console.log(age);
console.log(CSIT);
console.log(X);
console.log(Y);


console.log(typeof(name));
console.log(typeof(age));
console.log(typeof(CSIT));
console.log(typeof(X));
console.log(typeof(Y));

var firstName = "Sief Eldin", lastName = " Abou Elmagd";
console.log(firstName+ " " +lastName);
console.log(`Welcome ${firstName} ${lastName}`);



var username = "Sie_f";
var password = 123;
var Status = true;

if (username ==" "){
     alert("Username is required");
     Status=false;
}else if (password.length < 8) {
    alert("Password must be at least 8 characters");
    status=false;
}
if (Status==true){
    console.log(`username : ${username} and your password ${password} `);
    
}

//==================== TASK 2 ===========================
function checkage() {
    let name  = document.getElementById("name").value;
    let age = Number(document.getElementById("age").value);
    let years_experience = Number(document.getElementById("years").value);
    let self_rating = Number(document.getElementById("rating").value);
    var experience , rating , bonus , new_salary ;
    var salary = 15000;

    if(years_experience <2){
        experience="Junior";
    } else if (years_experience >=2 && years_experience <5){
        experience = "Mid-Level";
    }
    else if (years_experience >=5 && years_experience <10){
        experience = " Senior "
    }else if ( years_experience >= 10){
        experience = "Expert"
    }



    if (self_rating >= 9){
        rating = "Excellent";
    }else if( self_rating == 7 ||self_rating == 8 ){
        rating = "Good";
    }else if( self_rating == 6 ||self_rating == 5 ){
        rating = "Average";
    }else if (self_rating < 5 ){
        rating = "Needs Improvement"
    }else{
        console.log("Enter correct number");
    }

    

    if (years_experience >= 0 && years_experience <= 2) {
        bonus = 0.10;
    } else if (years_experience >= 3 && years_experience <= 5) {
        bonus = 0.15;
    } else if (years_experience > 5) {
        bonus = 0.20;
    } else {
        console.log("Enter correct number");
    }
    new_salary = salary + (salary * bonus);


    let currentHour = new Date().getHours();

    if (currentHour >= 9 && currentHour < 18) {
        console.log("Day Shift");
    } else {
        console.log("Night Shift");
    }


    console.log(new_salary);
    alert(new_salary);
    document.getElementById("result").innerText = new_salary;
    
}

//=================== TASK 3 ============================
for (var i = 0 ; i<11;i++){
    console.log(i);
}

for (var x=2 ; i<=20 ; x=x+2){
    console.log(x);
}

for (var y=1 ; y <16; y++ ){
    console.log(y+=y);
}
 
//===================================
let ticket = 1;
while (ticket <= 7) {
    console.log(ticket);
    ticket++;
}

//===================================
let countdown = 8;
while (countdown <= 0) {
    console.log(countdown);
    countdown--;
}

//task 6 => الصراحة مش فاهم هو ايه المطلوب بالزبط 
let user = 1;
do {
    console.log("Welcome New User");
    console.log(i);
    i++;

} while (i <= 5);


//===================================
var itemsInCart = 10;
//while OOnly
while (itemsInCart < 5) {
    console.log("Remove some items from cart");
}
//do .. while
do {
    console.log("Remove some items from cart");
} while (itemsInCart < 5);

//هنا السلة مش بتشيل غير اقل من 5 وانا قايل له فوق ان السلة 10 فـ مع 
// While => مفيش حاجة هنتطبع عشان الشرط مش متحقق
// Do..While => هنا الشرط برضو مش متحقق بس بتسمح لي اطبع مرة ع الاقل


let userName = "Ali";
let userAge = 22;
let isStudent = true;
console.log("Name:", userName ,"Type:", typeof userName);
console.log("Age:", userAge ,"Type:", typeof userAge);
console.log("Student:", isStudent ,"Type:", typeof isStudent);



//===================================

let dbPrice = 10 ;
let inputPrice = "10";
console.log(dbPrice == inputPrice);   // true
console.log(dbPrice === inputPrice);  // false بشيك علو نوع المتغيرات فهنا عندي واحد نص وواحد ارقام


//===================================
let userName = prompt("Enter your name:");
let message = `Welcome, ${userName}`;
alert(message);
console.log(message);



let Number_pieces= prompt("Enter Number of pieces");
//Number
let quantity1 = Number(quantity);
console.log(quantity1);
console.log(typeof quantity1);
// parseInt()
let quantity2 = parseInt(quantity);
console.log(quantity2);
console.log(typeof quantity2);
// +
let quantity3 = +quantity;
console.log(quantity3);
console.log(typeof quantity3);


let a = 10;
let b = 3;
console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a/b);
console.log(a%b);
console.log(a**b);



var ran_age = 20;
if(ran_age >=18){
    console.log("YOU CAN ENTER");
}else{
    console.log("Sorry, underage");   
}


let grade = 85;
if (grade >= 90) {
    console.log("A");
}
else if (grade >= 80) {
    console.log("B");
}
else if (grade >= 70) {
    console.log("C");
}
else {
    console.log("F");
}

//===================================


let result = age >= 18 ? "Adult" : "Minor";
console.log(result);

//===================================

let day = prompt("todays day");
switch (day) {
    case "Monday":
        console.log("Workday");
        break;
    case "Friday":
        console.log("Workday");
        break;
    case "Saturday":
        console.log("Weekend");
        break;
    case "Sunday":
        console.log("Weekend");
        break;
    default:
        console.log("Invalid day");
}

//===================================
var prise = 50 ;
let quantity = prompt("Quantity");
if (Quantity >=10){
    for (var ii = 1 ; ii<11;ii++){
        console.log(`number ${ii} : ${prise*ii}`);
    }
    }else{
        for(var iii =1 ; iii<= quantity ; iii++){
        console.log(`number ${ii} : ${prise*ii}`);
        }
    }


//===================================
let fileSize = Number(prompt("Enter file size:"));
if (fileSize > 0) {
    for (let i = 1; i <= fileSize; i++) {
        console.log(i);
    }} else {
    console.log("Invalid file size");
}


//===================================
let start = Number(prompt("Enter start number:"));
let end = Number(prompt("Enter end number:"));
for (let u = start; u <= end; u++) {
    if (u % 2 == 0) {
        console.log(u + " : Express");
    } 
    else {
        console.log(u + " : Normal");
    }
}


//===================================
let students = ["Ahmed", "Sief", "Sara"];
for (let n = 0; n < students.length; n++) {
    console.log("Student " + (n + 1) + ": " + students[n]);
}


//===================================
let total = 0;
for (let i = 1; i <= 5; i++) {
    let iniNum = Number(prompt("Enter expense for day " + i));
    total += iniNum;
}
let average = total / 5;
console.log(total);
console.log(average);

//===================================
let correctPin = "1234";
let trys = 1;
let pin;
while(trys < 4) {
    pin = prompt("Enter your PIN");

    if (pin === correctPin) {
        console.log("Successful");
        break;
    } 
    else {
        trys++;
        console.log("Wrong PIN");
    }
}
if (pin !== correctPin && trys === 3) {
    console.log("Login Failed");
}


//===================================
let hasAccount = true;
let isVerified = false;
console.log(!hasAccount);
console.log(!isVerified);
console.log(hasAccount && isVerified);
//اتمنى اكون فهمت صح
if (hasAccount && isVerified) {
    console.log("Welcome back");
}
else if (hasAccount && !isVerified) {
    console.log("Please verify your account");
}
else {
    console.log("Please sign up");
}



//===================================
var a = 40;
var b = 50;
var c = "60";
var d = 30;
var e = 30;
let total2 = a + b + Number(c) + d + e;
console.log(total2);

if (total2 <= 20) {
    for (let l = 1; l <= total; l++) {
        console.log(l);
    }
}
else {
    console.log("Too big to print line");
}



//=====
let n = Number(prompt("Enter number"));
let factorial = 1;

if (n < 0) {
    console.log("Error");
    alert("negative numbers not allows");
}
else {
    for (let b = n; b > 0; b--) {
        factorial *= b;
    }

    console.log(n + "! = " + factorial);
    alert(n + "! = " + factorial);
}
