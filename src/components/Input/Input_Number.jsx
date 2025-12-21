import React from "react";

const InputNumber = ({
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  error,
}) => {
  const handleChange = (e) => {
    const val = e.target.value;
    const num = parseInt(val, 10);

    if (val === "") {
      onChange(""); // let parent handle it
    } else if (!isNaN(num)) {
      onChange(Math.max(min, Math.min(num, max))); // send just the number
    }
  };

  const handleBlur = () => {
    if (value === "" || isNaN(value)) {
      onChange(0);
    }
  };

  return (
    <div className="num-label">
      {label && <label htmlFor={id || name}>{label}</label>}
      <input
        type="number"
        id={id || name}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        min={min}
        max={max}
        step={step}
        className={error ? "error" : ""}
        style={{ width: "5rem", textAlign: "right" }}
      />
      {error && <p className="error-msg">{error}</p>}
    </div>
  );
};

export default InputNumber;
