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
}) => {
  return (
    <div className="card-options">
      <div className="card-options__group">
        <fieldset className="card-options__section">
          <legend className="card-options__title">Cards per page</legend>
          <ButtonGroup
            onChange={handleCardsPerPageChange}
            options={CARDS_PER_PAGE_OPTIONS}
            value={cardsPerPage}
          />
        </fieldset>
        <div className="card-options__row">
          <span className="card-options__title">Pages</span>
          <Stepper
            icons={["−", "+"]}
            labels={["One page less", "One page more"]}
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
          <legend className="card-options__title">Colors</legend>
          <div className="card-options__colors">
            <CustomColorPicker
              text="Text"
              handleChange={handleCardTextColorChange}
              color={cardTextColor}
            />
            <CustomColorPicker
              text="Card"
              handleChange={handleCardColorChange}
              color={cardBackgroundColor}
            />
            <CustomColorPicker
              text="Squares"
              handleChange={handleGridBackgroundColorChange}
              color={gridBackgroundColor}
            />
            <CustomColorPicker
              text="Lines"
              handleChange={handleGridBorderColorChange}
              color={gridBorderColor}
            />
          </div>
        </fieldset>
        <fieldset className="card-options__section">
          <legend className="card-options__title">Background picture</legend>
          <UploadField
            hasImage={hasBackgroundImage}
            onChange={handleBackgroundChange}
            onRemove={handleBackgroundRemove}
          />
        </fieldset>
        <fieldset className="card-options__section">
          <legend className="card-options__title">Title</legend>
          <InputRow
            values={cardTitle}
            handleInputChange={handleCardTitleChange}
          />
        </fieldset>
        <Switch
          checked={hasEmptySpace}
          label="Free space in the middle"
          onChange={handleEmptySpaceChange}
        />
      </div>
      <div className="card-options__group card-options__group--actions">
        <Button onClick={() => window.print()} variant="primary">
          Print {cardCount} cards
        </Button>
        <Button onClick={handleReset} variant="text">
          Reset design
        </Button>
      </div>
    </div>
  );
};

export default CardOptions;
