"use client";

import { useDirection } from "@/components/refine-ui/direction/direction-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Languages } from "lucide-react";

type DirectionToggleProps = {
  className?: string;
};

export function DirectionToggle({ className }: DirectionToggleProps) {
  const { direction, setDirection } = useDirection();

  const toggleDirection = () => {
    setDirection(direction === "ltr" ? "rtl" : "ltr");
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={toggleDirection}
      className={cn(
        "rounded-full",
        "border-sidebar-border",
        "bg-transparent",
        "h-10",
        "w-10",
        className
      )}
      title={direction === "ltr" ? "Switch to RTL" : "Switch to LTR"}
    >
      <Languages
        className={cn(
          "h-[1.2rem]",
          "w-[1.2rem]",
          "transition-transform",
          "duration-200",
          {
            "scale-x-[-1]": direction === "rtl",
          }
        )}
      />
      <span className="sr-only">
        Toggle direction ({direction === "ltr" ? "LTR → RTL" : "RTL → LTR"})
      </span>
    </Button>
  );
}

DirectionToggle.displayName = "DirectionToggle";

