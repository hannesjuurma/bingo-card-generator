import "./Button.css";

const Button = ({ children, onClick, variant }) => {
  return (
    <button
      className={`button button--${variant}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
};

export default Button;
