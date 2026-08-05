var fullName = prompt("Enter your Name");

var  Remove_space = fullName.trim();
var Capitalize_words = fullName.toUpperCase();
var Minimizw_words = fullName.toLowerCase();
var Number_Characters = fullName.replace(/\s/g, "").length;

//2
var email = prompt("Enter your email");
if ( email.includes("@") && email.endsWith(".com") && !email.startsWith("@") && !email.includes(" ")
) {
    console.log("Valid Email");
} else {
    console.log("Invalid Email");
}


//3
var count = 0;
for (var ch of text.toLowerCase()) {
    if (ch === character.toLowerCase()) {
        count++;
    }
}console.log(count);

//

let sentence = "JavaScript is easy";
let targetWord = "easy";

let result = sentence.replaceAll(targetWord, "***");
console.log(result);

//

var firstName = prompt("Enter your firsName");
var lastName = prompt("Enter your lastName");
let username = (firstName + "." + lastName).toLowerCase().replace(/ /g, "");

if (username.length > 15) {
    username = username.slice(0, 15);
}
console.log(username);


//
let sentence = "NTI is great. i like NTI because NTI teaches programming.";
let word = "NTI";
let exists = sentence.includes(word);

if (exists) {
    console.log("Exists");
    console.log("First Position:", sentence.indexOf(word));
    console.log("Last Position:", sentence.lastIndexOf(word));

    let count = sentence.split(word).length - 1;
    console.log("Occurrences:", count);
} else {
    console.log("Not Found");
}


//

let sentence = prompt("Enter a sentence");
let words = sentence.split(" ");

for (let word of words) {
    let x = "";
    for (let i = word.length - 1; i >= 0; i--) {
        x += word[i];
    }
    let result = "";
    result += x + " ";
}
console.log(result.trim());


//
let phone = prompt("Enter phone number");
let hide = phone.slice(0, 4);

for (let i = 4; i < phone.length - 3; i++) {
    hide += "*";
}
hide += phone.slice(phone.length - 3);

console.log(hide);


//
let sentence = prompt("Enter your sentence");

sentence = sentence.trim();
sentence = sentence.replace(/javascript/gi, "JavaScript");
sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1);
if (!sentence.endsWith(".")) {
    sentence += ".";
}
console.log(sentence);