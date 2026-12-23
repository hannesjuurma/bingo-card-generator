import ButtonGroup from "./ButtonGroup";
import { LANGUAGES } from "../utils/words";

import "./Header.css";

const Header = ({ description, handleLanguageChange, language, title }) => {
  return (
    <header className="header">
      <div className="header__languages">
        <ButtonGroup
          onChange={handleLanguageChange}
          options={LANGUAGES}
          value={language}
        />
      </div>
      <h1 className="header__title">{title}</h1>
      <p className="header__description">{description}</p>
    </header>
  );
};

export default Header;
