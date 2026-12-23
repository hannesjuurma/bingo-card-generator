import { useState } from "react";
import { RgbaColorPicker } from "react-colorful";

import "./CustomColorPicker.css";

const rgbaToHex = ({ r, g, b, a }) => {
  const channels = a < 1 ? [r, g, b, a * 255] : [r, g, b];

  return `#${channels
    .map((value) => Math.round(value).toString(16).padStart(2, "0"))
    .join("")}`;
};

const hexToRgba = (text) => {
  let hex = text.trim().replace(/^#/, "");

  if (!/^([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(hex)) {
    return null;
  }

  if (hex.length === 3) {
    hex = [...hex].map((char) => char + char).join("");
  }

  const [r, g, b, a = 255] = hex
    .match(/../g)
    .map((channel) => parseInt(channel, 16));

  return { r, g, b, a: Math.round((a / 255) * 100) / 100 };
};

const ColorCodeInput = ({ color, handleChange, label }) => {
  const [draft, setDraft] = useState(null);

  const handleInput = (e) => {
    const newColor = hexToRgba(e.target.value);

    setDraft(e.target.value);

    if (newColor) {
      handleChange(newColor);
    }
  };

  return (
    <input
      aria-label={label}
      className="colorpicker__code"
      onBlur={() => setDraft(null)}
      onChange={handleInput}
      onFocus={(e) => e.target.select()}
      spellCheck="false"
      type="text"
      value={draft ?? rgbaToHex(color)}
    />
  );
};

const CustomColorPicker = ({ codeLabel, color, handleChange, text }) => {
  const [displayColorPicker, setDisplayColorPicker] = useState(false);

  const handleClick = () => {
    setDisplayColorPicker(!displayColorPicker);
  };

  const handleClose = () => {
    setDisplayColorPicker(false);
  };

  return (
    <div className="colorpicker">
      <button className="colorpicker__trigger" onClick={handleClick}>
        <span className="colorpicker__trigger-inner">
          <span
            style={{
              background: `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`,
            }}
            className="colorpicker__trigger-color"
          ></span>
          <span className="colorpicker__trigger-text">{text}</span>
        </span>
      </button>
      {displayColorPicker ? (
        <div className="colorpicker__popup">
          <div className="colorpicker__cover" onClick={handleClose} />
          <div className="colorpicker__panel">
            <RgbaColorPicker color={color} onChange={handleChange} />
            <ColorCodeInput
              color={color}
              handleChange={handleChange}
              label={codeLabel}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default CustomColorPicker;
