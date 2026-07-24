"use client";

import React from "react";
import Link from "next/link";

export interface HeaderProps {
  onSignIn?: () => void;
  onSignUp?: () => void;
  onSettingsClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onSignIn,
  onSignUp,
  onSettingsClick,
}) => {
  return (
    <header className="flex items-center justify-between lg:justify-end gap-3 py-4 px-6 md:px-8 border-b border-transparent">
      <div className="flex items-center gap-3 ml-auto">
        {/* Link to Design System page for easy access */}
        <Link
          href="/design-system"
          className="text-xs font-semibold text-neutral-500 hover:text-primary-500 px-3 py-1.5 rounded-lg border border-neutral-200/80 bg-white hover:border-primary-200 transition-colors hidden sm:block"
        >
          Design System
        </Link>

        {/* Settings button */}
        <button
          type="button"
          onClick={onSettingsClick}
          className="p-2 rounded-xl bg-white border border-neutral-200/80 text-neutral-600 hover:bg-neutral-50 transition-colors shadow-2xs focus:outline-none"
          aria-label="Settings"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </button>

        {/* Sign in button */}
        <button
          type="button"
          onClick={onSignIn}
          className="px-4 py-2 text-xs font-semibold text-neutral-800 bg-white border border-neutral-200/90 rounded-xl hover:bg-neutral-50 transition-all cursor-pointer shadow-2xs"
        >
          Sign in
        </button>

        {/* Sign up button */}
        <button
          type="button"
          onClick={onSignUp}
          className="px-4 py-2 text-xs font-semibold text-white bg-primary-500 hover:bg-[#E0482E] active:bg-[#C83921] rounded-xl transition-all cursor-pointer shadow-xs"
        >
          Sign up
        </button>
      </div>
    </header>
  );
};
