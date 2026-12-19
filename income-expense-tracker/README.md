# PennyWise — Income & Expense Tracker

A responsive browser-based finance tracker built with **HTML5, CSS3 and vanilla JavaScript (ES6+)**. No React, framework, backend, or build step is required.

## Features

- Add income and expense transactions with description, amount, category and date.
- Live income, expense and balance summary.
- Edit and delete transactions.
- Search by description/category and filter by transaction type.
- Save transactions in browser `localStorage`.
- Expense category doughnut chart drawn with the Canvas API.
- Dark/light theme saved in the browser.
- Export transactions to CSV.
- Responsive layout for mobile, tablet and desktop.
- Accessible labels, dialog, status announcements and keyboard focus styles.

## Run locally

1. Download and extract the ZIP.
2. Open the extracted `income-expense-tracker` folder in VS Code.
3. Open `index.html` in a browser, or use the **Live Server** extension.
4. Add a transaction. Refresh the page to confirm that it is saved.

No `npm install` or server is needed.

## Project structure

```text
income-expense-tracker/
├── index.html
├── style.css
├── script.js
├── README.md
├── DEPLOYMENT_GUIDE.md
└── .gitignore
```

## Deploy with GitHub Pages

Read [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for click-by-click GitHub and deployment instructions.

## Data and privacy

Transactions are stored in the current browser's local storage. They are not uploaded to a server. Clearing browser site data or using another browser/device will not transfer the entries. Export a CSV backup when needed.

## AI assistance disclosure

AI assistance was used to generate an initial project structure, suggest interface styling, and explain/debug JavaScript patterns. Review, test and understand the code before submitting it. Update this section to accurately describe your own use and changes.

## Viva preparation

Be ready to explain:
- How the form submit event is handled and validated.
- Why `const` and `let` are used.
- How `reduce()` calculates totals.
- How `filter()` searches and filters transactions.
- How `localStorage` saves and loads data.
- How event delegation handles edit/delete buttons.
- How media queries make the layout responsive.
- How CSV export creates a downloadable Blob.
