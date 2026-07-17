// This is a simple JavaScript program that prints "Hello, World!" to the console.
console.log("Hello, World!");
// declare a var that can change
let president = "George washington";
let message = "Hello World!";
var name = "Nathan";

const TAX = 0.075;


console.log(message);
message = "Nice weather!";
//

// exercise 1
// Mubarak
// 08117283764
// Gomy code instructor

// how to name a var
//  the code below is a valid way to name a var
// message_2,  _message3 but you cant start with a number and you cant use a symbol or hyohen to name a var

// camelCase is a common way to name a var in JavaScript. For example: myVariableName

let accountNumber = 1234567890;
let myAwesomeVariable;
let my_variable_awesome;

// Const is a variable that cannot be changed
const PI = 3.142;


// algorithm to calculate area of a circle
// VAR:
//    Radius, AREA:FLOAT
//    PI:FLOAT
// BEGIN
//    READ(Radius, AREA)
//    PI := 3.142
//    AREA := PI * R * R
//    PRINT(AREA)
// END

// DIFF var,let and const
// var is function scoped, let and const are block scoped
// var can be re-declared and updated, let can be updated but not re-declared, const cannot be updated or re-declared

if (true) {
  var name = "Nathan";
}
console.log(name)

if (true) {
  let name = "Nathan";
}
console.log(name)  // Error: name is not defined

if (true) {
  var x = 10;
}
console.log(x); // 10

if (true) {
  let y = 20;
  const z = 30;
  // console.log(y);
}

// console.log(y);
// console.log(z);

// js data types
// number strings boolean NUll undefined
console.log(2 + 2);
console.log(2 + "ABC");


// Hello and Goodbye
let introduction = "Hello " + "and " + "Goodbye!";
console.log(introduction);

// print variable as a value
let greeting = "Hello, Busari!"
console.log("the message is: " + greeting);

let senator = "John";
let topic = "JavaScript";
console.log(senator + " is learning " + topic + " today");
// Output: John is learning JavaScript today

// template literals string
let senator_1 = "Abiodun";
let topic_1 = "Baking";

console.log(`${senator_1} is learning ${topic_1} today`);


let score = "10" + "30";
console.log(score);

// Boolean
let on = true;
let off = false;

// undefined
// null 
// 0
// let perimeter = null;
// let area = 0;
// console.log(area);

let n1 = 1;
let n2 = 2;

// console.log(n1 + n2);

let f = 1.2;
let z = 2.35;

// console.log(f + z);
// type coercion
// convert number from string to integer
let t = "7";
let v = 5;
let y;
// Convert t to integer
t = Number(t);
y = t + v;
// console.log(typeof y); 
// console.log(y); // 12

1 + "1" // "11"
// let a = [1 ,2] + "1"
// console.log(a); // "1,21"
// console.log(typeof(a)); // "1,21"
// true + "1" // "true1"


var i = { a: 1 } + "1" // 1
var j = "1" + { a: 1 } // "1[object Object]"
var k = true + { a: 1 } // "true[object Object]"
var l = { a: 1 } + 1 // 1

// console.log(i); // 
// console.log(j); // 
// console.log(k);
// console.log(l); //"

true + 1 // 1+1 = 2
false + 1 // 0+1 = 1

// arithmetic operators
// assigment operators
// comparison operators

// console.log(9 == 9);
// console.log(9 != 20);
// console.log(2 > 10);
// console.log(2 < 10);
// console.log(5 >= 10);
// console.log(5 <= 10);
// console.log(10 <= 10)

// console.log("ABC" == "ABC");
// console.log("ABC" == "abc");
console.log("9" == 9);
console.log("9" === 9);


// Assingnment Read about logical operators
// logical operators

// Arrays
let bird = [];
let birds = ['Owl', 'Eagle', 'Parrot', 'Falcon'];
let mixedArray = ['Bird', true, 10, 5.17]

// console.log(birds[0]);
// console.log(birds[3]);

// console.log(mixedArray[3]);
console.log(birds);

// special methods for array manipulation
birds[2] = "Underbird";
// console.log(birds)

// push() add element to the end of an array
bird.push('Turkey', 'Sparrow');
bird.push('Pigeon');
console.log(bird);

// console.log(bird[1])
// console.log(mixedArray)

// pop to remove the last element of an array
bird.pop();
console.log(bird);

// unshift() add element to the beginning of an array
let fishes = ['Salmon', 'Goldfish', 'Tuna'];

fishes.unshift('Sardine');

console.log(fishes);

// to remove in the beginning of an array we use shift()
fishes.shift();

console.log(fishes);


let pos = fishes.indexOf('Tuna');

console.log(pos)

// Exercise
// Create an array named colors that include the 'red', 'green, and 'blue' colors.

// First, add a 'black' color after the last index of the array. Then print the array.

// Next, remove the value 'red' and swap the position of 'green' and 'blue'. Print the array.

// Finally, add the color 'yellow' on the first index of the array, then print the array.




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




// functions
function greet() {
  console.log("Hello, World!");
}
greet();


// fxn parameters and arguments
//  parameters are variables that are passed into a function, while arguments are the actual values that are passed into the function when it is called.

function greet(name) {
  console.log("Hello, " + name + "!");
}
// this is how you call a parameter
greet("Bob");

function addition(z, y) {
  let sum = z + y;
  return sum;
}
let result = addition(5, 6);
console.log(result);



function regards(name = "victor") {
  console.log("Best regards, " + name + "!");
  console.log("you guide gan!.");
}
regards(); // Calls the function with the default parameter
// regards("Alice"); // Calls the function with a specific argument

function forecast(weather, name = "victor") {
  console.log(`hi, ${name}!`);
  console.log(`its  ${weather} today,right?`);

}
forecast("rainy", "dickson");


// return statement
function checkage(age) {
  if (age >= 18) {
    return "You may get a car license.";
  }
  return "You are not old enough to get a car license.";
}

console.log(checkage(20));
console.log(checkage(15));




// //  the rest parameter
// function printArguments(...args){
//   console.log(args)
// }

// function add(a,b) {
//   return a + b;
// }
// add(2,3);
// add(2,3,4,5)


function add(...numbers) {
  let total = 0;
  for (let num of numbers) {
    total += num;
  }
  return total;
}


console.log(add(2, 3));
console.log(add(2, 3, 4, 5));
console.log(add(1, 2, 3, 4, 5));




// // Arrow function
// function plusTwo(num) {
//   return num + 2
// }

// // assign it to a const, remove the name from 'fuction'
// const plusTwo = function (num) {
//   return num + 2;
// };
// // delete the word 'fuction' ,add => after the bracket
// const plusTwo = (num) => {
//   return num + 2;
// };

// const plusTwo = (num) => num + 2;
// console.log(plusTwo(67));



// const greetings = () => console.log("hello word");

// greetings();

// const greeting =() =>{
//   console.log("hello word")
//   console.log ("how are you")
// }


// const greetings = () => console.log("Hello, World!");
// greetings(); // Hello, World!

// const greetings = () => {
//     console.log("Hello, World!");
//     console.log("How are you?");
// }

// const greetings = (name, age) => `Hello ${name}, you are ${age}!`;
// console.log(greetings("Mubarak", 15)); // Hello Mubarak, you are 15!

// const printArgs = (...arguments) => console.log(arguments);
// printArgs(1, 2, 3);



// object in java-script
// Objects in JavaScript
// An object is a special data type that allows you to store more thab one value, just like an array.
// An object is a collection of properties, and a property is an association between a name (or key) and a value.
// Objects are used to store data in key-value pairs.

let array = ["Victor", "Busari", "Precious", "Dicskon", "Mr Ifeanyi"];

let bookTitle = "Javascript Introduction";
let bookAuthor = "Nathan Sebhastian";

let myBook = ["JavaScript Introduction", "Nathan Sebhastian"];

let myBook = {
    title: "JavaScript Introduction",
    author: "Nathan Sebhastian"
};
// key-value




let mybook ={
  title: ""
}





