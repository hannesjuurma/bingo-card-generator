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
}) => {
  const [cards, setCards] = useState(generateCards);

  return (
    <div className="preview">
      <Button onClick={() => setCards(generateCards())} variant="secondary">
        New numbers for all
      </Button>
      <div className="preview__sheet">
        {cards.map((numbers, index) => (
          <BingoCard
            backgroundColor={cardBackgroundColor}
            backgroundImage={cardBackgroundImage}
            gridBackgroundColor={gridBackgroundColor}
            gridBorderColor={gridBorderColor}
            hasEmptySpace={hasEmptySpace}
            key={index}
            numbers={numbers}
            textColor={cardTextColor}
            title={cardTitle}
          />
        ))}
      </div>
    </div>
  );
};

export default Preview;
