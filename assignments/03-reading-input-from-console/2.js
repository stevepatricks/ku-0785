const readline = require('readline-sync');

const mile = +readline.question('Enter miles: ');

const ONE_KILO = 1.60934;

const milToKilo = mile * ONE_KILO

console.log('\n'+ mile + ' miles is equal to ' + milToKilo + ' kilometers')