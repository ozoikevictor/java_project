// Question 1 — The Vending Machine
// Topic: selection (nested)
// A vending machine dispenses an item based on a code, but it must also check whether the customer has
// enough money. Create a variable code and a variable balance.
// •  Code A1 fi Chips, costs 300
// •  Code B2 fi Chocolate, costs 500
// •  Code C3 fi Water, costs 200
// •  Any other code fi print "Invalid code."
// The twist: once you know which item was selected, check the balance before dispensing.


// switch case
// Question 1 — The Vending Machine
// Topic: Switch Case with Nested If

let code = "c3";
let balance = 500;

switch (code) {
    case "A1":
        if (balance >= 300) {
            console.log("Chips dispensed.");
        } else {
            console.log("Insufficient balance.");
        }
        break;

    case "B2":
        if (balance >= 500) {
            console.log("Chocolate dispensed.");
        } else {
            console.log("Insufficient balance.");
        }
        break;

    case "C3":
        if (balance >= 200) {
            console.log("Water dispensed.");
        } else {
            console.log("Insufficient balance.");
        }
        break;

    default:
        console.log("Invalid code.");
}


// The computer picks a secret number between 1 and 20:
// let secret = Math.floor(Math.random() * 20) + 1;
// Instead of asking a user, make the computer guess randomly, over and over, until it finally hits the secret
// number
// 1.  Count how many guesses it took.
// 2.  Print every guess as it happens.
// 3.  When it lands, print: "Found it! The number was 14. It took 27 guesses."
// Bonus: also track the highest and lowest guess made along the way.



// while loop
// // Secret number between 1 and 20
// let secret = Math.floor(Math.random() * 20) + 1;

// let guess;
// let count = 0;

// // Initialize highest and lowest
// let highest = 0;
// let lowest = 21;

// while (guess !== secret) {
//     // Computer makes a random guess
//     guess = Math.floor(Math.random() * 20) + 1;
//     count++;

//     console.log("Guess " + count + ": " + guess);

//     // Check for highest guess
//     if (guess > highest) {
//         highest = guess;
//     }

//     // Check for lowest guess
//     if (guess < lowest) {
//         lowest = guess;
//     }
// }

// console.log("Found it! The number was " + secret + ".");
// console.log("It took " + count + " guesses.");
// console.log("Highest guess: " + highest);
// console.log("Lowest guess: " + lowest);





// Question 3 — Grade Report
// Topic: arrays + loops + selection
// You are given an array of scores:
// let scores = [45, 72, 88, 51, 39, 95, 64, 78, 30, 60];
// Loop through it and do all of the following:
// 1.  Print each score with its grade (70+ = A, 60-69 = B, 50-59 = C, below 50 = F)
// 2.  Count how many students got each grade
// 3.  Calculate and print the average score
// 4.  Print the highest and lowest score — using a loop. Do not use Math.max or Math.min.
// 5.  Print how many students passed (50 and above)




// for loop (to go through the array)
// if...else if...else (to determine the grade)

let scores = [45, 72, 88, 51, 39, 95, 64, 78, 30, 60];

let aCount = 0;
let bCount = 0;
let cCount = 0;
let fCount = 0;

let total = 0;

let highest = scores[0];
let lowest = scores[0];

let passed = 0;

for (let i = 0; i < scores.length; i++) {
    let score = scores[i];

    total += score;

    // Find highest
    if (score > highest) {
        highest = score;
    }

    // Find lowest
    if (score < lowest) {
        lowest = score;
    }

    // Check pass
    if (score >= 50) {
        passed++;
    }

    // Assign grades
    if (score >= 70) {
        console.log(score + " = A");
        aCount++;
    } else if (score >= 60) {
        console.log(score + " = B");
        bCount++;
    } else if (score >= 50) {
        console.log(score + " = C");
        cCount++;
    } else {
        console.log(score + " = F");
        fCount++;
    }
}

let average = total / scores.length;

console.log("A Grades:", aCount);
console.log("B Grades:", bCount);
console.log("C Grades:", cCount);
console.log("F Grades:", fCount);

console.log("Average Score:", average);

console.log("Highest Score:", highest);
console.log("Lowest Score:", lowest);

console.log("Students Passed:", passed);




// A classroom has 4 rows of 5 seats. 1 means the seat is occupied, 0 means it is empty.
// let seats = [
//   [1, 0, 1, 1, 0],
//   [0, 0, 1, 0, 1],
//   [1, 1, 1, 1, 1],
//   [0, 1, 0, 0, 0]
// ];
// Write a program that:
// 1.  Prints the total number of occupied seats and empty seats
// 2.  Prints how many students are in each row (e.g. "Row 0 has 3 students")
// 3.  Finds and prints the position of every empty seat (e.g. "Empty seat at row 1, column 3")
// 4.  Prints the row number of the fullest row
// 5.  Says whether the class is full — print "Class is full!" or "There are still X seats available."
// Bonus (hard): print how many students are in each column





// Classroom seating arrangement
let seats = [
    [1, 0, 1, 1, 0],
    [0, 0, 1, 0, 1],
    [1, 1, 1, 1, 1],
    [0, 1, 0, 0, 0]
];

let occupied = 0;
let empty = 0;

let fullestRow = 0;
let maxStudents = 0;

// Count students in each column (Bonus)
let columnCount = [0, 0, 0, 0, 0];

// Loop through each row
for (let i = 0; i < seats.length; i++) {

    let rowStudents = 0;

    // Loop through each seat in the row
    for (let j = 0; j < seats[i].length; j++) {

        if (seats[i][j] === 1) {
            occupied++;
            rowStudents++;
            columnCount[j]++;
        } else {
            empty++;
            console.log("Empty seat at row " + i + ", column " + j);
        }
    }

    console.log("Row " + i + " has " + rowStudents + " students");

    // Check if this is the fullest row
    if (rowStudents > maxStudents) {
        maxStudents = rowStudents;
        fullestRow = i;
    }
}

// Print totals
console.log("Total occupied seats: " + occupied);
console.log("Total empty seats: " + empty);

// Print fullest row
console.log("Fullest row is Row " + fullestRow);

// Check if class is full
if (empty === 0) {
    console.log("Class is full!");
} else {
    console.log("There are still " + empty + " seats available.");
}

// Bonus: Students in each column
for (let i = 0; i < columnCount.length; i++) {
    console.log("Column " + i + " has " + columnCount[i] + " students");
}












// Question 5 — The Multiplication Table
// Topic: nested loops
// Print a full 1 to 10 multiplication table as a grid, like this:
// 1   2   3   4   5   6   7   8   9   10
// 2   4   6   8   10  12  14  16  18  20
// 3   6   9   12  15  18  21  24  27  30
// ...
// Hint: build each row as a string inside the inner loop, then console.log the whole row after the inner loop






// Multiplication Table (1 to 10)

for (let i = 1; i <= 10; i++) {

    let row = "";

    for (let j = 1; j <= 10; j++) {

        row += (i * j) + "\t";

    }

    console.log(row);

}



// ===============================
// STRING MANIPULATION FUNCTIONS
// ===============================

// 1. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

// Example
console.log(reverseString("Victor")); // rotciV


// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

// Example
console.log(countCharacters("JavaScript")); // 10


// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// Example
console.log(capitalizeWords("i love javascript"));
// I Love Javascript


// ===============================
// ARRAY FUNCTIONS
// ===============================

// 4. Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// Example
let numbers = [5, 10, 25, 3, 8];

console.log(findMax(numbers)); // 25
console.log(findMin(numbers)); // 3


// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// Example
console.log(sumArray(numbers)); // 51


// 7. Filter Array (Even Numbers)
function filterArray(arr) {
    return arr.filter(num => num % 2 === 0);
}

// Example
console.log(filterArray(numbers)); // [10, 8]


// ===============================
// MATHEMATICAL FUNCTIONS
// ===============================

// 8. Factorial
function factorial(n) {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
}

// Example
console.log(factorial(5)); // 120


// 9. Prime Number Check
function isPrime(num) {

    if (num <= 1) {
        return false;
    }

    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

// Examples
console.log(isPrime(7)); // true
console.log(isPrime(10)); // false


// 10. Fibonacci Sequence
function fibonacci(n) {

    let sequence = [];

    if (n >= 1) sequence.push(0);
    if (n >= 2) sequence.push(1);

    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence;
}

// Example
console.log(fibonacci(10));
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]










