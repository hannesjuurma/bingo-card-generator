import "./BingoCard.css";

const BingoCard = ({ backgroundImage, design, numbers }) => {
  const { textColor, cardColor, squareColor, lineColor, title, hasFreeSpace } =
    design;

  return (
    <div
      className="bingo-card"
      style={{
        background: backgroundImage
          ? `url(${backgroundImage}) center center / cover no-repeat`
          : `rgba(${cardColor.r}, ${cardColor.g}, ${cardColor.b}, ${cardColor.a})`,
        color: `rgba(${textColor.r}, ${textColor.g}, ${textColor.b}, ${textColor.a})`,
      }}
    >
      <BingoGrid
        backgroundColor={squareColor}
        borderColor={lineColor}
        modifier="bingo-card__grid--header"
        values={title}
      />
      <BingoGrid
        backgroundColor={squareColor}
        borderColor={lineColor}
        hasFreeSpace={hasFreeSpace}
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
  hasFreeSpace,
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
              className={index === 12 && hasFreeSpace ? "h-hidden" : undefined}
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
