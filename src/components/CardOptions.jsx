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
  design,
  handleBackgroundChange,
  handleBackgroundRemove,
  handleCardsPerPageChange,
  handleDesignChange,
  handlePageCountChange,
  handleReset,
  hasBackgroundImage,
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
              handleChange={(textColor) => handleDesignChange({ textColor })}
              color={design.textColor}
            />
            <CustomColorPicker
              codeLabel={words.colorCode}
              text={words.cardColor}
              handleChange={(cardColor) => handleDesignChange({ cardColor })}
              color={design.cardColor}
            />
            <CustomColorPicker
              codeLabel={words.colorCode}
              text={words.squareColor}
              handleChange={(squareColor) =>
                handleDesignChange({ squareColor })
              }
              color={design.squareColor}
            />
            <CustomColorPicker
              codeLabel={words.colorCode}
              text={words.lineColor}
              handleChange={(lineColor) => handleDesignChange({ lineColor })}
              color={design.lineColor}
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
            values={design.title}
            handleInputChange={(index, letter) =>
              handleDesignChange({ title: design.title.with(index, letter) })
            }
            label={words.titleLetter}
          />
        </fieldset>
        <Switch
          checked={design.hasFreeSpace}
          label={words.freeSpace}
          onChange={() =>
            handleDesignChange({ hasFreeSpace: !design.hasFreeSpace })
          }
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
