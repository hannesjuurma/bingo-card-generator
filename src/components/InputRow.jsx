import "./InputRow.css";

const InputRow = ({ handleInputChange, label, values }) => {
  return (
    <div className="input-row">
      {values.map((value, index) => {
        return (
          <input
            aria-label={`${label} ${index + 1}`}
            className="input-row__input"
            type="text"
            maxLength="1"
            key={index}
            value={values[index]}
            onChange={(e) => handleInputChange(index, e.target.value)}
          />
        );
      })}
    </div>
  );
};

export default InputRow;
