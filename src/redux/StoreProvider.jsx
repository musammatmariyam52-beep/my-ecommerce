"use client";
import { useState } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./store";

// 🔴 REDUX: puro app ke store dey
export default function StoreProvider({ children }) {
  const [store] = useState(() => makeStore());

  return <Provider store={store}>{children}</Provider>;
}