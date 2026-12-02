const readlineSync = require('readline-sync');

const min = Number(readlineSync.question('Enter minimum: '));
const max = Number(readlineSync.question('Enter maximum: '));

function generateRandomNumber(min, max) {
    return (Math.floor(Math.random() * (max - min + 1))) + min
};

console.log('Random number between ' + min + ' and ' + max + ': ' + generateRandomNumber(min, max))