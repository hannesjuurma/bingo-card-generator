import { useState } from "react";

import BingoCard from "./BingoCard";
import Button from "./Button";
import { generateBingoNumbers } from "../utils/bingoNumbers";

import "./Preview.css";

const CARD_COUNT = 4;

const generateCards = () =>
  [...Array(CARD_COUNT)].map(() => generateBingoNumbers());

const Preview = ({
  cardBackgroundColor,
  cardBackgroundImage,
  cardTextColor,
  cardTitle,
  gridBackgroundColor,
  gridBorderColor,
  hasEmptySpace,
  title,
}) => {
  const [cards, setCards] = useState(generateCards);

  return (
    <div className="preview">
      <h2 className="preview__title">{title}</h2>
      {cards.map((numbers, index) => (
        <BingoCard
          backgroundColor={cardBackgroundColor}
          backgroundImage={cardBackgroundImage}
          gridBackgroundColor={gridBackgroundColor}
          gridBorderColor={gridBorderColor}
          hasEmptySpace={hasEmptySpace}
          isPrintOnly={index > 0}
          key={index}
          numbers={numbers}
          textColor={cardTextColor}
          title={cardTitle}
        />
      ))}
      <Button onClick={() => setCards(generateCards())} variant="dark">
        Generate New
      </Button>
      <Button onClick={() => window.print()} variant="light">
        Print
      </Button>
    </div>
  );
};

export default Preview;
