import { useEffect, useState } from "react";

import Header from "./Header";
import Preview from "./Preview";
import CardOptions from "./CardOptions";
import { generateCards } from "../utils/bingoNumbers";
import { shrinkImage } from "../utils/shrinkImage";
import { useLocalState, useSessionState } from "../utils/useStoredState";
import { WORDS } from "../utils/words";

import "./App.css";

const BLACK = { r: 0, g: 0, b: 0, a: 1 };
const WHITE = { r: 255, g: 255, b: 255, a: 1 };
const DEFAULT_DESIGN = {
  textColor: BLACK,
  cardColor: WHITE,
  squareColor: WHITE,
  lineColor: BLACK,
  title: ["B", "I", "N", "G", "O"],
  hasFreeSpace: false,
};
const DEFAULT_CARDS_PER_PAGE = 6;

function App() {
  const [language, setLanguage] = useLocalState("language", "et");
  const [design, setDesign] = useSessionState("design", DEFAULT_DESIGN);
  const [cardBackgroundImage, setCardBackgroundImage] = useState(false);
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

  const updateDesign = (change) => {
    setDesign({ ...design, ...change });
  };

  const updateCardBackgroundImage = async (e) => {
    const image = await shrinkImage(e.target.files[0]);

    URL.revokeObjectURL(cardBackgroundImage);
    setCardBackgroundImage(URL.createObjectURL(image));
  };

  const removeCardBackgroundImage = () => {
    URL.revokeObjectURL(cardBackgroundImage);
    setCardBackgroundImage(false);
  };

  const resetDesign = () => {
    setDesign(DEFAULT_DESIGN);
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
        design={design}
        handleBackgroundChange={updateCardBackgroundImage}
        handleBackgroundRemove={removeCardBackgroundImage}
        handleCardsPerPageChange={updateCardsPerPage}
        handleDesignChange={updateDesign}
        handlePageCountChange={updatePageCount}
        handleReset={resetDesign}
        hasBackgroundImage={Boolean(cardBackgroundImage)}
        pageCount={pageCount}
        words={words}
      />
      <Preview
        cardBackgroundImage={cardBackgroundImage}
        cards={cards}
        cardsPerPage={cardsPerPage}
        design={design}
        handleNewNumbers={updateAllNumbers}
        pageCount={pageCount}
        words={words}
      />
    </div>
  );
}

export default App;
