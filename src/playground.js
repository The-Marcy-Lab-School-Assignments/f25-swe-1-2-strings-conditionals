const {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
} = require('./from-scratch');

// Test your functions here!
console.log(measureRain(0));   
console.log(measureRain(1));  
console.log(measureRain(3));   
console.log(measureRain(5));   
console.log(measureRain(7)); 

console.log(happyBirthdayPet('snake', 0));  
console.log(happyBirthdayPet('cat', 3));    
console.log(happyBirthdayPet('cat', 5));    
console.log(happyBirthdayPet('dog', 2));    
console.log(happyBirthdayPet('dog', 7));    
console.log(happyBirthdayPet('dog', 12));  
console.log(happyBirthdayPet('hamster', 1));