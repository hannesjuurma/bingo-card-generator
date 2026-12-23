export const pageLayouts = {
  2: { columns: 2, rows: 1, width: 297, height: 210 },
  4: { columns: 2, rows: 2, width: 210, height: 297 },
  6: { columns: 3, rows: 2, width: 297, height: 210 },
  8: { columns: 4, rows: 2, width: 297, height: 210 },
  9: { columns: 3, rows: 3, width: 210, height: 297 },
};

export const PAGE_MARGIN_MM = 10;
const CARD_MARGIN_MM = 5;

export const getSquareSize = ({ columns, rows, width, height }) => {
  const cardWidth = (width - PAGE_MARGIN_MM * 2) / columns;
  const cardHeight = (height - PAGE_MARGIN_MM * 2) / rows;

  return Math.min(
    (cardWidth - CARD_MARGIN_MM * 2) / 5,
    (cardHeight - CARD_MARGIN_MM * 2) / 6,
  );
};
