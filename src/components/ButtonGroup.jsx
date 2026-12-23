import "./ButtonGroup.css";

const ButtonGroup = ({ onChange, options, value }) => {
  return (
    <div className="button-group">
      {options.map((option) => (
        <button
          aria-pressed={option === value}
          className="button-group__button"
          key={option}
          onClick={() => onChange(option)}
          type="button"
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default ButtonGroup;
