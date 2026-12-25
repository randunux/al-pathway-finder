'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectGroup {
  label: string;
  options: SelectOption[];
}

interface SoftSelectProps {
  value: string;
  onChange: (value: string) => void;
  options?: SelectOption[];
  groups?: SelectGroup[];
  placeholder?: string;
  searchable?: boolean;
  compact?: boolean;
  className?: string;
  ariaLabel?: string;
}

export default function SoftSelect({
  value,
  onChange,
  options,
  groups,
  placeholder = 'Select option',
  searchable = false,
  compact = false,
  className = '',
  ariaLabel,
}: SoftSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside or pressing Escape
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  // Flatten to find the currently selected label
  const allOptions: SelectOption[] = groups
    ? groups.flatMap((g) => g.options)
    : options || [];
  const selectedLabel =
    allOptions.find((o) => o.value === value)?.label || placeholder;

  const q = query.trim().toLowerCase();

  const handleSelect = (val: string) => {
    onChange(val);
    setOpen(false);
    setQuery('');
  };

  const renderOption = (opt: SelectOption) => {
    const isSelected = opt.value === value;
    return (
      <button
        key={opt.value}
        type="button"
        onClick={() => handleSelect(opt.value)}
        className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition ${
          isSelected
            ? 'bg-gradient-to-r from-[#8B84F0] to-[#6B63DD] font-semibold text-white shadow-sm'
            : 'text-[#2D2842] hover:bg-[#F3F0FC]'
        } ${compact ? 'justify-center px-2' : ''}`}
      >
        {!compact && (
          <Check
            className={`h-4 w-4 shrink-0 ${
              isSelected ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
        <span className="truncate">{opt.label}</span>
      </button>
    );
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`input-soft flex min-h-[46px] w-full items-center justify-between gap-2 rounded-2xl text-left ${
          compact ? 'px-2.5 font-bold text-[#5F57D6]' : 'px-3.5'
        } ${open ? 'border-[#7B74E4] ring-4 ring-[#7B74E4]/15' : ''}`}
      >
        <span className={`truncate ${compact ? 'mx-auto' : ''}`}>
          {selectedLabel}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#7A7492] transition-transform duration-200 ${
            open ? 'rotate-180 text-[#6B63DD]' : ''
          }`}
        />
      </button>

      {/* Custom Frosted Dropdown Popover */}
      {open && (
        <div
          className={`absolute z-50 mt-2 overflow-hidden rounded-2xl border border-white/90 bg-white/95 p-1.5 shadow-[0_18px_40px_-10px_rgba(107,99,221,0.28)] backdrop-blur-xl ${
            compact ? 'left-0 right-0 min-w-[76px]' : 'left-0 right-0 min-w-[200px]'
          }`}
        >
          {searchable && (
            <div className="relative mb-1.5 px-1 pt-0.5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8E89A3]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="w-full rounded-xl border border-[#E6E1F5] bg-[#F7F5FD] py-2 pl-8 pr-3 text-xs text-[#1E1B2E] placeholder:text-[#9892AD] focus:border-[#7B74E4] focus:outline-none"
              />
            </div>
          )}

          <div className="max-h-60 space-y-0.5 overflow-y-auto overscroll-contain p-0.5">
            {groups ? (
              groups.map((grp) => {
                const filtered = q
                  ? grp.options.filter((o) => o.label.toLowerCase().includes(q))
                  : grp.options;
                if (filtered.length === 0) return null;
                return (
                  <div key={grp.label} className="pb-1">
                    <div className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-[#8E89A3]">
                      {grp.label}
                    </div>
                    <div className="space-y-0.5">{filtered.map(renderOption)}</div>
                  </div>
                );
              })
            ) : (
              (q
                ? (options || []).filter((o) => o.label.toLowerCase().includes(q))
                : options || []
              ).map(renderOption)
            )}
          </div>
        </div>
      )}
    </div>
  );
}
