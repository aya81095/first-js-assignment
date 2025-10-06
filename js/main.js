//& (1)
// var num = +window.prompt("enter a number");
// console.log(num);

//& (2)
// var num = window.prompt("enter a number");
// if (num % 3 === 0 && num % 4 === 0) {
//   console.log("Yes");
// } else {
//   console.log("No");
// }

//& (3)
// var num1 = +window.prompt("enter the first number");
// var num2 = +window.prompt("enter the second number");
// if (num1 > num2) {
//   console.log(num1);
// } else {
//   console.log(num2);
// }

//& (4)
// var num = +window.prompt("enter a number");
// if (num < 0) {
//   console.log("negative");
// } else {
//   console.log("positive");
// }

//& (5)
// var num1 = +window.prompt("enter the first number");
// var num2 = +window.prompt("enter the second number");
// var num3 = +window.prompt("enter the third number");
// if (num1 > num2 && num1 > num3) {
//   console.log(num1);
// } else if (num2 > num1 && num2 > num3) {
//   console.log(num2);
// } else {
//   console.log(num3);
// }
// if (num1 < num2 && num1 < num3) {
//   console.log(num1);
// } else if (num2 < num1 && num2 < num3) {
//   console.log(num2);
// } else {
//   console.log(num3);
// }

//& (6)
// var num = window.prompt("enter a number");
// if (num % 2 === 0) {
//   console.log("even number");
// } else {
//   console.log("odd number");
// }

//& (8)
// var char = window.prompt("enter a character");
// if (
//   char === "a" ||
//   char === "e" ||
//   char === "i" ||
//   char === "o" ||
//   char === "u" ||
//   char === "A" ||
//   char === "E" ||
//   char === "I" ||
//   char === "O" ||
//   char === "U"
// ) {
//   console.log("Vowel");
// } else {
//   console.log("Consonant");
// }

//& (9)
// var num = +window.prompt("enter a number");
// for (var i = 1; i <= num; i++) {
//   console.log(i);
// }

//& (10)
// var num = +window.prompt("enter a number");
// for (var i = 1; i <= 12; i++) {
//   console.log(num * i);
// }

//& (11)
// var num = +window.prompt("enter a number");
// for (var i = 1; i <= num; i++) {
//   if (i % 2 === 0) {
//     console.log(i);
//   }
// }

//& (12)
// var sub1 = +window.prompt("subject 1 mark:");
// var sub2 = +window.prompt("subject 2 mark:");
// var sub3 = +window.prompt("subject 3 mark:");
// var sub4 = +window.prompt("subject 4 mark:");
// var sub5 = +window.prompt("subject 5 mark:");

// var total = sub1 + sub2 + sub3 + sub4 + sub5;
// var average = total / 5;
// var percentage = (total / 500) * 100;

// console.log("total marks = " + total);
// console.log("average marks = " + average);
// console.log("percentage = " + percentage + "%");

//& (13)
// var monthNumber = +window.prompt("enter month number (1 : 12): ");
// if (monthNumber === 1) {
//   console.log("Days in month: 31");
// } else if (monthNumber === 2) {
//   console.log("Days in month: 28");
// } else if (monthNumber === 3) {
//   console.log("Days in month: 31");
// } else if (monthNumber === 4) {
//   console.log("Days in month: 30");
// } else if (monthNumber === 5) {
//   console.log("Days in month: 31");
// } else if (monthNumber === 6) {
//   console.log("Days in month: 30");
// } else if (monthNumber === 7) {
//   console.log("Days in month: 31");
// } else if (monthNumber === 8) {
//   console.log("Days in month: 31");
// } else if (monthNumber === 9) {
//   console.log("Days in month: 30");
// } else if (monthNumber === 10) {
//   console.log("Days in month: 31");
// } else if (monthNumber === 11) {
//   console.log("Days in month: 30");
// } else if (monthNumber === 12) {
//   console.log("Days in month: 31");
// } else {
//   console.log("enter the correct month number");
// }

//& (14)
// var physics = +window.prompt("physics mark:");
// var chemistry = +window.prompt("chemistry mark:");
// var biology = +window.prompt("biology mark:");
// var mathematics = +window.prompt("mathematics mark:");
// var computer = +window.prompt("computer mark:");

// var total = physics + chemistry + biology + mathematics + computer;
// var average = total / 5;
// var percentage = (total / 500) * 100;

// var grade;
// if (percentage >= 90) {
//   grade = "A";
// } else if (percentage >= 80) {
//   grade = "B";
// } else if (percentage >= 70) {
//   grade = "C";
// } else if (percentage >= 60) {
//   grade = "D";
// } else if (percentage >= 40) {
//   grade = "E";
// } else {
//   grade = "F";
// }

// console.log("percentage = " + percentage + "%");
// console.log("grade = " + grade);

// &(15)
// var month = +window.prompt("Enter month number (1-12):");
// var days;

// switch (month) {
//   case 1:
//   case 3:
//   case 5:
//   case 7:
//   case 8:
//   case 10:
//   case 12:
//     days = 31;
//     console.log("Days in month: " + days);

//     break;
//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     days = 30;
//     console.log("Days in month: " + days);
//     break;
//   case 2:
//     days = 28;
//     console.log("Days in month: " + days);
//     break;
//   default:
//     console.log("Enter a correct month number (1-12)");
// }

//& (16)
// var char = window.prompt("enter a character");
// switch (char) {
//   case "e":
//   case "a":
//   case "i":
//   case "o":
//   case "u":
//   case "A":
//   case "E":
//   case "I":
//   case "O":
//   case "U":
//     console.log("Vowel");
//     break;
//   default:
//     console.log("Consonant");
// }

// & (17)
// var num1 = +window.prompt("enter the first number");
// var num2 = +window.prompt("enter the second number");
// switch (true) {
//   case num1 > num2:
//     console.log("maximum = " + num1);
//     break;
//   case num2 > num1:
//     console.log("maximum = " + num2);
//     break;
//   default:
//     console.log("num1 = num2");

//     break;
// }

// & (18)
// var num = window.prompt("enter a number");
// switch (true) {
//   case num % 2 === 0:
//     console.log("even number");
//     break;
//   default:
//     console.log("odd number");
// }

// & (19)
// var num = +window.prompt("enter a number");
// switch (true) {
//   case num > 0:
//     console.log("positive number");
//     break;
//   case num < 0:
//     console.log("negative number");
//     break;
//   default:
//     console.log("zero");
// }

// & (20)
// var num1 = +window.prompt("enter the first number");
// var operator = window.prompt("enter the operator [+, -, *, /]");
// var num2 = +window.prompt("enter the second number");
// var result;
// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     console.log("sum = " + result);
//     break;
//   case "-":
//     result = num1 - num2;
//     console.log("sub = " + result);
//     break;
//   case "*":
//     result = num1 * num2;
//     console.log("mult = " + result);
//     break;
//   case "/":
//     result = num1 / num2;
//     console.log("div = " + result);
//     break;
//   default:
//     console.log("invalid operator");
// }
