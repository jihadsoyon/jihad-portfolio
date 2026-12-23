"use client";

import { createContext, useCallback, useContext, useMemo, useReducer, useRef } from "react";
import { playClick } from "@/components/os/osSettings";
const WindowContext = createContext(null);

const initialState = {
  windows: {}, // { [id]: { id, title, status: "open" | "minimized", maximized, z } }
  focusedId: null,
  topZ: 10,
};

function reducer(state, action) {
  switch (action.type) {
    case "open": {
      const prev = state.windows[action.id];
      const z = state.topZ + 1;
      const win = prev
        ? { ...prev, status: "open", z }
        : { id: action.id, title: action.title, status: "open", maximized: false, z };
      return {
        ...state,
        windows: { ...state.windows, [action.id]: win },
        focusedId: action.id,
        topZ: z,
      };
    }

    case "focus": {
      const win = state.windows[action.id];
      if (!win || win.status !== "open") return state;
      const z = state.topZ + 1;
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...win, z } },
        focusedId: action.id,
        topZ: z,
      };
    }

    case "minimize": {
      const win = state.windows[action.id];
      if (!win) return state;
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...win, status: "minimized" } },
        focusedId: state.focusedId === action.id ? null : state.focusedId,
      };
    }

    case "close": {
      const rest = { ...state.windows };
      delete rest[action.id];
      return {
        ...state,
        windows: rest,
        focusedId: state.focusedId === action.id ? null : state.focusedId,
      };
    }

    case "toggleMaximize": {
      const win = state.windows[action.id];
      if (!win) return state;
      const z = state.topZ + 1;
      return {
        ...state,
        windows: { ...state.windows, [action.id]: { ...win, maximized: !win.maximized, z } },
        focusedId: action.id,
        topZ: z,
      };
    }

    default:
      return state;
  }
}

export function WindowManagerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  // Desktop area-er ref. OSWindow ei element-er bhitore drag korte parbe.
  const boundsRef = useRef(null);

  const openWindow = useCallback((id, title, opts) => {
    if (!opts?.silent) playClick();
    dispatch({ type: "open", id, title });
  }, []);
  const closeWindow = useCallback((id) => dispatch({ type: "close", id }), []);
  const minimizeWindow = useCallback((id) => dispatch({ type: "minimize", id }), []);
  const focusWindow = useCallback((id) => dispatch({ type: "focus", id }), []);
  const toggleMaximize = useCallback((id) => dispatch({ type: "toggleMaximize", id }), []);

  const value = useMemo(
    () => ({
      windows: Object.values(state.windows),
      focusedId: state.focusedId,
      boundsRef,
      openWindow,
      closeWindow,
      minimizeWindow,
      focusWindow,
      toggleMaximize,
    }),
    [state, openWindow, closeWindow, minimizeWindow, focusWindow, toggleMaximize]
  );

  return <WindowContext.Provider value={value}>{children}</WindowContext.Provider>;
}

export function useWindowManager() {
  const ctx = useContext(WindowContext);
  if (!ctx) throw new Error("useWindowManager must be used inside WindowManagerProvider");
  return ctx;
}