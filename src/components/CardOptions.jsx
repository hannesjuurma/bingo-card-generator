import Button from "./Button";
import ButtonGroup from "./ButtonGroup";
import CustomColorPicker from "./CustomColorPicker";
import InputRow from "./InputRow";
import Stepper from "./Stepper";
import Switch from "./Switch";
import UploadField from "./UploadField";
import { pageLayouts } from "../utils/pageLayouts";

import "./CardOptions.css";

const CARDS_PER_PAGE_OPTIONS = Object.keys(pageLayouts).map(Number);
const MAX_PAGES = 20;

const CardOptions = ({
  cardCount,
  cardsPerPage,
  cardTitle,
  cardBackgroundColor,
  cardTextColor,
  gridBackgroundColor,
  gridBorderColor,
  handleBackgroundChange,
  handleBackgroundRemove,
  handleCardColorChange,
  handleCardsPerPageChange,
  handleCardTitleChange,
  handleCardTextColorChange,
  handleEmptySpaceChange,
  handleGridBackgroundColorChange,
  handleGridBorderColorChange,
  handlePageCountChange,
  handleReset,
  hasBackgroundImage,
  hasEmptySpace,
  pageCount,
  words,
}) => {
  return (
    <div className="card-options">
      <div className="card-options__group">
        <fieldset className="card-options__section">
          <legend className="card-options__title">{words.cardsPerPage}</legend>
          <ButtonGroup
            onChange={handleCardsPerPageChange}
            options={CARDS_PER_PAGE_OPTIONS}
            value={cardsPerPage}
          />
        </fieldset>
        <div className="card-options__row">
          <span className="card-options__title">{words.pages}</span>
          <Stepper
            icons={["−", "+"]}
            labels={[words.fewerPages, words.morePages]}
            max={MAX_PAGES}
            onChange={handlePageCountChange}
            value={pageCount}
          >
            {pageCount}
          </Stepper>
        </div>
      </div>
      <div className="card-options__group">
        <fieldset className="card-options__section">
          <legend className="card-options__title">{words.colors}</legend>
          <div className="card-options__colors">
            <CustomColorPicker
              codeLabel={words.colorCode}
              text={words.textColor}
              handleChange={handleCardTextColorChange}
              color={cardTextColor}
            />
            <CustomColorPicker
              codeLabel={words.colorCode}
              text={words.cardColor}
              handleChange={handleCardColorChange}
              color={cardBackgroundColor}
            />
            <CustomColorPicker
              codeLabel={words.colorCode}
              text={words.squareColor}
              handleChange={handleGridBackgroundColorChange}
              color={gridBackgroundColor}
            />
            <CustomColorPicker
              codeLabel={words.colorCode}
              text={words.lineColor}
              handleChange={handleGridBorderColorChange}
              color={gridBorderColor}
            />
          </div>
        </fieldset>
        <fieldset className="card-options__section">
          <legend className="card-options__title">
            {words.backgroundPicture}
          </legend>
          <UploadField
            hasImage={hasBackgroundImage}
            onChange={handleBackgroundChange}
            onRemove={handleBackgroundRemove}
            words={words}
          />
        </fieldset>
        <fieldset className="card-options__section">
          <legend className="card-options__title">{words.title}</legend>
          <InputRow
            values={cardTitle}
            handleInputChange={handleCardTitleChange}
            label={words.titleLetter}
          />
        </fieldset>
        <Switch
          checked={hasEmptySpace}
          label={words.freeSpace}
          onChange={handleEmptySpaceChange}
        />
      </div>
      <div className="card-options__group card-options__group--actions">
        <Button onClick={() => window.print()} variant="primary">
          {words.print(cardCount)}
        </Button>
        <Button onClick={handleReset} variant="text">
          {words.reset}
        </Button>
      </div>
    </div>
  );
};

export default CardOptions;
