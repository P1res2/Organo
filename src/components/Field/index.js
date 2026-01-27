import "./Field.css";

const Field = ({ type = "text", required = false, label, value, placeholder, onChange }) => {
  return (
    <div className={`field ${type}-field`}>
      <label>{label}</label>
      
      <input
        type={type}
        value={type === "color" && !value ? "#000000" : value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        placeholder={placeholder}
      />
    </div>
  );
};

export default Field;
