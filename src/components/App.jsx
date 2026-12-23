import { useEffect, useState } from "react";

import Header from "./Header";
import Preview from "./Preview";
import CardOptions from "./CardOptions";
import { generateCards } from "../utils/bingoNumbers";
import { useLocalState, useSessionState } from "../utils/useStoredState";
import { WORDS } from "../utils/words";

import "./App.css";

const BLACK = { r: 0, g: 0, b: 0, a: 1 };
const WHITE = { r: 255, g: 255, b: 255, a: 1 };
const DEFAULT_TITLE = ["B", "I", "N", "G", "O"];
const DEFAULT_CARDS_PER_PAGE = 6;

function App() {
  const [language, setLanguage] = useLocalState("language", "et");
  const [cardBackgroundColor, setCardBackgroundColor] = useSessionState(
    "cardBackgroundColor",
    WHITE,
  );
  const [gridBackgroundColor, setGridBackgroundColor] = useSessionState(
    "gridBackgroundColor",
    WHITE,
  );
  const [cardTextColor, setCardTextColor] = useSessionState(
    "cardTextColor",
    BLACK,
  );
  const [gridBorderColor, setGridBorderColor] = useSessionState(
    "gridBorderColor",
    BLACK,
  );
  const [cardBackgroundImage, setCardBackgroundImage] = useState(false);
  const [cardTitle, setCardTitle] = useSessionState("cardTitle", DEFAULT_TITLE);
  const [hasEmptySpace, setHasEmptySpace] = useSessionState(
    "hasEmptySpace",
    false,
  );
  const [cardsPerPage, setCardsPerPage] = useSessionState(
    "cardsPerPage",
    DEFAULT_CARDS_PER_PAGE,
  );
  const [pageCount, setPageCount] = useSessionState("pageCount", 1);
  const [cards, setCards] = useSessionState("cards", () =>
    generateCards(DEFAULT_CARDS_PER_PAGE),
  );

  const words = WORDS[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = words.siteTitle;
  }, [language, words]);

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

  const resetDesign = () => {
    setCardBackgroundColor(WHITE);
    setGridBackgroundColor(WHITE);
    setCardTextColor(BLACK);
    setGridBorderColor(BLACK);
    setCardTitle(DEFAULT_TITLE);
    setHasEmptySpace(false);
    removeCardBackgroundImage();
  };

  return (
    <div className="app-container">
      <Header
        title={words.siteTitle}
        description={words.siteDescription}
        handleLanguageChange={setLanguage}
        language={language}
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
        handleReset={resetDesign}
        hasBackgroundImage={Boolean(cardBackgroundImage)}
        hasEmptySpace={hasEmptySpace}
        pageCount={pageCount}
        words={words}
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
        words={words}
      />
    </div>
  );
}

export default App;
