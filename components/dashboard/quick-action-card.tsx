"use client";

import React from "react";

export interface QuickActionCardProps {
  title: string;
  description: string;
  variant?: "orange" | "purple" | "green" | "amber";
  icon: React.ReactNode;
  onClick?: () => void;
}

export const QuickActionCard: React.FC<QuickActionCardProps> = ({
  title,
  description,
  variant = "orange",
  icon,
  onClick,
}) => {
  const iconVariantStyles = {
    orange: "bg-orange-100/80 text-orange-600 border-orange-200/50",
    purple: "bg-purple-100/80 text-purple-600 border-purple-200/50",
    green: "bg-emerald-100/80 text-emerald-600 border-emerald-200/50",
    amber: "bg-amber-100/80 text-amber-600 border-amber-200/50",
  };

  return (
    <div
      onClick={onClick}
      className="bg-white border border-neutral-200/80 rounded-2xl p-4 shadow-2xs hover:shadow-md hover:border-neutral-300 transition-all cursor-pointer flex items-center justify-between gap-4 group"
    >
      <div className="flex items-center gap-3.5 min-w-0">
        {/* Left Icon badge */}
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border ${iconVariantStyles[variant]}`}
        >
          {icon}
        </div>

        {/* Text Details */}
        <div className="min-w-0">
          <h3 className="text-xs font-bold text-neutral-900 group-hover:text-primary-500 transition-colors truncate">
            {title}
          </h3>
          <p className="text-[11px] text-neutral-500 line-clamp-2 leading-tight mt-0.5">
            {description}
          </p>
        </div>
      </div>

      {/* Right Arrow Button */}
      <div className="w-8 h-8 rounded-full border border-neutral-200 bg-white flex items-center justify-center flex-shrink-0 text-neutral-400 group-hover:text-neutral-700 group-hover:border-neutral-300 transition-colors shadow-2xs">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </div>
    </div>
  );
};
