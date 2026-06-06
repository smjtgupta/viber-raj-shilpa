import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-xl border border-line bg-card px-4 py-3 text-sm font-sans text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
