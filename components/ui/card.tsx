import React from "react";
import { Button } from "./button";

export interface ProductCardProps {
  title: string;
  category: string;
  price: string;
  imageUrl?: string;
  onViewProduct?: () => void;
  className?: string;
}

export const Card: React.FC<ProductCardProps> = ({
  title,
  category,
  price,
  imageUrl,
  onViewProduct,
  className = "",
}) => {
  return (
    <div className={`relative bg-white border border-neutral-200 rounded-xl p-3.5 shadow-sm hover:shadow-md transition-shadow flex items-start gap-3.5 max-w-sm ${className}`}>
      {/* Options menu icon */}
      <button className="absolute top-3 right-3 text-neutral-400 hover:text-neutral-600 p-1 rounded">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
        </svg>
      </button>

      {/* Product Image Thumbnail */}
      <div className="w-16 h-16 rounded-lg bg-neutral-100 border border-neutral-200/60 overflow-hidden flex-shrink-0 flex items-center justify-center">
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-[#EAE7DF] flex items-center justify-center text-neutral-400">
            <svg className="w-7 h-7 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="flex-1 min-w-0 pr-5">
        <h4 className="text-sm font-semibold text-neutral-900 truncate">{title}</h4>
        <p className="text-xs text-neutral-500 mb-2">{category}</p>
        
        <div className="flex items-center justify-between gap-2 mt-auto">
          <span className="text-sm font-bold text-neutral-900">{price}</span>
          <Button variant="secondary" size="sm" onClick={onViewProduct} className="text-xs px-2.5 py-1 text-neutral-700 border-neutral-300 hover:bg-neutral-50">
            View product
          </Button>
        </div>
      </div>
    </div>
  );
};
