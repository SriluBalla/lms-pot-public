import React from "react";
import Msg_in_Body from "../Message/Msg_in_Body"; // ✅ Import

const DateInput = ({
  id,
  name,
  label,
  placeholder,
  value,
  onChange,
  required = false,
  title,
  message = "",
  type = "error", // ✅ used for ConfirmMessage
}) => (
  <div className="date-field">
    <label htmlFor={name}>
      {label}
      {required && <span className="required"> * </span>}
    </label>
    <input
      type="date"
      id={id}
      data-testid={name}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      title={title}
    />

    {message && <Msg_in_Body type={type} text={message} />}
  </div>
);

export default DateInput;
