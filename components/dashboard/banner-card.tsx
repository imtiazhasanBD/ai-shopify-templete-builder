"use client";

import React from "react";

export const BannerCard: React.FC = () => {
  return (
    <div className="relative bg-gradient-to-r from-orange-100/70 via-rose-50/50 to-amber-50/70 border border-orange-200/60 rounded-2xl p-5 md:p-6 shadow-xs overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 w-full max-w-2xl mx-auto">
      {/* Left side text info */}
      <div className="flex items-center gap-4 z-10">
        <div className="w-11 h-11 rounded-full bg-white border border-rose-200/80 text-primary-500 flex items-center justify-center flex-shrink-0 shadow-xs">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
          </svg>
        </div>

        <div>
          <h3 className="text-sm font-bold text-neutral-900">From idea to live store</h3>
          <p className="text-xs text-neutral-600 leading-relaxed mt-0.5">
            Generate, customize, and export production-ready themes in minutes.
          </p>
        </div>
      </div>

      {/* Right side graphical illustration */}
      <div className="relative flex items-center justify-end z-10 flex-shrink-0">
        <div className="relative flex items-center gap-2">
          {/* Card preview graphic */}
          <div className="w-28 h-16 bg-white/90 border border-neutral-200/80 rounded-xl p-2 shadow-xs backdrop-blur-xs flex flex-col justify-between">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-primary-400"></div>
              <div className="w-2 h-2 rounded-full bg-amber-400"></div>
              <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
            </div>
            <div className="space-y-1">
              <div className="w-full h-1.5 bg-neutral-200 rounded-full"></div>
              <div className="w-3/4 h-1.5 bg-neutral-200/60 rounded-full"></div>
            </div>
          </div>

          {/* Shopify Green Bag icon */}
          <div className="w-11 h-11 rounded-xl bg-emerald-500/90 border border-emerald-400 flex items-center justify-center text-white shadow-sm -ml-4 -mt-2">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2H4a1 1 0 00-1 1v13a2 2 0 002 2h14a2 2 0 002-2V7a1 1 0 00-1-1h-4zm-6-2h4v2h-4V4zm-3 5h2v2H7V9zm8 0h2v2h-2V9z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
