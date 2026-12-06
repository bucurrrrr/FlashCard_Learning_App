# Flashy-Flashcard Learning

A small study app where you make decks of flashcards, go through them one at a time, rate how well you knew each card, and see a summary at the end. Cards you struggled with come up first the next time you study.

It is a frontend-only project made for the Web course (project 5, Flashcard Learning App). There is no backend and no account: everything is saved in your browser.

## Features

- Create, edit and delete decks, and search them by title.
- Create, edit and delete cards inside a deck, and search them by front or back text.
- Study session: read the front of a card, reveal the answer, then rate it as Needs practice, Good or Easy.
- Cards rated "Needs practice" are shown first in the next session, followed by new cards.
- Session summary with the score, the number of cards in each rating, and the cards that still need practice.
- "Practise missed cards" mode that only shows the cards marked "Needs practice".
- Each deck shows its card count, how many cards need practice and the score of the last session. The last 10 sessions of every deck are kept.
- Import starter decks from a JSON file that comes with the app. Decks that are already in your list are skipped, so importing twice does not create duplicates.
- Everything is saved in localStorage, so it is still there after refreshing the page. No internet connection is needed once the app is loaded.
- Keyboard friendly: skip link, labelled forms and buttons, and the shortcuts 1, 2 and 3 for rating a card.
- Responsive layout with a custom Material UI theme (graph paper background).
- Empty, error and confirmation states: no decks, no cards, no search results, corrupted saved data, invalid import, and a not-found page.

## Built with

React, Vite, React Router and Material UI.

## Setup

You need Node.js 20.19 or newer (or 22.12 or newer).

npm install
npm run dev

Then open the address shown in the terminal (http://localhost:5173) or simmilar.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` checks the code with oxlint.

## Routes

- `/` the list of decks.
- `/decks/:deckId` the cards of a deck.
- `/decks/:deckId/study` the study session (add `?mode=missed` for only the cards that need practice).
- `/decks/:deckId/summary` the result of the last session.
- anything else shows the not-found page.

## Project structure

- src/pages: one file for each route
- src/components: the pieces that are reused (deck and card cards, forms, dialogs, study card, rating buttons)
- src/reducers: the decks reducer and the study session reducer
- src/context: the context that shares the decks with the whole app
- src/hooks: my custom hooks (local storage, decks, study session, page title)
- src/utils: small helpers for creating decks and cards, importing decks, ordering the study queue and calculating the score
- src/data: the starter decks (Spanish Basics, React Essentials and World Capitals) in a JSON file
- docs/plan.md: the plan I wrote before starting, with the changes I made along the way

## Data source

There is no API. The starter decks are bundled in `src/data/starterDecks.json` (read-only), and everything the user creates is saved in localStorage under the key `flashcards.data`.

## Known limitations

- Data lives only in one browser on one device. Clearing the site data deletes it, and there is no sync, export or backup.
- The "needs practice first" rule is simple on purpose. It is not a real spaced-repetition algorithm.
- A session is only saved when the last card is rated. If you leave in the middle, the cards you already rated keep their rating, but no session or score is recorded.
- Cards only have text (no images or audio).
- Only the last 10 sessions of each deck are kept.
- Automated tests were not written. The app was tested by hand, as described in the plan.
