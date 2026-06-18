import PropTypes from "prop-types";

function MoodHistory({ entries, deleteEntry }) {
  return (
    <div>
      <h2>Mood History</h2>

      {entries.length === 0 ? (
        <p>No entries found.</p>
      ) : (
        entries.map((entry) => (
          <div key={entry.id} className="card">
            <h3>{entry.mood}</h3>

            <p>Energy: {entry.energy}/5</p>

            <p>{entry.note}</p>

            <p>{entry.date}</p>

            <button
              onClick={() => deleteEntry(entry.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

MoodHistory.propTypes = {
  entries: PropTypes.array.isRequired,
  deleteEntry: PropTypes.func.isRequired,
};

export default MoodHistory;