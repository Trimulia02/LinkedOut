import { Platform } from "react-native";
import {
  deleteItemAsync,
  getItemAsync,
  setItemAsync,
} from "expo-secure-store";

function hasWebStorage() {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

export async function getStorageItem(key) {
  if (Platform.OS === "web" && hasWebStorage()) {
    return window.localStorage.getItem(key);
  }

  return getItemAsync(key);
}

export async function setStorageItem(key, value) {
  if (Platform.OS === "web" && hasWebStorage()) {
    window.localStorage.setItem(key, value);
    return;
  }

  await setItemAsync(key, value);
}

export async function deleteStorageItem(key) {
  if (Platform.OS === "web" && hasWebStorage()) {
    window.localStorage.removeItem(key);
    return;
  }

  await deleteItemAsync(key);
}
