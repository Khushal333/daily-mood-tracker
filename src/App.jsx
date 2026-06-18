import { useState, useEffect } from "react";
import MoodForm from "./components/MoodForm";
import MoodFilter from "./components/MoodFilter";
import MoodHistory from "./components/MoodHistory";
import MoodSummary from "./components/MoodSummary";
import "./App.css";

function App() {
  const [entries, setEntries] = useState(() => {
    const savedData = localStorage.getItem("moods");
    return savedData ? JSON.parse(savedData) : [];
  });

  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("moods", JSON.stringify(entries));
  }, [entries]);

  const addEntry = (entry) => {
    setEntries((prevEntries) => [entry, ...prevEntries]);
  };

  const deleteEntry = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (confirmDelete) {
      setEntries((prevEntries) =>
        prevEntries.filter((item) => item.id !== id)
      );
    }
  };

  const filteredEntries =
    filter === "All"
      ? entries
      : entries.filter((item) => item.mood === filter);

  return (
    <div className="container">
      <h1>Daily Mood Tracker</h1>

      <MoodForm addEntry={addEntry} />

      <MoodFilter
        filter={filter}
        setFilter={setFilter}
      />

      <MoodSummary entries={entries} />

      <MoodHistory
        entries={filteredEntries}
        deleteEntry={deleteEntry}
      />
    </div>
  );
}

export default App;