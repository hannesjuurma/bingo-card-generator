import { useEffect, useRef, useState } from "react";

import Button from "./Button";

import "./UploadField.css";

const UploadField = ({ hasImage, onChange, onRemove, words }) => {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleChange = (e) => {
    if (e.target.files[0]) {
      setFileName(e.target.files[0].name);
      onChange(e);
    }
  };

  useEffect(() => {
    if (!hasImage) {
      inputRef.current.value = "";
    }
  }, [hasImage]);

  return (
    <div className="upload-field">
      <input
        accept="image/*"
        hidden
        onChange={handleChange}
        ref={inputRef}
        type="file"
      />
      <Button onClick={() => inputRef.current.click()} variant="secondary">
        {words.choosePicture}
      </Button>
      {hasImage ? (
        <>
          <span className="upload__name" title={fileName}>
            {fileName}
          </span>
          <button
            aria-label={words.removePicture}
            className="upload__remove"
            onClick={onRemove}
            title={words.removePicture}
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
        </>
      ) : null}
    </div>
  );
};

export default UploadField;
