import Button from "./Button";
import CustomColorPicker from "./CustomColorPicker";
import InputRow from "./InputRow";
import Switch from "./Switch";
import UploadField from "./UploadField";

import "./CardOptions.css";

const CardOptions = ({
  cardTitle,
  cardBackgroundColor,
  cardTextColor,
  gridBackgroundColor,
  gridBorderColor,
  handleBackgroundChange,
  handleBackgroundRemove,
  handleCardColorChange,
  handleCardTitleChange,
  handleCardTextColorChange,
  handleEmptySpaceChange,
  handleGridBackgroundColorChange,
  handleGridBorderColorChange,
  hasBackgroundImage,
  hasEmptySpace,
}) => {
  return (
    <div className="card-options">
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
      <Button onClick={() => window.print()} variant="primary">
        Print cards
      </Button>
    </div>
  );
};

export default CardOptions;
