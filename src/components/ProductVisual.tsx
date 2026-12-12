import React, { useState } from 'react';
import { Cpu } from 'lucide-react';
import { Product } from '../types';

interface ProductVisualProps {
  product: Product;
  viewMode?: 'primary' | 'blueprint' | 'architecture';
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  product,
  viewMode = 'primary',
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (viewMode === 'blueprint') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F8FAFC] p-6 text-[#0F172A] ${className}`}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 text-xs font-medium text-[#475569] tabular-nums">
          <span>DIMENSIONS</span>
          <span className="text-[#2563EB]">{product.sku}</span>
        </div>

        <div className="relative my-auto flex items-center justify-center py-4">
          <svg
            viewBox="0 0 360 190"
            className="h-44 w-full max-w-[340px]"
            aria-label={`${product.name} dimensions`}
          >
            <defs>
              <pattern id="bp-grid" width="18" height="18" patternUnits="userSpaceOnUse">
                <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="360" height="190" fill="url(#bp-grid)" rx="6" />
            <rect
              x="56"
              y="34"
              width="248"
              height="112"
              rx="6"
              fill="#FFFFFF"
              stroke="#2563EB"
              strokeWidth="1.5"
            />
            <rect
              x="70"
              y="48"
              width="220"
              height="84"
              rx="3"
              fill="none"
              stroke="#94A3B8"
              strokeDasharray="4 4"
              strokeWidth="1"
            />
            <circle cx="98" cy="90" r="14" fill="none" stroke="#0F172A" strokeWidth="1.2" />
            <circle cx="180" cy="90" r="24" fill="none" stroke="#2563EB" strokeWidth="1.4" />
            <circle cx="262" cy="90" r="14" fill="none" stroke="#0F172A" strokeWidth="1.2" />
            <line x1="98" y1="90" x2="262" y2="90" stroke="#CBD5E1" strokeWidth="1" />

            <line x1="56" y1="164" x2="304" y2="164" stroke="#475569" strokeWidth="1" />
            <line x1="56" y1="158" x2="56" y2="170" stroke="#475569" strokeWidth="1" />
            <line x1="304" y1="158" x2="304" y2="170" stroke="#475569" strokeWidth="1" />
            <text
              x="180"
              y="179"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="11"
              fontWeight="500"
              fontFamily="Roboto, Arial, sans-serif"
            >
              {product.dimensions.width} · {product.dimensions.depth}
            </text>

            <line x1="32" y1="34" x2="32" y2="146" stroke="#475569" strokeWidth="1" />
            <line x1="26" y1="34" x2="38" y2="34" stroke="#475569" strokeWidth="1" />
            <line x1="26" y1="146" x2="38" y2="146" stroke="#475569" strokeWidth="1" />
            <text
              x="22"
              y="94"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="10"
              fontWeight="500"
              fontFamily="Roboto, Arial, sans-serif"
              transform="rotate(-90 22 94)"
            >
              {product.dimensions.height}
            </text>
          </svg>
        </div>

        <div className="grid grid-cols-4 gap-3 border-t border-[#E2E8F0] pt-3 text-xs tabular-nums">
          <div>
            <div className="font-normal text-[#475569]">W</div>
            <div className="font-medium text-[#0F172A]">{product.dimensions.width}</div>
          </div>
          <div>
            <div className="font-normal text-[#475569]">H</div>
            <div className="font-medium text-[#0F172A]">{product.dimensions.height}</div>
          </div>
          <div>
            <div className="font-normal text-[#475569]">D</div>
            <div className="font-medium text-[#0F172A]">{product.dimensions.depth}</div>
          </div>
          <div>
            <div className="font-normal text-[#475569]">Weight</div>
            <div className="font-medium text-[#0F172A]">{product.dimensions.weight}</div>
          </div>
        </div>
      </div>
    );
  }

  if (viewMode === 'architecture') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#F8FAFC] p-6 text-[#0F172A] ${className}`}
      >
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 text-xs font-medium text-[#475569]">
          <span>KEY SPECS</span>
          <span className="text-[#2563EB]">{product.category.toUpperCase()}</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-3 py-4">
          {product.specs.slice(0, 4).map((spec) => (
            <div
              key={spec.label}
              className="rounded-lg border border-[#E2E8F0] bg-white p-3"
            >
              <div className="text-[11px] font-normal text-[#475569]">{spec.label}</div>
              <div className="mt-1 text-sm font-medium text-[#0F172A] tabular-nums">
                {spec.value}
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs font-normal text-[#475569] tabular-nums">
          <span>
            {product.category === 'Power Supply'
              ? `${product.wattage}W Output`
              : product.wattage > 0
                ? `${product.wattage}W Draw`
                : 'Chassis'}
          </span>
          <span className="font-medium text-[#0F172A]">{product.brand}</span>
        </div>
      </div>
    );
  }

  if (product.visualKind === 'svg-ram') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center bg-transparent p-6 ${className}`}
      >
        <svg viewBox="0 0 360 240" className="h-full w-full max-w-[320px]" aria-label={product.name}>
          <rect x="28" y="46" width="304" height="58" rx="4" fill="#1E293B" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="40" y="54" width="280" height="8" rx="2" fill="#FFFFFF" opacity="0.95" />
          <line x1="60" y1="78" x2="300" y2="78" stroke="#3B82F6" strokeWidth="2" />
          <rect x="44" y="104" width="272" height="10" fill="#CBD5E1" />
          {Array.from({ length: 18 }).map((_, idx) => (
            <rect key={`r1-${idx}`} x={50 + idx * 14.5} y="106" width="7" height="8" fill="#0F172A" />
          ))}

          <rect x="28" y="132" width="304" height="58" rx="4" fill="#0F172A" stroke="#475569" strokeWidth="1.5" />
          <rect x="40" y="140" width="280" height="8" rx="2" fill="#2563EB" />
          <text
            x="180"
            y="170"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontWeight="600"
            fontFamily="Roboto, Arial, sans-serif"
            letterSpacing="1.5"
          >
            DDR5-6400 · 64GB
          </text>
          <rect x="44" y="190" width="272" height="10" fill="#CBD5E1" />
          {Array.from({ length: 18 }).map((_, idx) => (
            <rect key={`r2-${idx}`} x={50 + idx * 14.5} y="192" width="7" height="8" fill="#0F172A" />
          ))}
        </svg>
      </div>
    );
  }

  if (product.visualKind === 'svg-ssd') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center bg-transparent p-6 ${className}`}
      >
        <svg viewBox="0 0 360 240" className="h-full w-full max-w-[320px]" aria-label={product.name}>
          <rect x="34" y="76" width="292" height="88" rx="6" fill="#0F172A" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="24" y="92" width="16" height="56" rx="2" fill="#CBD5E1" />
          <rect x="24" y="96" width="12" height="14" fill="#0F172A" />
          <rect x="24" y="118" width="12" height="24" fill="#0F172A" />
          <rect x="64" y="94" width="52" height="52" rx="4" fill="#1E293B" stroke="#64748B" strokeWidth="1.2" />
          <text x="90" y="124" textAnchor="middle" fill="#60A5FA" fontSize="9" fontWeight="600" fontFamily="Roboto, Arial, sans-serif">
            GEN5
          </text>
          <rect x="132" y="90" width="84" height="60" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <rect x="228" y="90" width="84" height="60" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <line x1="144" y1="112" x2="298" y2="112" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.9" />
          <text
            x="220"
            y="134"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontWeight="500"
            fontFamily="Roboto, Arial, sans-serif"
          >
            4TB NVMe · 14.2 GB/s
          </text>
        </svg>
      </div>
    );
  }

  if (product.visualKind === 'svg-psu') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center bg-transparent p-6 ${className}`}
      >
        <svg viewBox="0 0 360 240" className="h-full w-full max-w-[320px]" aria-label={product.name}>
          <rect x="52" y="44" width="256" height="152" rx="8" fill="#0F172A" stroke="#2563EB" strokeWidth="1.6" />
          <circle cx="136" cy="120" r="56" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          <circle cx="136" cy="120" r="42" fill="none" stroke="#3B82F6" strokeWidth="1.2" strokeDasharray="5 3" />
          <circle cx="136" cy="120" r="24" fill="#0F172A" stroke="#FFFFFF" strokeWidth="1.2" />
          <circle cx="136" cy="120" r="6" fill="#3B82F6" />
          <rect x="216" y="64" width="76" height="112" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1" />
          <rect x="226" y="74" width="56" height="18" rx="2" fill="#2563EB" />
          <text x="254" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="600" fontFamily="Roboto, Arial, sans-serif">
            12V-2x6
          </text>
          <rect x="226" y="100" width="24" height="20" rx="2" fill="#0F172A" stroke="#64748B" />
          <rect x="258" y="100" width="24" height="20" rx="2" fill="#0F172A" stroke="#64748B" />
          <rect x="226" y="128" width="56" height="20" rx="2" fill="#0F172A" stroke="#FFFFFF" strokeWidth="0.8" />
          <text x="254" y="166" textAnchor="middle" fill="#E2E8F0" fontSize="9" fontWeight="600" fontFamily="Roboto, Arial, sans-serif">
            1000W
          </text>
        </svg>
      </div>
    );
  }

  if (product.image && !imgFailed) {
    return (
      <img
        src={product.image}
        alt={product.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-contain ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-transparent p-6 text-center ${className}`}
    >
      <Cpu className="h-8 w-8 text-[#2563EB]" />
      <span className="text-sm font-semibold text-[#0F172A]">{product.name}</span>
      <span className="text-xs font-normal text-[#475569] tabular-nums">{product.sku}</span>
    </div>
  );
};
