import PropTypes from "prop-types";

function MoodSummary({ entries }) {
  const totalEntries = entries.length;

  const averageEnergy =
    totalEntries > 0
      ? (
          entries.reduce(
            (sum, item) => sum + Number(item.energy),
            0
          ) / totalEntries
        ).toFixed(1)
      : 0;

  const moodCount = {};

  entries.forEach((item) => {
    moodCount[item.mood] =
      (moodCount[item.mood] || 0) + 1;
  });

  let mostSelectedMood = "N/A";

  if (Object.keys(moodCount).length > 0) {
    mostSelectedMood = Object.keys(moodCount).reduce(
      (a, b) =>
        moodCount[a] > moodCount[b] ? a : b,
      Object.keys(moodCount)[0]
    );
  }

  return (
    <div>
      <h2>Summary</h2>
      <p>Total Entries: {totalEntries}</p>
      <p>Most Selected Mood: {mostSelectedMood}</p>
      <p>Average Energy: {averageEnergy}</p>
    </div>
  );
}

MoodSummary.propTypes = {
  entries: PropTypes.array.isRequired,
};

export default MoodSummary;