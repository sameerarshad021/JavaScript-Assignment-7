// MATH METHODS

// 1. Write a program that takes a positive integer from user & 
// display the following in your browser. 
// a. number 
// b. round off value of the number 
// c. floor value of the number 
// d. ceil value of the number 

var num = parseFloat(prompt("Enter a positive number"));

document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));

// 2. Write a program that takes a negative floating point 
// number from user & display the following in your browser. 
// a. number 
// b. round off value of the number 
// c. floor value of the number 
// d. ceil value of the number

var num = parseFloat(prompt("Enter a negative floating point number"));

document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));

// 3. Write a program that displays the absolute value of a 
// number. 
// E.g. absolute value of -4 is 4 & absolute value of 5 is 5

var num = parseInt(prompt("Enter a number"));

document.write("Number: " + num + "<br>");
document.write("Absolute value: " + Math.abs(num));

// 4. Write a program that simulates a dice using random() 
// method of JS Math class. Display the value of dice in your 
// browser.:

var dice = Math.floor(Math.random() * 6) + 1;

document.write("Random Dice Value: " + dice);

// 5. Write a program that simulates a coin toss using random() 
// method of JS Math class. Display the value of coin in your 
// browser

var coin = Math.floor(Math.random() * 2) + 1;

if (coin === 1) {
    document.write("Random Coin Value: Heads");
} else {
    document.write("Random Coin Value: Tails");
}

// 6. Write a program that shows a random number between 1 
// and 100 in your browser.

var randomNum = Math.floor(Math.random() * 100) + 1;

document.write("Random Number between 1 and 100: " + randomNum);

// 7. Write a program that asks the user about his weight. Parse 
// the user input and display his weight in your browser. 
// Possible user inputs can be: 
// a. 50 
// b. 50kgs 
// c. 50.2kgs 
// d. 50.2kilograms

var weightInput = prompt("Enter your weight");
var weight = parseFloat(weightInput);

document.write("Your weight is: " + weight + " kgs");

// 8. Write a program that stores a random secret number from 
// 1 to 10 in a variable. Ask the user to input a number 
// between 1 and 10. If the user input equals the secret 
// number, congratulate the user.

var secretNumber = Math.floor(Math.random() * 10) + 1;

var userGuess = parseInt(prompt("Guess the secret number (1 to 10):"));

if (userGuess === secretNumber) {
    document.write("Congratulations! You guessed the correct number 🎉");
} else {
    document.write("Sorry! The secret number was " + secretNumber);
}