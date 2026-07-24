"use client";

import React, { useState } from "react";

export interface PromptInputProps {
  value?: string;
  onChange?: (val: string) => void;
  onSubmit?: (prompt: string) => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({
  value: externalValue,
  onChange,
  onSubmit,
}) => {
  const [internalValue, setInternalValue] = useState("");
  const value = externalValue !== undefined ? externalValue : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    if (onChange) {
      onChange(val);
    } else {
      setInternalValue(val);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim() && onSubmit) {
      onSubmit(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-neutral-200/90 rounded-2xl p-4 shadow-sm hover:shadow-md focus-within:shadow-md focus-within:border-primary-300 transition-all w-full max-w-2xl mx-auto"
    >
      <textarea
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Ask me to build a Shopify page or theme..."
        rows={3}
        className="w-full text-sm text-neutral-800 placeholder:text-neutral-400 bg-transparent border-none focus:outline-none resize-none leading-relaxed"
      />

      <div className="flex items-center justify-between pt-2 border-t border-neutral-100/60 mt-1">
        {/* Left Action Pills */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="px-3 py-1.5 text-xs font-semibold text-neutral-700 bg-neutral-100/80 hover:bg-neutral-200/60 border border-neutral-200/60 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <svg className="w-3.5 h-3.5 text-primary-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
            </svg>
            <span>AI</span>
          </button>

          <button
            type="button"
            className="px-3 py-1.5 text-xs font-semibold text-neutral-600 bg-neutral-100/80 hover:bg-neutral-200/60 border border-neutral-200/60 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
            title="Mention element or file"
          >
            @
          </button>
        </div>

        {/* Right Submit Button */}
        <button
          type="submit"
          disabled={!value.trim()}
          className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
            value.trim()
              ? "bg-primary-500 hover:bg-[#E0482E] text-white shadow-xs"
              : "bg-primary-500/80 text-white hover:bg-primary-500"
          }`}
          aria-label="Submit prompt"
        >
          <svg className="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19V5m0 0l-6 6m6-6l6 6" />
          </svg>
        </button>
      </div>
    </form>
  );
};
