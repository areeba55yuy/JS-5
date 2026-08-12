// CHAPTER MATH METHODS 

// ANS ONE 
// var number = +prompt("Enter a positive integer:");

// document.write("Number: " + number + "<br>");
// document.write("Round off value: " + Math.round(number) + "<br>");
// document.write("Floor value: " + Math.floor(number) + "<br>");
// document.write("Ceil value: " + Math.ceil(number));

// ANS TWO
// var number = +prompt("Enter a negative floating point number:");

// document.write("Number: " + number + "<br>");
// document.write("Round off value: " + Math.round(number) + "<br>");
// document.write("Floor value: " + Math.floor(number) + "<br>");
// document.write("Ceil value: " + Math.ceil(number));

// ANS THREE
// var number = +prompt("Enter a number:");

// document.write("Absolute value of " + number + " is " + Math.abs(number));

// ANS FOUR
// var dice = Math.floor(Math.random() * 6) + 1;

// document.write("Random dice value: " + dice);

// ANS FIVE
// var coin = Math.floor(Math.random() * 2);

// if (coin === 0) {
//     document.write(" 2 Coin value: Heads");
// } else {
//     document.write(" 1Coin value: Tails");
// }

// ANS SIX 
// var randomNumber = Math.floor(Math.random() * 100) + 1;

// document.write("Random number between 1 and 100: " + randomNumber);

// ANS SEVEN 
// var weight = prompt("Enter your weight:");

// var userweight = parseFloat(weight);

// document.write("The weight of the user is: " + userweight + " kg");

// ANS EIGHT
// var secretNumber = 2;

// var userNumber = +prompt("Enter a number between 1 and 10:");

// if (userNumber === secretNumber) {
//     document.write("Congratulations! You guessed the secret number.");
// }

// XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXCOMPLETEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX

// CHAPTER DATE METHODS

// ANS ONE 
// var currentDate = new Date();

// document.write("Current Date and Time: " + currentDate);

// ANS TWO 

// var date = new Date();

// var months = [ "January", "February", "March", "April", "May", "June", "July", "August","September", "October", "November", "December"];

// alert(months[date.getMonth()]);

// ANS THREE
// var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// var currentDay = new Date().getDay();

// alert("Today is " + days[currentDay]);

// ANS FOUR 
// var day = new Date().getDay();

// if (day === 0 || day === 6) {
//     alert("It's Fun day");
// }

// ANS FIVE
// var date = new Date().getDate();

// if (date < 16) {
//     alert("First fifteen days of the month");
// } else {
//     alert("Last days of the month");
// }

// ANS SIX
// var currentDate = new Date();

// var milliseconds = currentDate.getTime();
// var minutes = milliseconds / (1000 * 60);

// document.write("Current Date: " + currentDate + "<br>");
// document.write("Elapsed Milliseconds since Jan 1, 1970: " + milliseconds + "<br>");
// document.write("Elapsed Minutes since Jan 1, 1970: " + minutes);

// // ANS SEVEN
// var currentDate = new Date();
// var hours = currentDate.getHours();

// if (hours < 12) {
//     alert("It's AM");
// } else {
//     alert("It's PM");
// }

// ANS EIGHT
// var laterDate = new Date("December 31, 2020");

// document.write(laterDate);

// ANS NINE 
// var ramadanStart = new Date("June 18, 2015");
// var today = new Date();

// var timeDifference = today.getTime() - ramadanStart.getTime();
// var daysPassed = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

// alert("Days passed since 1st Ramadan: " + daysPassed);

// ANS TEN 
// var referenceDate = new Date();
// var beginningOf2015 = new Date("January 1, 2015");

// var secondsElapsed = (referenceDate.getTime() - beginningOf2015.getTime()) / 1000;

// document.write("Seconds elapsed since the beginning of 2015: " + secondsElapsed);

// ANS ELEVEN
// var currentDate = new Date();

// var hours = currentDate.getHours();

// currentDate.setHours(hours + 1);

// document.write(currentDate);

// ANS TWELVE
// var date = new Date();

// date.setFullYear(date.getFullYear() - 100);

// alert(date);

// ANS THIRTEEN
// var age = +prompt("Enter your age:");

// var currentYear = new Date().getFullYear();
// var birthYear = currentYear - age;

// document.write("Your age is: " + age + "<br>");
// document.write("Your birth year is: " + birthYear);

// ANS FOURTEEN
// var customerName = prompt("Enter Customer Name:");
// var units = +prompt("Enter Number of Units:");
// var chargesPerUnit = +prompt("Enter Charges per Unit:");

// var date = new Date();

// var months = [
//     "January", "February", "March", "April",
//     "May", "June", "July", "August",
//     "September", "October", "November", "December"
// ];

// var currentMonth = months[date.getMonth()];

// var netAmount = units * chargesPerUnit;
// var latePaymentSurcharge = netAmount * 0.10;
// var grossAmount = netAmount + latePaymentSurcharge;

// document.write("<h2>K-Electric Bill</h2>");
// document.write("Customer Name: " + customerName + "<br>");
// document.write("Current Month: " + currentMonth + "<br>");
// document.write("Number of Units: " + units + "<br>");
// document.write("Charges per Unit: " + chargesPerUnit.toFixed(2) + "<br>");
// document.write("Net Amount Payable (within Due Date): " + netAmount.toFixed(2) + "<br>");
// document.write("Late Payment Surcharge: " + latePaymentSurcharge.toFixed(2) + "<br>");
// document.write("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2));

// XXXXXXXXXXXXXXXXXXXXXXXXCOMPLETEXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX