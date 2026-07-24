import React from "react";

export interface TagProps {
  label: string;
  variant?: "coral" | "green" | "purple";
  onDismiss?: () => void;
  className?: string;
}

export const Tag: React.FC<TagProps> = ({
  label,
  variant = "coral",
  onDismiss,
  className = "",
}) => {
  const variantStyles = {
    coral: "bg-primary-100/70 text-[#E0482E] border-primary-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    purple: "bg-purple-50 text-purple-700 border-purple-200",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border rounded-md transition-colors ${variantStyles[variant]} ${className}`}
    >
      <span>{label}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="p-0.5 hover:opacity-70 rounded-full focus:outline-none cursor-pointer"
          aria-label={`Remove ${label}`}
        >
          <svg className="w-3 h-3 stroke-current" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </span>
  );
};
