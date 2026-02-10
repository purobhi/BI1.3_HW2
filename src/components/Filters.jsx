import React from "react";

const Filters = ({ type, setType, search, setSearch }) => {
  return (
    <div className="filters">

      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="Both">Both</option>
        <option value="Online">Online</option>
        <option value="Offline">Offline</option>
      </select>

      <input
        type="text"
        placeholder="Search by title or tags..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default React.memo(Filters);
