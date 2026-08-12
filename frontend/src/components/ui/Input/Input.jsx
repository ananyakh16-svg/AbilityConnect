import "./Input.css";

function Input({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  rightElement,
}) {
  return (
    <div className="input-group">
      <label>{label}</label>

      <div className="input-wrapper">
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />

        {rightElement}
      </div>
    </div>
  );
}

export default Input;