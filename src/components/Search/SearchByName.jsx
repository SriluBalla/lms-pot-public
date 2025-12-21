import React from "react";
import PropTypes from "prop-types";

const SearchByName = ({ value, onChange, placeholder = "🔍 Search by User Name..." }) => {
  return (
    <div className="mb-4">
      <input
        type="text"
        className="text-field"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: "100%", maxWidth: "400px" }}
      />
    </div>
  );
};

SearchByName.propTypes = {
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
};

export default SearchByName;
