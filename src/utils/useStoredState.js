import { useEffect, useState } from "react";

const KEY_PREFIX = "bingo-card-generator";

const loadValue = (storageName, key) => {
  try {
    return JSON.parse(window[storageName].getItem(key));
  } catch {
    return null;
  }
};

const getDefault = (value) => (typeof value === "function" ? value() : value);

const saveValue = (storageName, key, value) => {
  try {
    window[storageName].setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be blocked, the site works without it
  }
};

const useStoredState = (storageName, name, defaultValue) => {
  const key = `${KEY_PREFIX}:${name}`;
  const [value, setValue] = useState(
    () => loadValue(storageName, key) ?? getDefault(defaultValue),
  );

  useEffect(
    () => saveValue(storageName, key, value),
    [storageName, key, value],
  );

  return [value, setValue];
};

export const useSessionState = (name, defaultValue) =>
  useStoredState("sessionStorage", name, defaultValue);

export const useLocalState = (name, defaultValue) =>
  useStoredState("localStorage", name, defaultValue);
