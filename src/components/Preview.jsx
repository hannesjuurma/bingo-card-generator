import { useState } from "react";

import BingoCard from "./BingoCard";
import Button from "./Button";
import Stepper from "./Stepper";
import { getSquareSize, pageLayouts } from "../utils/pageLayouts";

import "./Preview.css";

const Preview = ({
  cardBackgroundImage,
  cards,
  cardsPerPage,
  design,
  handleNewNumbers,
  pageCount,
  words,
}) => {
  const [selectedPage, setSelectedPage] = useState(1);

  const currentPage = Math.min(selectedPage, pageCount);
  const layout = pageLayouts[cardsPerPage];
  const orientation = layout.width > layout.height ? "landscape" : "portrait";

  return (
    <div className="preview">
      <style>{`@page { size: A4 ${orientation}; margin: 0; }`}</style>
      <div className="preview__toolbar">
        {pageCount > 1 ? (
          <Stepper
            icons={["‹", "›"]}
            labels={[words.previousPage, words.nextPage]}
            max={pageCount}
            onChange={setSelectedPage}
            value={currentPage}
          >
            {words.page(currentPage, pageCount)}
          </Stepper>
        ) : null}
        <Button onClick={handleNewNumbers} variant="secondary">
          {words.newNumbers}
        </Button>
      </div>
      {[...Array(pageCount)].map((value, pageIndex) => (
        <div
          className={`preview__sheet ${pageIndex + 1 === currentPage ? "" : "is-print-only"}`}
          key={pageIndex}
          style={{
            "--columns": layout.columns,
            "--rows": layout.rows,
            "--page-width": layout.width,
            "--page-height": layout.height,
            "--square-size": getSquareSize(layout),
          }}
        >
          {cards
            .slice(pageIndex * cardsPerPage, (pageIndex + 1) * cardsPerPage)
            .map((numbers, index) => (
              <BingoCard
                backgroundImage={cardBackgroundImage}
                design={design}
                key={index}
                numbers={numbers}
              />
            ))}
        </div>
      ))}
    </div>
  );
};

export default Preview;
