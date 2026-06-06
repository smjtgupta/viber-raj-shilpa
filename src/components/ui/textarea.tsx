import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          "w-full rounded-xl border border-line bg-card px-4 py-3 text-sm font-sans text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent resize-y min-h-[120px]",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
