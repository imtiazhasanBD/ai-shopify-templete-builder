"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { PromptInput } from "@/components/dashboard/prompt-input";
import { QuickActionCard } from "@/components/dashboard/quick-action-card";
import { BannerCard } from "@/components/dashboard/banner-card";

export default function Home() {
  const [promptText, setPromptText] = useState("");

  const handleQuickAction = (cardTitle: string, cardDesc: string) => {
    setPromptText(`Build a ${cardTitle.toLowerCase()} with ${cardDesc.toLowerCase()}`);
  };

  const handlePromptSubmit = (submittedPrompt: string) => {
    alert(`Generating Shopify theme template for prompt:\n"${submittedPrompt}"`);
  };

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] text-neutral-900 font-sans antialiased">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header Navigation */}
        <Header
          onSignIn={() => alert("Sign in modal")}
          onSignUp={() => alert("Sign up modal")}
          onSettingsClick={() => alert("Settings modal")}
        />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col justify-center px-4 sm:px-8 py-8 max-w-4xl mx-auto w-full space-y-8">
          
          {/* Hero Headline & Subtitle */}
          <div className="text-center space-y-3 relative">
            {/* Soft Ambient Background Blur Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-48 bg-gradient-to-r from-orange-200/40 via-rose-200/30 to-purple-200/40 rounded-full blur-3xl pointer-events-none -z-10 opacity-70"></div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 leading-tight">
              Build stunning Shopify themes <br className="hidden sm:inline" />
              with the power of{" "}
              <span className="text-primary-500 inline-flex items-center gap-1">
                AI
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-primary-500 inline-block mb-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                </svg>
              </span>
            </h1>

            <p className="text-sm sm:text-base text-neutral-500 max-w-lg mx-auto leading-relaxed">
              Describe a page, pick a starting point, or get inspired. <br className="hidden sm:inline" />
              I&apos;ll generate a fully editable Shopify template for you.
            </p>
          </div>

          {/* AI Prompt Input Box */}
          <PromptInput
            value={promptText}
            onChange={setPromptText}
            onSubmit={handlePromptSubmit}
          />

          {/* 2x2 Starting Point Quick Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl mx-auto">
            <QuickActionCard
              title="Create a landing page"
              description="High-converting hero section with modern design"
              variant="orange"
              onClick={() =>
                handleQuickAction(
                  "Create a landing page",
                  "High-converting hero section with modern design"
                )
              }
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h3a1 1 0 011 1v6a1 1 0 01-1 1h-3a1 1 0 01-1-1v-6z" />
                </svg>
              }
            />

            <QuickActionCard
              title="Build product page"
              description="Beautiful product showcase that drives sales"
              variant="purple"
              onClick={() =>
                handleQuickAction(
                  "Build product page",
                  "Beautiful product showcase that drives sales"
                )
              }
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              }
            />

            <QuickActionCard
              title="Design cart page"
              description="Streamlined cart experience that boosts checkout"
              variant="green"
              onClick={() =>
                handleQuickAction(
                  "Design cart page",
                  "Streamlined cart experience that boosts checkout"
                )
              }
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
            />

            <QuickActionCard
              title="Explore collection page"
              description="Display your products in stunning collections"
              variant="amber"
              onClick={() =>
                handleQuickAction(
                  "Explore collection page",
                  "Display your products in stunning collections"
                )
              }
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              }
            />
          </div>

          {/* Bottom Banner Card */}
          <BannerCard />

        </main>
      </div>
    </div>
  );
}
