"use client";

import React, { useState } from "react";
import Link from "next/link";

export const Sidebar: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"home" | "projects" | "inspiration">("home");

  const navItems = [
    {
      id: "home" as const,
      label: "Home",
      href: "/",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 00-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      id: "projects" as const,
      label: "Projects",
      href: "#projects",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
      ),
    },
    {
      id: "inspiration" as const,
      label: "Inspiration",
      href: "#inspiration",
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
  ];

  return (
    <aside className="w-64 bg-white border-r border-neutral-200/80 flex flex-col justify-between p-5 min-h-screen flex-shrink-0">
      <div className="space-y-8">
        {/* Brand Header */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-500 to-amber-500 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-sm text-neutral-900 tracking-tight">Shopify</span>
            <span className="text-xs font-semibold text-neutral-500">Theme Builder</span>
          </div>
        </Link>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary-100/60 text-primary-500 font-semibold"
                    : "text-neutral-600 hover:bg-neutral-100/70 hover:text-neutral-900"
                }`}
              >
                <span className={isActive ? "text-primary-500" : "text-neutral-500"}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer text */}
      <div className="pt-6 border-t border-neutral-100">
        <p className="text-xs text-neutral-400 leading-relaxed">
          Build amazing Shopify themes with the power of AI.
        </p>
      </div>
    </aside>
  );
};
