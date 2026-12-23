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

const EyeDropperButton = ({ color, handleChange, label }) => {
  const handleClick = async () => {
    try {
      const { sRGBHex } = await new window.EyeDropper().open();

      handleChange({ ...hexToRgba(sRGBHex), a: color.a });
    } catch {
      // Picking was cancelled with Esc
    }
  };

  return (
    <button
      aria-label={label}
      className="colorpicker__eyedropper"
      onClick={handleClick}
      title={label}
      type="button"
    >
      <svg
        aria-hidden="true"
        fill="none"
        height="24"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        width="24"
      >
        <g transform="rotate(45 12 12)">
          <path d="M9.5 8V3a2.5 2.5 0 0 1 5 0v5" fill="currentColor" />
          <path d="M7 8.5h10M9.5 8.5V18l2.5 3.5 2.5-3.5V8.5" />
        </g>
      </svg>
    </button>
  );
};

const CustomColorPicker = ({ color, handleChange, text, words }) => {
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
            <div className="colorpicker__row">
              <ColorCodeInput
                color={color}
                handleChange={handleChange}
                label={words.colorCode}
              />
              {"EyeDropper" in window ? (
                <EyeDropperButton
                  color={color}
                  handleChange={handleChange}
                  label={words.pickColor}
                />
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default CustomColorPicker;
