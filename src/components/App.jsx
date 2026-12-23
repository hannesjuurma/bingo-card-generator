import { useState } from "react";

import Header from "./Header";
import Preview from "./Preview";
import CardOptions from "./CardOptions";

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
        cardTitle={cardTitle}
        cardBackgroundColor={cardBackgroundColor}
        cardTextColor={cardTextColor}
        gridBackgroundColor={gridBackgroundColor}
        gridBorderColor={gridBorderColor}
        handleBackgroundChange={updateCardBackgroundImage}
        handleBackgroundRemove={removeCardBackgroundImage}
        handleCardColorChange={updateCardBackgroundColor}
        handleCardTitleChange={updateCardTitle}
        handleCardTextColorChange={updateCardTextColor}
        handleEmptySpaceChange={toggleEmptySpace}
        handleGridBackgroundColorChange={updateGridBackgroundColor}
        handleGridBorderColorChange={updateGridBorderColor}
        hasBackgroundImage={Boolean(cardBackgroundImage)}
        hasEmptySpace={hasEmptySpace}
      />
      <Preview
        cardBackgroundColor={cardBackgroundColor}
        cardBackgroundImage={cardBackgroundImage}
        cardTextColor={cardTextColor}
        cardTitle={cardTitle}
        gridBackgroundColor={gridBackgroundColor}
        gridBorderColor={gridBorderColor}
        hasEmptySpace={hasEmptySpace}
      />
    </div>
  );
}

export default App;
