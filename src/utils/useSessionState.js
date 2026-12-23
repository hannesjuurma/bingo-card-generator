import { useEffect, useState } from "react";

const KEY_PREFIX = "bingo-card-generator";

const loadValue = (key) => {
  try {
    return JSON.parse(sessionStorage.getItem(key));
  } catch {
    return null;
  }
};

const getDefault = (value) => (typeof value === "function" ? value() : value);

const saveValue = (key, value) => {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be blocked, the site works without it
  }
};

export const useSessionState = (name, defaultValue) => {
  const key = `${KEY_PREFIX}:${name}`;
  const [value, setValue] = useState(
    () => loadValue(key) ?? getDefault(defaultValue),
  );

  useEffect(() => saveValue(key, value), [key, value]);

  return [value, setValue];
};
