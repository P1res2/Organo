import "./DropDown.css";

const DropDown = (props) => {
  const onSelect = (event) => {
    props.onChange(event.target.value);
  };

  return (
    <div className="drop-down">
      <label>{props.label}</label>

      <select
        value={props.value}
        onChange={onSelect}
        required={props.required}
      >
        <option value=""></option>
        {props.items.map((item) => (
          <option key={item}>{item}</option>
        ))}
      </select>
    </div>
  );
};

export default DropDown;
