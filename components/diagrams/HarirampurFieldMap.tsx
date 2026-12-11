'use client';

import React from 'react';
import { useLanguage } from '@/components/providers/LanguageProvider';

interface HarirampurFieldMapProps {
  compact?: boolean;
}

/**
 * Purposeful agricultural parcel geometry schematic for Harirampur,
 * Dakshin Dinajpur, West Bengal. Pure cartographic line diagram
 * (clearly disclosed as an illustrative structural schematic, not live GIS).
 */
export function HarirampurFieldMap({ compact = false }: HarirampurFieldMapProps) {
  const { v2 } = useLanguage();

  return (
    <figure className="overflow-hidden rounded border border-[#DED9CA] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DED9CA] bg-[#F4F1E7] px-5 py-3 text-xs font-medium text-[#183B2E]">
        <span>{v2.home.pilotMapLabel}</span>
        <span className="text-[#525E57] tabular-nums">{v2.home.pilotMapCoords}</span>
      </div>

      <div className="relative bg-[#F4F1E7]/45 p-4 sm:p-6">
        <svg
          viewBox="0 0 640 340"
          role="img"
          aria-label={v2.home.pilotMapLabel}
          className={compact ? 'h-48 w-full' : 'h-auto w-full'}
        >
          <defs>
            <pattern
              id="cropRowsLight"
              width="14"
              height="14"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-12)"
            >
              <line
                x1="0"
                y1="0"
                x2="14"
                y2="0"
                stroke="#183B2E"
                strokeOpacity="0.14"
                strokeWidth="1"
              />
            </pattern>
            <pattern
              id="cropRowsDense"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(8)"
            >
              <line
                x1="0"
                y1="0"
                x2="10"
                y2="0"
                stroke="#183B2E"
                strokeOpacity="0.2"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* Subtle Survey Grid */}
          <g stroke="#DED9CA" strokeWidth="0.8">
            <line x1="0" y1="85" x2="640" y2="85" />
            <line x1="0" y1="170" x2="640" y2="170" />
            <line x1="0" y1="255" x2="640" y2="255" />
            <line x1="160" y1="0" x2="160" y2="340" />
            <line x1="320" y1="0" x2="320" y2="340" />
            <line x1="480" y1="0" x2="480" y2="340" />
          </g>

          {/* Irrigation / Drainage Channel (Tangan Basin Contour) */}
          <path
            d="M 18 295 C 135 258, 228 242, 336 184 C 425 136, 520 118, 622 68"
            fill="none"
            stroke="#A8B89B"
            strokeWidth="14"
            strokeLinecap="round"
            strokeOpacity="0.45"
          />
          <path
            d="M 18 295 C 135 258, 228 242, 336 184 C 425 136, 520 118, 622 68"
            fill="none"
            stroke="#183B2E"
            strokeWidth="1.25"
            strokeDasharray="5 5"
          />

          {/* Agricultural Field Parcels */}
          <polygon
            points="54,48 228,42 240,148 64,162"
            fill="url(#cropRowsLight)"
            stroke="#183B2E"
            strokeWidth="1.4"
          />
          <polygon
            points="250,40 422,36 408,130 258,144"
            fill="#A8B89B"
            fillOpacity="0.22"
            stroke="#183B2E"
            strokeWidth="1.4"
          />
          <polygon
            points="72,178 248,164 266,246 86,266"
            fill="url(#cropRowsDense)"
            stroke="#183B2E"
            strokeWidth="1.4"
          />
          <polygon
            points="356,196 566,142 586,264 378,292"
            fill="url(#cropRowsLight)"
            stroke="#183B2E"
            strokeWidth="1.6"
          />

          {/* Highlighted Pilot Focus Parcel */}
          <polygon
            points="356,196 474,166 486,238 370,256"
            fill="#D5A64A"
            fillOpacity="0.18"
            stroke="#D5A64A"
            strokeWidth="2"
          />

          {/* Sampling & Reference Markers */}
          <circle cx="148" cy="102" r="4.5" fill="#183B2E" />
          <circle cx="334" cy="92" r="4.5" fill="#183B2E" />
          <circle cx="422" cy="212" r="6" fill="#C46B45" />
          <circle cx="422" cy="212" r="11" fill="none" stroke="#C46B45" strokeWidth="1.2" />

          {/* Clean Cartographic Labels */}
          <g fill="#252D28" fontSize="11" fontWeight="600">
            <text x="72" y="70">CLUSTER A · NORTH</text>
            <text x="266" y="64">CLUSTER B · CENTRAL</text>
            <text x="370" y="186" fill="#183B2E">HARIRAMPUR PILOT PARCEL</text>
          </g>
          <g fill="#525E57" fontSize="10">
            <text x="72" y="86">OriScan Soil Sample Zone</text>
            <text x="370" y="274">Origlena Mitra Field Intake Point</text>
            <text x="488" y="90">Drainage Channel</text>
          </g>

          {/* Compass Indicator */}
          <g transform="translate(585, 42)" stroke="#183B2E" strokeWidth="1.2">
            <line x1="0" y1="14" x2="0" y2="-14" />
            <line x1="-10" y1="0" x2="10" y2="0" />
            <polygon points="0,-16 -4,-7 4,-7" fill="#183B2E" />
            <text
              x="0"
              y="-20"
              textAnchor="middle"
              fill="#183B2E"
              stroke="none"
              fontSize="10"
              fontWeight="600"
            >
              N
            </text>
          </g>
        </svg>
      </div>

      {!compact ? (
        <figcaption className="border-t border-[#DED9CA] bg-white px-5 py-3.5 text-xs leading-relaxed text-[#525E57]">
          {v2.home.pilotMapCaption}
        </figcaption>
      ) : null}
    </figure>
  );
}
