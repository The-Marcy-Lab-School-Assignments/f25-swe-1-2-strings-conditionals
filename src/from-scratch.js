const measureRain = (inches) => {
  if (inches === 0){ 
    return 'drought'
  } else if (inches < 2){
      return 'dry'
  } else if (inches < 4) {
    return 'average'
  } else if (inches < 6) {
    return 'rainy'
  } else {
    return 'flood'
  }
};

const happyBirthdayPet = (breed, age) => {
  if (breed === 'snake') {
    return 'Hiss hiss!'
  } else if (breed === 'cat') {
    if (age < 5) {
      return 'Mew mew!'
    } else {
      return 'Meow meow!'
    }
  } else if (breed === 'dog') {
      if (age < 5) {
        return 'Arf arf!'
      } else if (age < 10){
        return 'Woof woof!'
      } else {
        return 'Boof!'
      }
  } else {
    return 'Happy birthday!'
  }
  
};

const funTypes = (jsType) => {
  if (typeof jsType === 'string') {
    return "That's just some text.";
  } else if (typeof jsType === 'number') {
    if (Number.isNaN(jsType)) {
      return "Well, now you're just showing off.";
    }
    return "That's a good number.";
  } else if (typeof jsType === 'boolean') {
    return "To bool, or not to bool?";
  } else if (typeof jsType === 'undefined') {
    return "Nothing, but I didn't set that.";
  } else if (jsType === null) {
    return "Nothing, and I did set that.";
  } else if (Array.isArray(jsType)) {
    return "I order you to be indexed.";
  } else if (typeof jsType === 'object') {
    return "Anybody got the key?";
  }
};


const rounder = (float, roundingSetting) => {
  if (roundingSetting === 'up'){
    return Math.ceil(float)
  } else if (roundingSetting === 'down'){
    return Math.floor(float)
  } else if (roundingSetting === 'honest'){
    return Math.round(float)
  } else {}
};

const formatName = (first, last) => {
  return first[0].toUpperCase() + first.slice(1).toLowerCase() + " " + last[0].toUpperCase() + last.slice(1).toLowerCase();
};


const extractDomain = (email) => {
  for (let i = 0; i <= email.length; i ++){
    return email.slice(email.indexOf('@') + 1) 
  }
};


const startsWithVowel = (str) => {
  const firstLetter = str[0].toLowerCase()
  if (firstLetter === 'a') {
    return true
  } else if (firstLetter === 'e') {
    return true 
  } else if (firstLetter === 'i') {
    return true 
  } else if (firstLetter === 'o') {
    return true 
  } else if (firstLetter === 'u') {
    return true 
  } else {
    return false
  }
};

const rotate = (str, num) => {
  for (let i = 0; i < num; i ++) {
    str = str[str.length -1] + str.slice(0, str.length -1)
  } 
  return str
};

module.exports = {
  measureRain,
  happyBirthdayPet,
  funTypes,
  rounder,
  formatName,
  extractDomain,
  startsWithVowel,
  rotate,
};
