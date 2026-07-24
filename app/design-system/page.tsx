"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tag } from "@/components/ui/tag";
import { Card } from "@/components/ui/card";
import { Alert } from "@/components/ui/alert";

export default function DesignSystemPage() {
  const [tags, setTags] = useState([
    { id: "1", label: "Landing", variant: "coral" as const },
    { id: "2", label: "New", variant: "green" as const },
    { id: "3", label: "Premium", variant: "purple" as const },
  ]);
  const [alertVisible, setAlertVisible] = useState(true);

  const handleDismissTag = (id: string) => {
    setTags((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-neutral-50 p-6 md:p-10 font-sans text-neutral-900">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* HEADER SECTION */}
        <div className="relative bg-white border border-neutral-200/80 rounded-2xl p-8 shadow-xs overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          {/* Subtle decorative background graphic */}
          <div className="absolute right-1/3 top-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none opacity-20 hidden md:block">
            <svg viewBox="0 0 200 200" fill="none" className="w-full h-full text-primary-500">
              <path d="M100 20L170 60V140L100 180L30 140V60L100 20Z" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
              <polygon points="100,40 150,70 150,130 100,160 50,130 50,70" fill="currentColor" fillOpacity="0.1" />
            </svg>
          </div>

          <div className="space-y-4 max-w-xl z-10">
            {/* Logo Badge */}
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-amber-500 flex items-center justify-center shadow-xs">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="font-bold text-sm tracking-tight text-neutral-900">
                Shopify Theme Builder
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary-100 text-primary-500">
                Design System
              </span>
            </div>

            {/* Title & Description */}
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900">
                Design System
              </h1>
              <p className="mt-2 text-sm sm:text-base text-neutral-500 leading-relaxed">
                A unified design language for building beautiful, consistent, and intuitive Shopify theme experiences.
              </p>
            </div>
          </div>

          {/* Design Principles Card */}
          <div className="bg-white border border-neutral-200/90 rounded-xl p-5 shadow-sm min-w-[280px] lg:w-80 space-y-3.5 z-10">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
              Design Principles
            </h3>

            <div className="flex items-start gap-3">
              <div className="p-1.5 rounded-md bg-primary-100 text-primary-500 mt-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-900">Clarity</h4>
                <p className="text-[11px] text-neutral-500 leading-tight">Clear hierarchy and visual simplicity.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1.5 rounded-md bg-amber-100 text-amber-600 mt-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-900">Consistency</h4>
                <p className="text-[11px] text-neutral-500 leading-tight">Unified components and styles.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1.5 rounded-md bg-orange-100 text-orange-600 mt-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-900">Flexibility</h4>
                <p className="text-[11px] text-neutral-500 leading-tight">Composable and theme-friendly.</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-1.5 rounded-md bg-rose-100 text-rose-600 mt-0.5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-900">Accessibility</h4>
                <p className="text-[11px] text-neutral-500 leading-tight">Built with inclusivity in mind.</p>
              </div>
            </div>
          </div>
        </div>


        {/* GRID ROW 1: COLORS, TYPOGRAPHY, BUTTONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* 1. COLORS */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 shadow-xs space-y-5">
            <h2 className="text-base font-bold text-neutral-900">Colors</h2>

            {/* Primary Palette */}
            <div>
              <span className="text-xs font-semibold text-neutral-500 block mb-2">Primary</span>
              <div className="grid grid-cols-5 gap-2">
                <div>
                  <div className="h-14 rounded-lg bg-primary-500 shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">500</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#FF583D</span>
                </div>
                <div>
                  <div className="h-14 rounded-lg bg-primary-400 shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">400</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#FF8A65</span>
                </div>
                <div>
                  <div className="h-14 rounded-lg bg-primary-300 shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">300</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#FFB199</span>
                </div>
                <div>
                  <div className="h-14 rounded-lg bg-primary-200 border border-neutral-200/40 mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">200</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#FFDBCC</span>
                </div>
                <div>
                  <div className="h-14 rounded-lg bg-primary-100 border border-neutral-200/40 mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">100</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#FFF1EE</span>
                </div>
              </div>
            </div>

            {/* Neutrals Palette */}
            <div>
              <span className="text-xs font-semibold text-neutral-500 block mb-2">Neutrals</span>
              <div className="grid grid-cols-6 gap-2">
                <div>
                  <div className="h-12 rounded-lg bg-neutral-900 shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">900</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#0F172A</span>
                </div>
                <div>
                  <div className="h-12 rounded-lg bg-neutral-700 shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">700</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#334155</span>
                </div>
                <div>
                  <div className="h-12 rounded-lg bg-neutral-500 shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">500</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#64748B</span>
                </div>
                <div>
                  <div className="h-12 rounded-lg bg-neutral-300 mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">300</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#CBD5E1</span>
                </div>
                <div>
                  <div className="h-12 rounded-lg bg-neutral-100 border border-neutral-200/60 mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">100</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#F1F5F9</span>
                </div>
                <div>
                  <div className="h-12 rounded-lg bg-neutral-50 border border-neutral-200/80 mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">50</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#FAFAFC</span>
                </div>
              </div>
            </div>

            {/* Semantic Palette */}
            <div>
              <span className="text-xs font-semibold text-neutral-500 block mb-2">Semantic</span>
              <div className="grid grid-cols-5 gap-2">
                <div>
                  <div className="h-10 rounded-lg bg-semantic-success shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">Success</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#22C55E</span>
                </div>
                <div>
                  <div className="h-10 rounded-lg bg-semantic-warning shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">Warning</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#F59E0B</span>
                </div>
                <div>
                  <div className="h-10 rounded-lg bg-semantic-error shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">Error</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#EF4444</span>
                </div>
                <div>
                  <div className="h-10 rounded-lg bg-semantic-info shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">Info</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#3B82F6</span>
                </div>
                <div>
                  <div className="h-10 rounded-lg bg-semantic-purple shadow-xs mb-1"></div>
                  <span className="text-[10px] font-bold text-neutral-700 block">Purple</span>
                  <span className="text-[9px] text-neutral-400 block font-mono">#8B5CF6</span>
                </div>
              </div>
            </div>
          </div>


          {/* 2. TYPOGRAPHY */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-neutral-900">Typography</h2>
              <span className="text-xs font-semibold text-neutral-500">Inter</span>
            </div>

            {/* Specimen Lettermark */}
            <div className="flex items-baseline gap-4 py-2 border-b border-neutral-100">
              <span className="text-5xl font-extrabold tracking-tighter text-neutral-900">Aa</span>
              <div className="flex gap-2 text-xs text-neutral-500">
                <span>Regular</span>
                <span>•</span>
                <span>Medium</span>
                <span>•</span>
                <span>Semibold</span>
                <span>•</span>
                <span>Bold</span>
              </div>
            </div>

            {/* Type Scale Table */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 w-8">H1</span>
                <span className="text-2xl font-bold text-neutral-900 flex-1">Heading 1</span>
                <span className="text-[11px] text-neutral-400 font-mono">36px / 44px</span>
                <span className="text-[11px] font-medium text-neutral-500 w-14 text-right">Bold</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 w-8">H2</span>
                <span className="text-xl font-semibold text-neutral-900 flex-1">Heading 2</span>
                <span className="text-[11px] text-neutral-400 font-mono">28px / 36px</span>
                <span className="text-[11px] font-medium text-neutral-500 w-14 text-right">Semibold</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 w-8">H3</span>
                <span className="text-lg font-semibold text-neutral-900 flex-1">Heading 3</span>
                <span className="text-[11px] text-neutral-400 font-mono">22px / 28px</span>
                <span className="text-[11px] font-medium text-neutral-500 w-14 text-right">Semibold</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 w-8">H4</span>
                <span className="text-base font-medium text-neutral-900 flex-1">Heading 4</span>
                <span className="text-[11px] text-neutral-400 font-mono">18px / 24px</span>
                <span className="text-[11px] font-medium text-neutral-500 w-14 text-right">Medium</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 w-16">Body Large</span>
                <span className="text-sm font-normal text-neutral-800 flex-1">Body text large</span>
                <span className="text-[11px] text-neutral-400 font-mono">16px / 24px</span>
                <span className="text-[11px] font-medium text-neutral-500 w-14 text-right">Regular</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 w-16">Body Base</span>
                <span className="text-xs font-normal text-neutral-800 flex-1">Body text standard</span>
                <span className="text-[11px] text-neutral-400 font-mono">14px / 20px</span>
                <span className="text-[11px] font-medium text-neutral-500 w-14 text-right">Regular</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-neutral-400 w-16">Small</span>
                <span className="text-[11px] font-normal text-neutral-800 flex-1">Small caption text</span>
                <span className="text-[11px] text-neutral-400 font-mono">12px / 16px</span>
                <span className="text-[11px] font-medium text-neutral-500 w-14 text-right">Regular</span>
              </div>
            </div>
          </div>


          {/* 3. BUTTONS */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 shadow-xs space-y-5">
            <h2 className="text-base font-bold text-neutral-900">Buttons</h2>

            {/* Primary Buttons */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">Primary</span>
              <div className="grid grid-cols-4 gap-2">
                <div className="text-center">
                  <Button variant="primary" size="sm" className="w-full text-xs">Default</Button>
                  <span className="text-[10px] text-neutral-400 mt-1 block">Default</span>
                </div>
                <div className="text-center">
                  <Button variant="primary" stateVariant="hover" size="sm" className="w-full text-xs">Hover</Button>
                  <span className="text-[10px] text-neutral-400 mt-1 block">Hover</span>
                </div>
                <div className="text-center">
                  <Button variant="primary" stateVariant="pressed" size="sm" className="w-full text-xs">Pressed</Button>
                  <span className="text-[10px] text-neutral-400 mt-1 block">Pressed</span>
                </div>
                <div className="text-center">
                  <Button variant="primary" stateVariant="disabled" size="sm" className="w-full text-xs">Disabled</Button>
                  <span className="text-[10px] text-neutral-400 mt-1 block">Disabled</span>
                </div>
              </div>
            </div>

            {/* Secondary Buttons */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">Secondary</span>
              <div className="grid grid-cols-4 gap-2">
                <div className="text-center">
                  <Button variant="secondary" size="sm" className="w-full text-xs">Default</Button>
                </div>
                <div className="text-center">
                  <Button variant="secondary" stateVariant="hover" size="sm" className="w-full text-xs">Hover</Button>
                </div>
                <div className="text-center">
                  <Button variant="secondary" stateVariant="pressed" size="sm" className="w-full text-xs">Pressed</Button>
                </div>
                <div className="text-center">
                  <Button variant="secondary" stateVariant="disabled" size="sm" className="w-full text-xs">Disabled</Button>
                </div>
              </div>
            </div>

            {/* Ghost Buttons */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">Ghost</span>
              <div className="grid grid-cols-4 gap-2">
                <div className="text-center">
                  <Button variant="ghost" size="sm" className="w-full text-xs">Default</Button>
                </div>
                <div className="text-center">
                  <Button variant="ghost" stateVariant="hover" size="sm" className="w-full text-xs">Hover</Button>
                </div>
                <div className="text-center">
                  <Button variant="ghost" stateVariant="pressed" size="sm" className="w-full text-xs">Pressed</Button>
                </div>
                <div className="text-center">
                  <Button variant="ghost" stateVariant="disabled" size="sm" className="w-full text-xs">Disabled</Button>
                </div>
              </div>
            </div>

            {/* Icon Buttons */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">Icon Button</span>
              <div className="flex items-center gap-3 flex-wrap">
                <Button variant="icon" size="sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                </Button>

                <Button variant="icon" stateVariant="hover" size="sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                </Button>

                <Button variant="icon" stateVariant="pressed" size="sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                </Button>

                <Button variant="secondary" size="sm" className="w-8 h-8 !p-0">
                  <svg className="w-4 h-4 text-neutral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                </Button>

                <Button variant="secondary" size="sm" className="w-8 h-8 !p-0">
                  <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Button>

                <Button variant="primary" size="sm" className="w-8 h-8 !p-0">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Button>

                <Button variant="primary" stateVariant="hover" size="sm" className="w-8 h-8 !p-0">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Button>

                <Button variant="secondary" stateVariant="disabled" size="sm" className="w-8 h-8 !p-0">
                  <svg className="w-4 h-4 text-neutral-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Button>
              </div>
            </div>

          </div>
        </div>


        {/* GRID ROW 2: SPACING, RADIUS, SHADOWS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* 1. SPACING SCALE */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-neutral-900">Spacing Scale</h2>
            <div className="flex items-end justify-between gap-1.5 pt-4 overflow-x-auto pb-2">
              <div className="flex flex-col items-center gap-1 min-w-[28px]">
                <div className="w-full bg-primary-200/60 rounded-xs" style={{ height: "12px" }}></div>
                <span className="text-[10px] font-bold text-neutral-700">4</span>
                <span className="text-[9px] text-neutral-400">0.25rem</span>
              </div>

              <div className="flex flex-col items-center gap-1 min-w-[28px]">
                <div className="w-full bg-primary-200/60 rounded-xs" style={{ height: "18px" }}></div>
                <span className="text-[10px] font-bold text-neutral-700">8</span>
                <span className="text-[9px] text-neutral-400">0.5rem</span>
              </div>

              <div className="flex flex-col items-center gap-1 min-w-[28px]">
                <div className="w-full bg-primary-200/60 rounded-xs" style={{ height: "24px" }}></div>
                <span className="text-[10px] font-bold text-neutral-700">12</span>
                <span className="text-[9px] text-neutral-400">0.75rem</span>
              </div>

              <div className="flex flex-col items-center gap-1 min-w-[28px]">
                <div className="w-full bg-primary-200/60 rounded-xs" style={{ height: "30px" }}></div>
                <span className="text-[10px] font-bold text-neutral-700">16</span>
                <span className="text-[9px] text-neutral-400">1rem</span>
              </div>

              <div className="flex flex-col items-center gap-1 min-w-[28px]">
                <div className="w-full bg-primary-200/60 rounded-xs" style={{ height: "38px" }}></div>
                <span className="text-[10px] font-bold text-neutral-700">24</span>
                <span className="text-[9px] text-neutral-400">1.5rem</span>
              </div>

              <div className="flex flex-col items-center gap-1 min-w-[28px]">
                <div className="w-full bg-primary-200/60 rounded-xs" style={{ height: "46px" }}></div>
                <span className="text-[10px] font-bold text-neutral-700">32</span>
                <span className="text-[9px] text-neutral-400">2rem</span>
              </div>

              <div className="flex flex-col items-center gap-1 min-w-[28px]">
                <div className="w-full bg-primary-200/60 rounded-xs" style={{ height: "54px" }}></div>
                <span className="text-[10px] font-bold text-neutral-700">48</span>
                <span className="text-[9px] text-neutral-400">3rem</span>
              </div>

              <div className="flex flex-col items-center gap-1 min-w-[28px]">
                <div className="w-full bg-primary-200/60 rounded-xs" style={{ height: "62px" }}></div>
                <span className="text-[10px] font-bold text-neutral-700">64</span>
                <span className="text-[9px] text-neutral-400">4rem</span>
              </div>

              <div className="flex flex-col items-center gap-1 min-w-[28px]">
                <div className="w-full bg-primary-200/60 rounded-xs" style={{ height: "70px" }}></div>
                <span className="text-[10px] font-bold text-neutral-700">96</span>
                <span className="text-[9px] text-neutral-400">6rem</span>
              </div>
            </div>
          </div>

          {/* 2. RADIUS (BORDER RADIUS) */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-neutral-900">Radius (Border Radius)</h2>
            <div className="grid grid-cols-7 gap-2 text-center pt-2">
              <div>
                <div className="w-9 h-9 border-2 border-neutral-300 bg-neutral-50 mx-auto rounded-none mb-2"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">None</span>
                <span className="text-[9px] text-neutral-400 block font-mono">0px</span>
              </div>

              <div>
                <div className="w-9 h-9 border-2 border-neutral-300 bg-neutral-50 mx-auto rounded-sm mb-2"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">Sm</span>
                <span className="text-[9px] text-neutral-400 block font-mono">4px</span>
              </div>

              <div>
                <div className="w-9 h-9 border-2 border-neutral-300 bg-neutral-50 mx-auto rounded-md mb-2"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">Md</span>
                <span className="text-[9px] text-neutral-400 block font-mono">8px</span>
              </div>

              <div>
                <div className="w-9 h-9 border-2 border-neutral-300 bg-neutral-50 mx-auto rounded-lg mb-2"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">Lg</span>
                <span className="text-[9px] text-neutral-400 block font-mono">12px</span>
              </div>

              <div>
                <div className="w-9 h-9 border-2 border-neutral-300 bg-neutral-50 mx-auto rounded-xl mb-2"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">Xl</span>
                <span className="text-[9px] text-neutral-400 block font-mono">16px</span>
              </div>

              <div>
                <div className="w-9 h-9 border-2 border-neutral-300 bg-neutral-50 mx-auto rounded-2xl mb-2"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">2xl</span>
                <span className="text-[9px] text-neutral-400 block font-mono">20px</span>
              </div>

              <div>
                <div className="w-9 h-9 border-2 border-neutral-300 bg-neutral-50 mx-auto rounded-full mb-2"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">Full</span>
                <span className="text-[9px] text-neutral-400 block font-mono">9999px</span>
              </div>
            </div>
          </div>

          {/* 3. SHADOWS */}
          <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-neutral-900">Shadows</h2>
            <div className="grid grid-cols-5 gap-3 text-center pt-2">
              <div>
                <div className="w-12 h-12 bg-white rounded-lg shadow-sm mx-auto mb-2 border border-neutral-100"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">Sm</span>
                <span className="text-[9px] text-neutral-400 block font-mono">0 1px 2px</span>
              </div>

              <div>
                <div className="w-12 h-12 bg-white rounded-lg shadow-md mx-auto mb-2 border border-neutral-100"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">Md</span>
                <span className="text-[9px] text-neutral-400 block font-mono">0 4px 6px</span>
              </div>

              <div>
                <div className="w-12 h-12 bg-white rounded-lg shadow-lg mx-auto mb-2 border border-neutral-100"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">Lg</span>
                <span className="text-[9px] text-neutral-400 block font-mono">0 10px 15px</span>
              </div>

              <div>
                <div className="w-12 h-12 bg-white rounded-lg shadow-xl mx-auto mb-2 border border-neutral-100"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">Xl</span>
                <span className="text-[9px] text-neutral-400 block font-mono">0 20px 25px</span>
              </div>

              <div>
                <div className="w-12 h-12 bg-white rounded-lg shadow-2xl mx-auto mb-2 border border-neutral-100"></div>
                <span className="text-[10px] font-bold text-neutral-700 block">2xl</span>
                <span className="text-[9px] text-neutral-400 block font-mono">0 25px 50px</span>
              </div>
            </div>
          </div>

        </div>


        {/* GRID ROW 3: COMPONENTS (UI EXAMPLES) */}
        <div className="bg-white border border-neutral-200/90 rounded-2xl p-6 shadow-xs space-y-6">
          <h2 className="text-base font-bold text-neutral-900">Components (UI Examples)</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-start">
            
            {/* Card Example */}
            <div className="lg:col-span-1 space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">Card</span>
              <Card
                title="Minimal Ceramic Vase"
                category="Home Decor"
                price="$45.00"
                onViewProduct={() => alert("Product clicked")}
              />
            </div>

            {/* Input Field Example */}
            <div className="lg:col-span-1 space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">Input Field</span>
              <Input
                label="Label"
                placeholder="Enter page name"
                helperText="Helper text goes here"
              />
            </div>

            {/* Select Example */}
            <div className="lg:col-span-1 space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">Select</span>
              <Select
                label="Choose a template"
                options={[
                  { label: "Landing page", value: "landing" },
                  { label: "Product page", value: "product" },
                  { label: "Collection page", value: "collection" },
                ]}
              />
            </div>

            {/* Tag / Badge Example */}
            <div className="lg:col-span-1 space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">Tag</span>
              <div className="flex items-center gap-2 flex-wrap pt-7">
                {tags.map((t) => (
                  <Tag
                    key={t.id}
                    label={t.label}
                    variant={t.variant}
                    onDismiss={() => handleDismissTag(t.id)}
                  />
                ))}
                {tags.length === 0 && (
                  <button
                    onClick={() =>
                      setTags([
                        { id: "1", label: "Landing", variant: "coral" },
                        { id: "2", label: "New", variant: "green" },
                        { id: "3", label: "Premium", variant: "purple" },
                      ])
                    }
                    className="text-xs text-primary-500 hover:underline"
                  >
                    Reset tags
                  </button>
                )}
              </div>
            </div>

            {/* Alert Banner Example */}
            <div className="lg:col-span-1 space-y-2">
              <span className="text-xs font-semibold text-neutral-500 block">Alert</span>
              {alertVisible ? (
                <Alert
                  title="Theme exported successfully!"
                  description="Your file is ready to download."
                  type="success"
                  onClose={() => setAlertVisible(false)}
                />
              ) : (
                <button
                  onClick={() => setAlertVisible(true)}
                  className="text-xs text-primary-500 hover:underline pt-2 block"
                >
                  Show alert banner
                </button>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
