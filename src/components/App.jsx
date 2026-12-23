import { useState } from "react";

import Header from "./Header";
import Preview from "./Preview";
import CardOptions from "./CardOptions";
import { generateCards } from "../utils/bingoNumbers";

import "./App.css";

function App() {
  const [cardBackgroundColor, setCardBackgroundColor] = useState({
    r: 255,
    g: 255,
    b: 255,
    a: 1,
  });
  const [gridBackgroundColor, setGridBackgroundColor] = useState({
    r: 255,
    g: 255,
    b: 255,
    a: 1,
  });
  const [cardTextColor, setCardTextColor] = useState({
    r: 0,
    g: 0,
    b: 0,
    a: 1,
  });
  const [gridBorderColor, setGridBorderColor] = useState({
    r: 0,
    g: 0,
    b: 0,
    a: 1,
  });
  const [cardBackgroundImage, setCardBackgroundImage] = useState(false);
  const [cardTitle, setCardTitle] = useState(["B", "I", "N", "G", "O"]);
  const [hasEmptySpace, setHasEmptySpace] = useState(false);
  const [cardsPerPage, setCardsPerPage] = useState(6);
  const [pageCount, setPageCount] = useState(1);
  const [cards, setCards] = useState(() => generateCards(6));

  const updateCardCount = (newCount) => {
    const missingCount = Math.max(newCount - cards.length, 0);

    setCards([...cards.slice(0, newCount), ...generateCards(missingCount)]);
  };

  const updateCardsPerPage = (newCardsPerPage) => {
    setCardsPerPage(newCardsPerPage);
    updateCardCount(newCardsPerPage * pageCount);
  };

  const updatePageCount = (newPageCount) => {
    setPageCount(newPageCount);
    updateCardCount(cardsPerPage * newPageCount);
  };

  const updateAllNumbers = () => {
    setCards(generateCards(cards.length));
  };

  const toggleEmptySpace = () => {
    setHasEmptySpace(!hasEmptySpace);
  };

  const updateCardTitle = (charIndex, newChar) => {
    const updatedTitle = cardTitle.map((value, index) =>
      charIndex === index ? newChar : value,
    );

    setCardTitle(updatedTitle);
  };

  const updateCardBackgroundColor = (color) => {
    setCardBackgroundColor(color);
  };

  const updateCardTextColor = (color) => {
    setCardTextColor(color);
  };

  const updateGridBackgroundColor = (color) => {
    setGridBackgroundColor(color);
  };

  const updateGridBorderColor = (color) => {
    setGridBorderColor(color);
  };

  const updateCardBackgroundImage = (e) => {
    if (e.target.files && e.target.files[0]) {
      URL.revokeObjectURL(cardBackgroundImage);
      setCardBackgroundImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const removeCardBackgroundImage = () => {
    URL.revokeObjectURL(cardBackgroundImage);
    setCardBackgroundImage(false);
  };

  return (
    <div className="app-container">
      <Header
        title="Bingo card generator"
        description="Design your cards, print them on A4 and play."
      />
      <CardOptions
        cardCount={cards.length}
        cardsPerPage={cardsPerPage}
        cardTitle={cardTitle}
        cardBackgroundColor={cardBackgroundColor}
        cardTextColor={cardTextColor}
        gridBackgroundColor={gridBackgroundColor}
        gridBorderColor={gridBorderColor}
        handleBackgroundChange={updateCardBackgroundImage}
        handleBackgroundRemove={removeCardBackgroundImage}
        handleCardColorChange={updateCardBackgroundColor}
        handleCardsPerPageChange={updateCardsPerPage}
        handleCardTitleChange={updateCardTitle}
        handleCardTextColorChange={updateCardTextColor}
        handleEmptySpaceChange={toggleEmptySpace}
        handleGridBackgroundColorChange={updateGridBackgroundColor}
        handleGridBorderColorChange={updateGridBorderColor}
        handlePageCountChange={updatePageCount}
        hasBackgroundImage={Boolean(cardBackgroundImage)}
        hasEmptySpace={hasEmptySpace}
        pageCount={pageCount}
      />
      <Preview
        cardBackgroundColor={cardBackgroundColor}
        cardBackgroundImage={cardBackgroundImage}
        cards={cards}
        cardsPerPage={cardsPerPage}
        cardTextColor={cardTextColor}
        cardTitle={cardTitle}
        gridBackgroundColor={gridBackgroundColor}
        gridBorderColor={gridBorderColor}
        handleNewNumbers={updateAllNumbers}
        hasEmptySpace={hasEmptySpace}
        pageCount={pageCount}
      />
    </div>
  );
}

export default App;
