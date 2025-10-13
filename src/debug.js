const coolnessGauge = (numOfFridges) => {
  return numOfFridges > 3 ? 'You are downright chilly!' : 'You need more fridges.';
};

const funkoPopAddictionLevel = (numOfFunkoPops) => {
  if (numOfFunkoPops >= 31) {
    return 'You need an intervention!!!';
  } else if (numOfFunkoPops >= 21) {
    return 'You need help!';
  } else if (numOfFunkoPops >= 11) {
    return 'You have a problem.';
  } else if (numOfFunkoPops >= 1) {
    return 'Only a few? Keep having fun!';
  } else {
    return 'No pops? Maybe try one.';
  }
};


const returnPositiveNegativeZero = (num) => {
  return num === 0 ? 'Zero' : num > 0 ? 'Positive' : 'Negative';
};

module.exports = {
  coolnessGauge,
  funkoPopAddictionLevel,
  returnPositiveNegativeZero,
};
