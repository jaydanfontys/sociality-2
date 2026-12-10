# Sociality V4.5 — Welcome Edition

This is the **V4.5 Welcome Edition**, not the earlier V1 prototype. It contains the complete game from the final iteration: animated welcome screen, rules before play, compact laptop-friendly interface, original Sociality logo and board, on-board hovering concept cards, two Jokers, and original background music / sound effects.

## Open and play

1. Extract **the entire ZIP** into one folder. Do **not** move only `index.html` out of the folder.
2. Double-click **`original-standalone.html`** to play. This is the easiest option: all assets are bundled into one file.
3. To use the **editable code**, open `index.html` directly in Chrome/Edge/Brave, or open the folder in VS Code and use Live Server. Leave the `assets`, `js`, and `styles` folders beside `index.html`.
4. On the welcome screen, click **Start het spel**, read the rules, then click **Ik snap het · Spelen**. Browsers only allow background music to start after a click.

## Folder structure

```text
Sociality-V4.5-Welcome-Edition/
├── assets/
│   ├── board.webp                    Original Sociality board
│   ├── sociality-official-logo.png   Original logo from the board artwork
│   ├── cards/                        21 card fronts + 21 backs
│   ├── concepts/                     The eight collectible concept cards
│   └── audio/                        Original background music and sound effects
├── js/
│   └── game.js                       Decisions, rules, saved state and audio
├── styles/
│   └── game.css                      Board layout, animations and responsiveness
├── index.html                        Editable game's HTML entry point
├── original-standalone.html          Single-file playable game (offline)
├── package-lock.json                 Optional no-dependencies project metadata
└── README.md                         This file
```

## What the code does

- **`index.html`**: welcome screen, rules screen, original-game interface, story area, choices and card-viewer popup.
- **`styles/game.css`**: dark-plum/pink visuals, floating collected cards, small heart pawn, scrolling and laptop/mobile breakpoints, logo wink animation.
- **`js/game.js`**: 21 Skatepark story cards and branches, earned Social Quality concepts, pawn steps, win condition (finish AND 8 cards), two Jokers, saved progress, audio interactions and menus.
- **`assets/`**: original game artwork plus soundtrack and feedback sounds. Keep filenames unchanged so game code can find them.

## Where to make changes

- To adjust the welcome or rules text: `index.html`.
- To modify card size/rotation or laptop layout: `styles/game.css` (check the V4.2–V4.5 sections).
- To modify gameplay / earned concepts / choice paths: `js/game.js` (first read the `GAME` and `CONCEPTS` definitions).
- To change music volumes: `SG_AUDIO_VOLUME` in `js/game.js`.

## Gameplay to preserve

- Sociality is a cooperative decision-making game, not a dice or money game.
- Work through the Skatepark story from card 1 to card 6.
- Earn the 8 social-quality concepts: Meedoen, Erbij horen, Ertoe doen, Jezelf zijn, Collectief, Individueel, Formeel, Informeel.
- To win, reach card 6 **and** collect all eight concepts.
- The digital version provides two Jokers. When using one, already collected concepts are preserved.
- Original card images are available via **Bekijk originele kaart** without permanently occupying the story panel.

## Troubleshooting

- **Missing board / cards / logo?** Unzip all folders, then launch `index.html` from the extracted root. Alternatively open `original-standalone.html` (works without external files).
- **No music?** Click a welcome-screen button; browsers block automatic audible playback before interaction. Check the separate music / effects toggles.
- **Story cut off on a laptop?** Keep the new `styles/game.css` and scroll the page if a longer story exceeds the window. V4.5 includes compact breakpoints; avoid switching back to V4.2 CSS.
- **On a website?** This code folder is the browser version. The separately packaged WordPress/Enfold plugin is needed for shortcode installation.

## Notes

The physical game artwork is owned by its respective creators. `package-lock.json` is included to match the requested project-file organization; the browser game uses **no third-party JavaScript dependencies** and needs no Node.js installation.
