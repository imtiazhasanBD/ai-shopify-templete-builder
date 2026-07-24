import React from "react";

export interface AlertProps {
  title: string;
  description?: string;
  type?: "success" | "warning" | "error" | "info";
  onClose?: () => void;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  title,
  description,
  type = "success",
  onClose,
  className = "",
}) => {
  const typeStyles = {
    success: {
      container: "bg-emerald-50/80 border-emerald-200 text-emerald-950",
      iconBg: "bg-emerald-500 text-white",
      icon: (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
        </svg>
      ),
      desc: "text-emerald-800/80",
    },
    warning: {
      container: "bg-amber-50/80 border-amber-200 text-amber-950",
      iconBg: "bg-amber-500 text-white",
      icon: (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      ),
      desc: "text-amber-800/80",
    },
    error: {
      container: "bg-red-50/80 border-red-200 text-red-950",
      iconBg: "bg-red-500 text-white",
      icon: (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
        </svg>
      ),
      desc: "text-red-800/80",
    },
    info: {
      container: "bg-blue-50/80 border-blue-200 text-blue-950",
      iconBg: "bg-blue-500 text-white",
      icon: (
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      desc: "text-blue-800/80",
    },
  };

  const current = typeStyles[type];

  return (
    <div className={`relative flex items-start gap-3 p-3.5 border rounded-xl shadow-xs ${current.container} ${className}`}>
      <div className={`flex items-center justify-center w-5 h-5 rounded-full flex-shrink-0 mt-0.5 ${current.iconBg}`}>
        {current.icon}
      </div>

      <div className="flex-1 pr-6 min-w-0">
        <h5 className="text-xs font-bold leading-tight">{title}</h5>
        {description && <p className={`text-xs mt-0.5 leading-normal ${current.desc}`}>{description}</p>}
      </div>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 text-neutral-400 hover:text-neutral-600 p-1 rounded-md"
          aria-label="Close alert"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
};
