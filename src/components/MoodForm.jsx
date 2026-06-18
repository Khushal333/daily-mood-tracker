import { useState } from "react";

function MoodForm({ addEntry }) {
  const [mood, setMood] = useState("");
  const [energy, setEnergy] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!mood) {
      alert("Mood is required");
      return;
    }

    if (!energy || energy < 1 || energy > 5) {
      alert("Energy must be between 1 and 5");
      return;
    }

    if (note.length > 200) {
      alert("Maximum 200 characters");
      return;
    }

    const newEntry = {
      id: Date.now(),
      mood,
      energy,
      note,
      date: new Date().toLocaleDateString(),
    };

    addEntry(newEntry);

    setMood("");
    setEnergy("");
    setNote("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Mood</h2>

      <select
        value={mood}
        onChange={(e) => setMood(e.target.value)}
      >
        <option value="">Select Mood</option>
        <option>Happy</option>
        <option>Calm</option>
        <option>Neutral</option>
        <option>Sad</option>
        <option>Tired</option>
        <option>Exicted</option>
      </select>

      <input
        type="number"
        min="1"
        max="5"
        placeholder="Energy 1-5"
        value={energy}
        onChange={(e) => setEnergy(e.target.value)}
      />

      <textarea
        placeholder="Short Note"
        value={note}
        onChange={(e) => setNote(e.target.value)}
      />

      <button type="submit">
        Save Entry
      </button>
    </form>
  );
}

export default MoodForm;