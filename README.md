# Expense Tracker 💰

A lightweight, responsive web-based expense tracker that helps you manage your finances with ease. Track your income and expenses in real-time with persistent local storage.

## Features

- 📊 **Real-time Balance Tracking** - Instantly see your total balance, income, and expenses
- ➕ **Easy Transaction Management** - Add income (positive values) and expenses (negative values)
- 🗑️ **Remove Transactions** - Delete any transaction from your history
- 💾 **Persistent Storage** - All transactions are automatically saved to your browser's local storage
- 📱 **Responsive Design** - Beautiful, clean interface that works on all devices
- 🎨 **Visual Categorization** - Income and expenses are color-coded for quick identification

## How to Use

1. **Clone or download** this repository to your local machine
2. **Open** `index.html` in your web browser
3. **Add a transaction** by entering:
   - Description (what the transaction is for)
   - Amount (use + for income, - for expenses)
4. **View your history** - All transactions appear in the history list
5. **Remove a transaction** - Click the "x" button next to any transaction to delete it

### Example Transactions

- Income: Enter "Salary" with amount "+2500"
- Expense: Enter "Groceries" with amount "-50"

## Installation

No installation required! Simply clone the repository and open `index.html` in any modern web browser.

```bash
git clone <repository-url>
cd expense-tracker
```

Then open `index.html` in your browser.

## Technologies Used

- **HTML5** - Semantic markup and structure
- **CSS3** - Responsive styling and layout
- **JavaScript (Vanilla)** - Core application logic
- **LocalStorage API** - Client-side data persistence

## Project Structure

```
expense-tracker/
├── index.html      # Main HTML file with form and display elements
├── script.js       # JavaScript logic for transaction management
├── style.css       # Styling and responsive design
└── README.md       # This file
```

## How It Works

1. **Data Storage** - Transactions are stored in browser's localStorage, persisting even after page refresh
2. **Calculation** - The app automatically calculates:
   - Total balance (sum of all transactions)
   - Total income (sum of positive values)
   - Total expenses (sum of negative values)
3. **Display** - Transactions are displayed with color coding (green for income, red for expenses)

## Browser Compatibility

Works on all modern browsers that support:
- HTML5
- CSS3
- ES6 JavaScript
- LocalStorage API

## Notes

- Transactions are stored locally and will be lost if browser data is cleared
- The app works completely offline once loaded
- All calculations are done client-side for instant feedback

## Future Enhancements

Potential features for future versions:
- Export transactions to CSV
- Category filtering
- Date filtering
- Monthly reports
- Data backup and restore
- Dark mode theme

## License

This project is open source and available for personal and educational use.

## Contact & Support

If you have any questions or suggestions, feel free to reach out or create an issue in the repository.

---

**Made with ❤️ for better financial tracking**
