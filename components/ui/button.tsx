import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "icon";
  stateVariant?: "default" | "hover" | "pressed" | "disabled";
  size?: "sm" | "md" | "lg";
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      stateVariant,
      size = "md",
      className = "",
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const isIconOnly = variant === "icon";

    // Base layout styles
    const baseStyles = "inline-flex items-center justify-center font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 select-none cursor-pointer rounded-md";

    // Size variants
    const sizeStyles = {
      sm: isIconOnly ? "w-8 h-8 text-xs" : "px-3 py-1.5 text-xs",
      md: isIconOnly ? "w-9 h-9 text-sm" : "px-4 py-2 text-sm",
      lg: isIconOnly ? "w-11 h-11 text-base" : "px-5 py-2.5 text-base",
    };

    // Style mapping for force-visual-state demos or real interaction
    let variantStyles = "";

    if (variant === "primary") {
      if (stateVariant === "disabled" || disabled) {
        variantStyles = "bg-primary-500/40 text-white cursor-not-allowed shadow-none";
      } else if (stateVariant === "hover") {
        variantStyles = "bg-[#E0482E] text-white shadow-sm";
      } else if (stateVariant === "pressed") {
        variantStyles = "bg-[#C83921] text-white shadow-inner";
      } else {
        variantStyles = "bg-primary-500 text-white hover:bg-[#E0482E] active:bg-[#C83921] shadow-sm";
      }
    } else if (variant === "secondary") {
      if (stateVariant === "disabled" || disabled) {
        variantStyles = "border border-neutral-200 bg-white text-neutral-300 cursor-not-allowed";
      } else if (stateVariant === "hover") {
        variantStyles = "border border-primary-500 bg-primary-100/60 text-primary-500";
      } else if (stateVariant === "pressed") {
        variantStyles = "border border-primary-500 bg-primary-200/80 text-primary-500";
      } else {
        variantStyles = "border border-primary-500 bg-white text-primary-500 hover:bg-primary-100/60 active:bg-primary-200/80";
      }
    } else if (variant === "ghost") {
      if (stateVariant === "disabled" || disabled) {
        variantStyles = "text-neutral-300 cursor-not-allowed bg-transparent";
      } else if (stateVariant === "hover") {
        variantStyles = "bg-primary-100/60 text-primary-500";
      } else if (stateVariant === "pressed") {
        variantStyles = "bg-primary-200/80 text-primary-500";
      } else {
        variantStyles = "bg-transparent text-primary-500 hover:bg-primary-100/60 active:bg-primary-200/80";
      }
    } else if (variant === "icon") {
      if (stateVariant === "disabled" || disabled) {
        variantStyles = "border border-neutral-200 bg-neutral-50 text-neutral-300 cursor-not-allowed";
      } else if (stateVariant === "hover") {
        variantStyles = "bg-[#E0482E] text-white";
      } else if (stateVariant === "pressed") {
        variantStyles = "bg-[#C83921] text-white";
      } else {
        variantStyles = "bg-primary-500 text-white hover:bg-[#E0482E] active:bg-[#C83921]";
      }
    }

    return (
      <button
        ref={ref}
        disabled={disabled || stateVariant === "disabled"}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
