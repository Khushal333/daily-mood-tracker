import PropTypes from "prop-types";

function MoodFilter({ filter, setFilter }) {
  return (
    <div>
      <h2>Filter Mood</h2>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Happy</option>
        <option>Calm</option>
        <option>Neutral</option>
        <option>Sad</option>
        <option>Tired</option>
        <option>Exicted</option>
      </select>
    </div>
  );
}

MoodFilter.propTypes = {
  filter: PropTypes.string.isRequired,
  setFilter: PropTypes.func.isRequired,
};

export default MoodFilter;