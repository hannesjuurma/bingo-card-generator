import "./Stepper.css";

const Stepper = ({ children, icons, labels, max, onChange, value }) => {
  return (
    <div className="stepper">
      <button
        aria-label={labels[0]}
        className="stepper__button"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        type="button"
      >
        {icons[0]}
      </button>
      <span className="stepper__value">{children}</span>
      <button
        aria-label={labels[1]}
        className="stepper__button"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        type="button"
      >
        {icons[1]}
      </button>
    </div>
  );
};

export default Stepper;
