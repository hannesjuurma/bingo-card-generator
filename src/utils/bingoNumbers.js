const getRandomInt = (min, max) => {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min); // The maximum is inclusive and the minimum is inclusive
};

const minMaxMap = [
  {
    min: 1,
    max: 15,
  },
  {
    min: 16,
    max: 30,
  },
  {
    min: 31,
    max: 45,
  },
  {
    min: 46,
    max: 60,
  },
  {
    min: 61,
    max: 75,
  },
];

const generateBingoNumbers = () => {
  let numberArr = [];

  for (let i = 0; i < 5; i++) {
    const rowArr = [];

    while (rowArr.length < 5) {
      const { min, max } = minMaxMap[i];
      const randomNumber = getRandomInt(min, max);

      if (!rowArr.includes(randomNumber)) {
        rowArr.push(randomNumber);
      }
    }

    numberArr.push(...rowArr);
  }

  return numberArr;
};

export const generateCards = (count) =>
  [...Array(count)].map(() => generateBingoNumbers());
