import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, className = "", id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full flex flex-col">
        {label && (
          <label htmlFor={inputId} className="text-xs font-semibold text-neutral-700 mb-1.5">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={`w-full px-3 py-2 text-sm bg-white border rounded-md transition-colors placeholder:text-neutral-400 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
            error ? "border-semantic-error text-semantic-error" : "border-neutral-200 hover:border-neutral-300"
          } ${className}`}
          {...props}
        />
        {(error || helperText) && (
          <span className={`text-xs mt-1.5 ${error ? "text-semantic-error font-medium" : "text-neutral-500"}`}>
            {error || helperText}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
