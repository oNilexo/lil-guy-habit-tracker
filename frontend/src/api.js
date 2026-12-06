import state from "./mock/state.json";
import items from "./mock/items.json";

// Swap for fetch("/api/...") when the backend is ready
export const getState = async () => structuredClone(state);
export const getItems = async () => structuredClone(items);