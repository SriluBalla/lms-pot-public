import React, { useState } from "react";

const ComboBoxSelect = ({
  items = [],
  displayField = "label",
  valueField = "value",
  label = "Select an item",
  placeholder = "Type to search...",
  onSelect = () => {},
}) => {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const filteredItems = items.filter((item) => {
    const displayText = item[displayField]?.toLowerCase() || "";
    return displayText.includes(query.toLowerCase());
  });

  const handleSelect = (item) => {
    setSelected(item);
    setQuery(item[displayField]);
    onSelect(item[valueField]);
  };

  return (
    <div className="combo-box ">
      <label className="combo-label">{label}</label>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="combo-input"
      />
      {query && (
        <ul className="combo-dropdown bullet-no">
          {filteredItems.map((item) => (
            <li
              key={item[valueField]}
              onClick={() => handleSelect(item)}
              className="combo-option"
            >
              {item[displayField]}
            </li>
          ))}
          {filteredItems.length === 0 && (
            <li className="combo-option disabled">No matches</li>
          )}
        </ul>
      )}
    </div>
  );
};

export default ComboBoxSelect;
