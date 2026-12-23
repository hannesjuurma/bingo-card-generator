import "./Switch.css";

const Switch = ({ checked, label, onChange }) => {
  return (
    <label className="switch">
      <input
        checked={checked}
        className="switch__input"
        onChange={onChange}
        role="switch"
        type="checkbox"
      />
      <span className="switch__label">{label}</span>
    </label>
  );
};

export default Switch;
