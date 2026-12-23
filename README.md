# Bingo Card Generator

Make your own bingo cards: pick the colors, add a picture, change the letters and print them on A4. Every card gets its own random numbers.

Made with React and Vite.

**Demo:** https://hannesjuurma.github.io/bingo-card-generator/

## Screenshots

|                                                                     On screen                                                                     |                                                         On paper                                                          |
| :-----------------------------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------: |
| <img src="screenshots/computer.jpg" width="400" alt="Card options on the left and a page of six cards with smiling stars on a green cutting mat"> | <img src="screenshots/paper.jpg" width="400" alt="A printed page with six cards, a white edge and thin dashed cut lines"> |

## How our bingo night goes

1. Make the cards here, print them and cut along the lines.
2. Draw the numbers with [Let's Play Bingo](https://letsplaybingo.io/).
3. Keep track of the winning patterns with my [Bingo Patterns](https://hannesjuurma.github.io/bingo-patterns/).
4. Somebody shouts "Bingo!" and everybody else checks their card one more time, just in case.

## Good to know

- It supports both Estonian and English. The switch is in the top left corner.
- A page fits 2, 4, 6, 8 or 9 cards and you can print up to 20 pages at once.
- The title can be any five characters. BINGO is just a suggestion.
- Colors can be see-through. That's how the stars shine through the squares in the screenshots.
- In Chrome and Edge on a computer, you can pick a color straight from the picture with the pipette next to the color code.
- Margins and background colors are already set for printing. Just check that the print window says A4 and keep the scale at 100%.
- Printed pages get a 10 mm white edge, because most printers can't reach the edge of the paper. The cut lines show where to trim it.
- Six cards take seven cuts: three between the cards and four around them.
- A refresh won't lose your cards, but closing the tab starts from zero. The background picture has to be chosen again after a refresh.
- Dark cards look cool, but your printer's ink will notice.

## Running it yourself

You need [Node.js](https://nodejs.org/) 22.12 or newer.

```sh
npm install
npm start
```

`npm run deploy` publishes the site to GitHub Pages.

Want to change something?

- Texts in both languages are in `src/utils/words.js`.
- Page layouts are in `src/utils/pageLayouts.js`.
- The starting colors and title are at the top of `src/components/App.jsx`.
