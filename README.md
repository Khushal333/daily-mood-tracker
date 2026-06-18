# Daily Mood Tracker

A React-based web application that helps users track their daily mood, energy levels, and notes. The application stores data in Local Storage, allowing users to maintain their mood history even after refreshing the page.

## Features

* Add daily mood entries
* Track energy level (1–5)
* Add personal notes
* View mood history
* Filter entries by mood
* Delete mood entries
* View summary statistics
* Data persistence using Local Storage

## Technologies Used

* React.js
* JavaScript (ES6+)
* Vite
* CSS3
* Local Storage

## Project Structure

```text
src/
│
├── components/
│   ├── MoodForm.jsx
│   ├── MoodFilter.jsx
│   ├── MoodHistory.jsx
│   └── MoodSummary.jsx
│
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

## Installation

1. Clone the repository

```bash
git clone https://github.com/Khushal333/daily-mood-tracker.git
```

2. Navigate to the project folder

```bash
cd daily-mood-tracker
```

3. Install dependencies

```bash
npm install
```

4. Run the development server

```bash
npm run dev
```

## How It Works

1. User selects a mood.
2. User enters energy level and notes.
3. Entry is saved in Local Storage.
4. Mood history updates automatically.
5. Summary section displays:

   * Total Entries
   * Most Selected Mood
   * Average Energy

## Future Improvements

* Dark Mode
* Mood Analytics Charts
* Search Functionality
* Export Data to CSV/PDF
* User Authentication
* Cloud Database Integration

## Author

Khushal Kalathiya

GitHub:
https://github.com/Khushal333

LinkedIn:
https://linkedin.com/in/kalathiy-khushal-b333472a9
