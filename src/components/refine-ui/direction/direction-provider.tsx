"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Direction = "ltr" | "rtl";

type DirectionProviderProps = {
  children: React.ReactNode;
  defaultDirection?: Direction;
  storageKey?: string;
};

type DirectionProviderState = {
  direction: Direction;
  setDirection: (direction: Direction) => void;
  isRTL: boolean;
};

const initialState: DirectionProviderState = {
  direction: "ltr",
  setDirection: () => null,
  isRTL: false,
};

const DirectionProviderContext =
  createContext<DirectionProviderState>(initialState);

export function DirectionProvider({
  children,
  defaultDirection = "ltr",
  storageKey = "refine-ui-direction",
  ...props
}: DirectionProviderProps) {
  const [direction, setDirection] = useState<Direction>(defaultDirection);

  // Load direction from localStorage on client-side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedDirection = localStorage.getItem(storageKey) as Direction;
      if (storedDirection) {
        setDirection(storedDirection);
      }
    }
  }, [storageKey]);

  // Apply direction to document
  useEffect(() => {
    const root = window.document.documentElement;
    root.dir = direction;
    root.setAttribute("dir", direction);

    // Add/remove RTL class for additional styling hooks
    if (direction === "rtl") {
      root.classList.add("rtl");
      root.classList.remove("ltr");
    } else {
      root.classList.add("ltr");
      root.classList.remove("rtl");
    }
  }, [direction]);

  const value = {
    direction,
    isRTL: direction === "rtl",
    setDirection: (direction: Direction) => {
      if (typeof window !== "undefined") {
        localStorage.setItem(storageKey, direction);
      }
      setDirection(direction);
    },
  };

  return (
    <DirectionProviderContext.Provider {...props} value={value}>
      {children}
    </DirectionProviderContext.Provider>
  );
}

export function useDirection() {
  const context = useContext(DirectionProviderContext);

  if (context === undefined) {
    console.error("useDirection must be used within a DirectionProvider");
  }

  return context;
}

DirectionProvider.displayName = "DirectionProvider";

