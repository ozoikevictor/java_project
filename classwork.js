// A primary school is giving different rewards based  on the student's grade:
// Students that got an A will get a Chocolate
// Students that got a B will get a Cookie
// Students that got a C will get a Candy
// For any other value, print "No reward to give."
// Create a variable named grade that will store the student's grade.
// Example output:
// You got an A, so here's a Chocolate for you!
// You got a B, here's a Cookie for you!
// You got a C, there's room for improvement and here's your Candy!

// / Store the student's grade
let grade = "A";

if (grade === "A") {
    console.log("You got an A, so here's a Chocolate for you!");
} else if (grade === "B") {
    console.log("You got a B, here's a Cookie for you!");
} else if (grade === "C") {
    console.log("You got a C, there's room for improvement and here's your Candy!");
} else {
    console.log("No reward to give.");
}







let meal = "Burger";
switch(meal){
  case "Burger":
    console.log("one Burger coming up with a side of fries!.");
    break;
  case "Pizza":
    console.log("one Pizza coming up with a side of garlic bread!");
    break;
    case "salad":
      console.log("one Salad coming up with a side of soup!");
    default:
      console.log("That meal is not on the menu.");
}






// write a program that print a half pyraid using asterisks as show below
// *
// **
// ***
// ****
// *****
for (let row = 1; row <= 5; row++) {
  let line = "";
  for (let col = 1; col <= row; col++) {
    line += "*";
  }
  console.log(line);
}






// class work
// *****
// ****
// ***
// **
// *
for (let row = 5; row >= 1; row--) {
    let line = "";
    for (let col = 1; col <= row; col++) {
        line += "*";
    }
    console.log(line);
}




//  Exercise
// Write a function named calculateSquare() that's used to calculate the area and perimeter of a square shape.
// The function accepts one parameter: the side of the square.
// The formula to calculate the area is side * side, and the formula to calculate the perimeter is 4 * side.
// The output shows the size of the square, its area, and its perimeter as follows:
// The square side is 8
// The area of the square is 64
// The perimeter of the square is 32

side = 8
area = side*side
perimeter = 4*side

function calculatesquare(side){
  
 let area =side * side
  let perimeter= 4*side
}
console.log("The square side is " + side);

console.log("The area of the square is " + area);

console.log("The perimeter of the square e is " + perimeter)









