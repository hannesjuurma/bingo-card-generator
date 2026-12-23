import { useEffect, useRef } from "react";

import "./UploadField.css";

const UploadField = ({ hasImage, onChange, onRemove }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (!hasImage) {
      inputRef.current.value = "";
    }
  }, [hasImage]);

  return (
    <div className="upload-field">
      <input
        className="upload__input"
        onChange={onChange}
        ref={inputRef}
        type="file"
        accept="image/*"
      />
      {hasImage ? (
        <button
          aria-label="Remove image"
          className="upload__remove"
          onClick={onRemove}
          title="Remove image"
          type="button"
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="12"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2"
            viewBox="0 0 12 12"
            width="12"
          >
            <path d="M1 1l10 10M11 1L1 11" />
          </svg>
        </button>
      ) : null}
    </div>
  );
};

export default UploadField;
