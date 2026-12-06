# Flashcard Learning App

## 1. Initial idea

When I have to learn something for an exam, I either use paper cards or apps that are full of features I don't need and ask me to make an account. I want a small app where I can make my own decks of cards, go through them one by one, say how well I knew each one, and see at the end how I did. The cards I struggled with should come up first next time, so I spend my time on what I don't know yet.

I won't build a real repetition algorithm. A simple "needs practice first" rule is enough for this project.

## 2. Scope

Must have: the user can create, edit and delete decks, and create, edit and delete cards inside a deck. Decks and cards can be searched. The user can start a study session on a deck, see the front of a card, reveal the answer and rate it as "Needs practice", "Good" or "Easy". 
At the end of the session there is a summary with the score and the cards that need more practice. The app remembers the recent scores of each deck and which cards need practice. Starter decks can be imported from a JSON file that comes with the app. Everything the user creates is saved in localStorage.

Optional, only if I have time: a dark mode, a shuffle option for the session, exporting a deck to a JSON file.

Left out: accounts, syncing between devices, a backend, images or audio on cards, and a real spaced-repetition schedule.

## 3. User journey

The user opens the app and sees their decks. The first time, there are none, so the page suggests importing the starter decks or creating a new one.

They open a deck and see its cards. They can search for a card, add a new one, or edit and delete the existing ones.

When they press Study, the cards appear one at a time, with the cards marked "Needs practice" first. They read the front, press Reveal, read the answer and rate how well they knew it. After the last card they land on a summary page with the score, how many cards they rated in each way, and the list of cards that need practice. From there they can study again, practise only the missed cards, or go back to the deck.

Back on the decks page, each deck shows its latest score and how many cards still need practice.

## 4. Application structure

Routes:
- / is the list of decks, with search, create and import.
- /decks/:deckId is the deck page. It is a parent route, so it shows the deck title and tabs and the child pages are shown inside it.
- The index of that route shows the cards of the deck.
- /decks/:deckId/study is the study session.
- /decks/:deckId/summary is the result of the last session.
- * is the not-found page. It is also shown when the deck id in the address doesn't exist.

Pages are kept separate from reusable components.

Reusable components I plan to have: Layout, DeckList, DeckCard, DeckForm, CardList, CardItem, CardForm, SearchField, ConfirmDialog, StatusMessage (for empty, loading and error), StudyCard, RatingButtons, ProgressBar and SessionSummary.

Shared state: the decks, cards and recent sessions live in a Context, and a reducer handles the changes (add, update and delete decks and cards, rate a card, save a session, import decks). The reducer goes in its own file. The study session itself has its own small reducer, because it has a few things that change together: the queue of cards, the current position, whether the answer is revealed, and the ratings so far.

Custom hooks: useLocalStorage to read and save data, and useStudySession for the session logic.

## 5. Data model

A deck has an id, a title, a description and a list of cards.
A card has an id, a front, a back, a status (new, needs practice, good or easy) and the date it was last reviewed.
A session has an id, the deck id, the date, the total number of cards, how many were rated in each way, and the score as a percentage.

The score is the number of cards rated Good or Easy divided by the total. I only keep the last 10 sessions for each deck.

Validation: a deck title is required and can have at most 60 characters. A card needs both a front and a back, each at most 300 characters. The search can be empty (it just shows everything).

When the study queue is built, cards with "needs practice" go first, then new cards, then the rest.

## 6. Data source

There is no API. The starter decks come from a JSON file bundled with the app, and everything the user creates is saved in localStorage. Importing is done by the user with a button, and the imported decks get new ids so they can be edited normally and importing twice doesn't overwrite anything.

States to handle: a short loading state while the saved data is read when the app starts; an empty state for no decks, no cards, no search results and nothing left to practise; and an error state if the saved data in localStorage is corrupted (the user can reset it) or if the imported file is not valid.

## 7. Interface plan

Check docs/sketches/ for the interface plans made in Canva.

## 8. Accessibility plan

Every input has a visible label and every icon button has an aria-label. The whole study session must work with the keyboard only: Enter or Space reveals the answer and the rating buttons can be reached with Tab. When the answer is revealed it is announced to screen readers with a live region. Dialogs keep the focus inside and give it back when they close. Each page has one main heading. Validation errors are written next to the field, not only shown with a colour, and the ratings are shown with text as well as colour.

## 9. Testing plan

I will test the app by hand in the browser. First I go through the main journey: import the starter decks, create a deck and cards, search, run a full session, check the summary, and refresh the page to see that everything is still saved. The app has no API, so it should keep working with no internet connection, and I will check that too by turning the network off.

Then I try to break it by doing things a user is not supposed to do: an empty deck, a study session on a deck with no cards, forms with empty or too long fields, pressing buttons in a strange order or many times quickly, going back and forward in the browser during a session, an invalid import file, importing twice, broken data in localStorage, a deck id that doesn't exist and an unknown address. I will also use it with the keyboard only and on a narrow screen, and finish with npm run build and a fresh clone with npm install and npm run dev.

## 10. Task breakdown

1. Set up the project (Vite, React Router, Material UI), theme and .gitignore, and draw the sketches.
2. Layout, routes and the not-found page.
3. Data model, reducer, Context and useLocalStorage.
4. Decks page: list, create, edit, delete, search.
5. Starter JSON and import.
6. Deck page with its cards: add, edit, delete, search.
7. Study session.
8. Summary page, saving sessions and showing recent scores.
9. Accessibility and responsive pass, loading and error states.
10. Testing and cleanup.
11. README, screenshots, final check.

## 11. Changes during development

1. No separate loading state. I planned one for the start of the app, but localStorage is read instantly, so there was nothing to show. The error state for corrupted saved data is still there.

2. One storage key instead of two. Decks and sessions are saved together in a single key (flashcards.data), so they cannot get out of step.

3. Reveal and rate instead of multiple choice. My sketch showed four answer options on the study page, but I kept the plan's flow because multiple choice would need wrong answers stored on every card.

4. Sessions are saved only when finished. If the user leaves in the middle, the ratings already given stay on the cards, but no score is saved.

5. Extra accessibility details: a skip to content link, a different tab title for every page, and a hidden heading on the study page for screen readers.

## 12. Completion evidence

### Desktop screenshots

The decks page with the three starter decks after importing them:

![Decks page](screenshots/desktop-decks-page.png)

Creating a new deck, with the character counters under the fields:

![New deck form](screenshots/desktop-new-deck-form.png)

A new deck with no cards yet (empty state, and the Study button is disabled):

![Empty deck](screenshots/desktop-empty-deck.png)

The same deck after adding a card:

![Deck with a card](screenshots/desktop-deck-with-card.png)

The study page, first with only the question and then after revealing the answer:

![Study question](screenshots/desktop-study-question.png)

![Study answer](screenshots/desktop-study-answer.png)

The summary after finishing the session:

![Session summary](screenshots/desktop-session-summary.png)

Back on the decks page, searching for "W" and the deck now showing its last score and the card that needs practice:

![Search and last score](screenshots/desktop-search-and-score.png)

### Plan vs result

Must-have features: everything in the must-have list works. I can create, edit, delete and search decks and cards, study a deck with reveal and rating, see the summary, import the starter decks, and everything is saved in localStorage. The not-found page and the empty and error states are there too. The only thing I dropped was the loading state, because the data loads instantly (see section 11).

Recent scores: the last 10 sessions of each deck are saved, but the app only shows the latest one (on the summary page and as "Last score" on the deck card). I did not build a list or chart of the older scores.

Optional features: I did not do any of them (dark mode, export, shuffle). They were optional and I preferred to finish the main parts properly.

Routes and structure: the routes, pages, components, reducers and hooks ended up very close to the plan. The deck page works as a parent route with the cards, study and summary pages inside it.

Study page: it follows the plan (reveal, then rate) and not the multiple choice from my sketch.

Testing: I tested the main journey by hand in the browser: importing decks, creating a deck and a card, searching, studying, finishing a session and checking the summary and the last score on the deck.
