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

const funTypes = () => {
};

const rounder = () => {
};

const formatName = () => {
};

const extractDomain = () => {
};

const startsWithVowel = () => {
};

const rotate = () => {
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
