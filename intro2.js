// This is a simple JavaScript program that prints "Hello, World!" to the console.
console.log("Hello, World!");

console.log("Hello, welcome to the introduction!"); 
// let president = "George Washington";
// let message =   "Hello, welcome to the introduction!"
// console.log(message);
// message ="Nice weather!";
// console.log(message);

// This is a simple JavaScript program that prints "Hello, World!" to the console.
console.log("Hello, World!");
// declare a var that can change
// let president = "George washington";
// let message = "Hello World!";

// how to name a var
//  the code below is a valid way to name a var
// message_2,  _message3 but you cant start with a number and you cant use a symbol or hyohen to name a var

// camelCase is a common way to name a var in JavaScript. For example: myVariableName

// let accountNumber = "1234567890";
// let myAwesomeVariable;
// let my_variable_awesome;

// Const is a variable that cannot be changed
if (true) {
    const PI = 3.142;
}

//let area = PI * R * R;

//algorithm to calculate the area of a circle
// VAR
//   Radius, AREA:FLOAT
//   PI:FLOAT
//   BEGIN
//   AREA = PI * R * R
//   PRINT (AREA)
// END

// DIFF var, let, const
// var is function scoped, let and const are block scoped
// var can be re-declared and updated, let can be updated but not re-declared, const cannot be updated or re-declared

// if (true) {
//     var name = "ozoike victor";
//     let phone_Number = "09076124164";
//     const email = "ozoikevictor@gmail.com";
    
// }

//  if (true) {
//       let name = "John";
// }
// cnsole.log(name); // Error: name is not defined

let name_1 = "ozoike victor";
let topic = "JavaScript today";
console.log("the message is: " + name_1 + " is learning " + topic); // No error: strings are defined

// template literals
let senator_1 = "victor";
let topic_1 = "Baking";

console.log(`${senator_1} is learning ${topic_1} today`);

// Exercise

// 1. Create an array named colors that includes the "red", "green", and "blue" colors.
// 2. First, add a "black" color after the last index of the array. Then print the array.
// 3. Next, remove the value "red" and swap the position of "green" and "blue". Print the array.
// 4. Finally, add the color "yellow" on the first index of the array, then print the array.


// Step 1: Create the array
let colors = ["red", "green", "blue"];

// Step 2: Add "black" to the end
colors.push("black");
console.log(colors);
// Output: ["red", "green", "blue", "black"]

// Step 3: Remove "red"
colors.shift();

// Swap "green" and "blue"
let temp = colors[0];
colors[0] = colors[1];
colors[1] = temp;

console.log(colors);
// Output: ["blue", "green", "black"]

// Step 4: Add "yellow" to the beginning
colors.unshift("yellow");
console.log(colors);
// Output: ["yellow", "blue", "green", "black"]

alert(hello);

