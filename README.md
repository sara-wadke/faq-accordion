# FAQ Accordion (React + Vite)

A list of questions. Clicking a question opens its answer and closes any
other open question. Clicking the open question again closes it.

## Run it in VS Code

1. Install Node.js (v18 or newer) from https://nodejs.org
2. Open this folder in VS Code (File > Open Folder)
3. Open the terminal (Ctrl + `) and run:

       npm install
       npm run dev

4. Open the link shown in the terminal (usually http://localhost:5173)

## Project structure

    faq-accordion/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx               entry point
        ├── App.jsx                page layout
        ├── styles.css             all styling
        ├── data/faqs.js           questions and answers
        └── components/
            ├── Accordion.jsx      holds state: which question is open
            └── FAQItem.jsx        one question + its answer

## How it works

`Accordion` keeps one state value, `openId`. Each `FAQItem` gets
`isOpen = (openId === item.id)`. Clicking a question sets `openId` to that
question's id, so every other one closes on its own.
