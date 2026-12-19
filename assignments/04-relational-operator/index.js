const readline = require('readline-sync');

const firstNum = +readline.question('Enter first number:');
const secondNum = +readline.question('Enter second number:');
const answer = +readline.question(`What is ${firstNum} + ${secondNum} ? `);

const sum = firstNum + secondNum;

console.log(`${firstNum} + ${secondNum} = ${answer} is ${answer === sum} `);