const readline = require('readline-sync');

const number1 = +readline.question('Enter first number:');
const number2 = +readline.question('Enter second number:');
const number3 = +readline.question('Enter third number:');

const average = (number1 + number2 + number3)/3

console.log('\nthe average of ' + number1 + ', ' + number2 + ', ' + number3 + ' is ' + average)