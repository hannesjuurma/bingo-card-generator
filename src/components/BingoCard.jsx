import "./BingoCard.css";

const BingoCard = ({
  backgroundColor,
  backgroundImage,
  gridBorderColor,
  gridBackgroundColor,
  hasEmptySpace,
  isPrintOnly,
  numbers,
  textColor,
  title,
}) => {
  return (
    <div
      className={`bingo-card ${isPrintOnly ? "is-print-only" : ""}`}
      style={{
        background: backgroundImage
          ? `url(${backgroundImage}) center center / cover no-repeat`
          : `rgba(${backgroundColor.r}, ${backgroundColor.g}, ${backgroundColor.b}, ${backgroundColor.a})`,
        color: `rgba(${textColor.r}, ${textColor.g}, ${textColor.b}, ${textColor.a})`,
      }}
    >
      <BingoGrid
        backgroundColor={gridBackgroundColor}
        borderColor={gridBorderColor}
        modifier="bingo-card__grid--header"
        values={title}
      />
      <BingoGrid
        backgroundColor={gridBackgroundColor}
        borderColor={gridBorderColor}
        hasEmptySpace={hasEmptySpace}
        modifier="bingo-card__grid--numbers"
        values={numbers}
      />
    </div>
  );
};

const BingoGrid = ({
  backgroundColor,
  borderColor,
  modifier,
  values,
  hasEmptySpace,
}) => {
  return (
    <div
      style={{
        background: `rgba(${backgroundColor.r}, ${backgroundColor.g}, ${backgroundColor.b}, ${backgroundColor.a})`,
        borderColor: `rgba(${borderColor.r}, ${borderColor.g}, ${borderColor.b}, ${borderColor.a})`,
      }}
      className={`bingo-card__grid ${modifier || ""}`}
    >
      {values.map((value, index) => {
        return (
          <div
            key={index}
            className="bingo-card__square"
            style={{
              borderColor: `rgba(${borderColor.r}, ${borderColor.g}, ${borderColor.b}, ${borderColor.a})`,
            }}
          >
            <span
              className={index === 12 && hasEmptySpace ? "h-hidden" : undefined}
            >
              {value}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default BingoCard;
