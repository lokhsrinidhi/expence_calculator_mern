# 💰 PennyWise – Smart Personal Finance & Expense Management System

### Track Smarter. Spend Wiser. Stay Financially in Control.

![Project](https://img.shields.io/badge/Project-PennyWise-6558D3?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-HTML-orange?style=for-the-badge&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-Styling-blue?style=for-the-badge&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?style=for-the-badge&logo=javascript)
![Status](https://img.shields.io/badge/Status-Completed-success?style=for-the-badge)

## 📌 Project Overview

PennyWise is a modern, responsive and interactive personal finance management web application designed to help individuals efficiently monitor their financial activities, manage daily transactions and gain better visibility into their spending habits.

Managing personal finances manually can be difficult, especially when tracking multiple sources of income and different categories of expenses. PennyWise addresses this challenge by providing a centralized digital platform where users can record, organize, monitor and analyze their financial transactions through an intuitive dashboard.

The application automatically calculates total income, total expenses and available balance, providing instant financial updates whenever a transaction is added, modified or deleted.

Built using HTML5, CSS3 and modern JavaScript (ES6+), PennyWise combines responsive interface design, dynamic DOM manipulation, browser-based data persistence and interactive financial visualization to deliver a practical personal finance tracking experience.

## 🎯 Project Objectives

- Develop a user-friendly platform for managing personal income and expenses.
- Provide real-time financial calculations and balance monitoring.
- Organize transactions using meaningful categories.
- Help users understand their spending patterns through visual representations.
- Maintain transaction records using browser local storage.
- Implement responsive layouts for desktop, tablet and mobile devices.
- Demonstrate practical frontend development and JavaScript programming skills.

## ✨ Key Features

### 1. Interactive Financial Dashboard
- Displays total income, total expenses and available balance.
- Automatically updates financial summaries after every transaction.
- Provides a clear overview of the user's financial activity.

### 2. Income and Expense Management
- Add new income and expense transactions.
- Enter transaction descriptions, amounts, categories and dates.
- Edit existing transaction information.
- Delete unwanted transaction records.
- Distinguish income and expenses using separate visual indicators.

### 3. Smart Transaction Filtering
- Search transactions using descriptions and categories.
- Filter records by income or expense type.
- Display matching transaction records dynamically.

### 4. Category-Wise Expense Visualization
- Displays expense distribution through a doughnut chart.
- Groups spending according to transaction categories.
- Helps users identify major spending areas.
- Uses the JavaScript Canvas API for chart rendering.

### 5. Data Persistence
- Uses browser localStorage to store transaction records.
- Automatically retrieves saved transactions when the application is reopened.
- Preserves financial records after refreshing the browser.
- Does not require a separate database server.

### 6. CSV Export
- Export transaction records into CSV format.
- Download financial information for external analysis.
- Supports organized transaction reporting.

### 7. Dark and Light Mode
- Provides two visual themes.
- Allows users to switch between light and dark interfaces.
- Saves the selected theme using localStorage.

### 8. Form Validation and Error Handling
- Prevents empty transaction descriptions.
- Validates positive transaction amounts.
- Checks required transaction details.
- Displays meaningful validation messages.

### 9. Responsive User Interface
- Optimized for desktop, laptop, tablet and mobile screens.
- Uses CSS Grid and Flexbox for flexible layouts.
- Includes interactive buttons, input fields and visual feedback.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure and forms |
| CSS3 | Responsive layouts, styling and themes |
| JavaScript ES6+ | Application logic and calculations |
| DOM Manipulation | Dynamic interface updates |
| LocalStorage | Browser-based transaction persistence |
| Canvas API | Expense category visualization |
| Git | Version control |
| GitHub | Source code hosting |
| GitHub Pages | Website deployment |

## 🏗️ Project Architecture

The application follows a simple frontend architecture with three separate core files.

```text
PennyWise/
│
├── index.html
│   └── Application structure
│
├── style.css
│   └── Responsive design and themes
│
├── script.js
│   └── Application functionality
│
├── README.md
│   └── Project documentation
│
├── DEPLOYMENT_GUIDE.md
│   └── Setup and deployment instructions
│
└── .gitignore
    └── Git exclusion rules
```

## ⚙️ How the Application Works

1. The user opens the PennyWise dashboard.
2. The application retrieves previously saved transaction records from localStorage.
3. The user enters income or expense details through the transaction form.
4. JavaScript validates the submitted information.
5. Valid transactions are stored in the browser.
6. Financial summary cards are recalculated automatically.
7. The transaction list and category-wise chart are updated dynamically.
8. Users can search, filter, edit or delete transactions.
9. Financial records can be exported as CSV files.

## 🧮 Financial Calculation Logic

The application calculates the available balance using:

**Available Balance = Total Income − Total Expenses**

For example:

| Description | Amount |
|---|---:|
| Total Income | ₹1,00,000 |
| Total Expenses | ₹5,450 |
| Available Balance | ₹94,550 |

The financial summary is recalculated automatically whenever transaction records change.

## 🚀 Installation and Execution

### Prerequisites

- Visual Studio Code
- Google Chrome or another modern web browser
- Git (for version control and GitHub upload)

### Step 1: Clone the Repository

```bash
git clone https://github.com/lokhsrinidhi/expence_calculator_mern.git
```

### Step 2: Navigate to the Project

```bash
cd expence_calculator_mern
```

### Step 3: Open in Visual Studio Code

```bash
code .
```

### Step 4: Run the Application

Open `index.html` in your browser.

Alternatively, use the Live Server extension in Visual Studio Code.

**Note:** This version runs entirely in the browser. No backend server or npm installation is required.
<img width="940" height="511" alt="image" src="https://github.com/user-attachments/assets/4e21e310-aeee-464f-a2f2-3e01e427e214" />



## 🌐 Deployment

The application can be hosted using GitHub Pages.

Deployment process:

1. Upload the project source files to GitHub.
2. Open the repository Settings.
3. Navigate to Pages.
4. Select Deploy from a branch.
5. Select the `main` branch and root folder.
6. Save the configuration.
7. Access the published application through the generated GitHub Pages URL.

## 🔐 Data Storage and Privacy

PennyWise currently uses browser localStorage for transaction persistence.

- Transaction data is stored locally in the user's browser.
- No external database connection is required.
- Financial information is not automatically uploaded to a remote server.
- Data is specific to the browser and device where it was entered.

**Important:** This is a frontend demonstration project, not a secure banking or financial institution platform. Users should not store sensitive banking credentials or confidential financial information in it.

## 🔮 Future Enhancements

The project can be extended into a more comprehensive financial management platform with the following capabilities:

- User registration, login and authentication.
- MongoDB integration for persistent cloud storage.
- Node.js and Express.js backend development.
- Personal financial dashboards for multiple users.
- Monthly and yearly financial reports.
- Budget planning and spending limit alerts.
- Recurring income and expense management.
- Advanced analytics and financial trend visualization.
- PDF report generation.
- Multi-currency transaction support.
- Automatic backup and data synchronization.
- AI-powered spending insights and personalized budgeting recommendations.

## 📚 Learning Outcomes

Through this project, the following practical development concepts are demonstrated:

- Semantic HTML5 and accessible form development.
- CSS Grid, Flexbox and responsive web design.
- JavaScript variables, functions and ES6+ syntax.
- Arrow functions and array methods.
- DOM manipulation and event handling.
- Form validation and error handling.
- Browser localStorage integration.
- Dynamic data rendering.
- Canvas-based data visualization.
- Git version control and GitHub repository management.
- Static website deployment using GitHub Pages.

## 🤖 AI Assistance Disclosure

AI tools were used for initial project structuring, interface development ideas, code assistance, debugging guidance and documentation preparation. The generated code should be reviewed, tested and understood before submission. The project is being developed and tested as part of practical frontend learning.

## 👩‍💻 Author

**Project:** PennyWise – Smart Personal Finance & Expense Management System

**Developer:** Lokhsrinidhi

**Domain:** Frontend Web Development

**Technologies:** HTML5 | CSS3 | JavaScript ES6+

**Repository:** [GitHub – PennyWise](https://github.com/lokhsrinidhi/expence_calculator_mern)

---

### ⭐ Project Highlights

PennyWise demonstrates how modern frontend technologies can be combined to develop a practical, interactive and responsive personal finance management solution.

**Track every transaction. Understand every expense. Make smarter financial decisions.**
