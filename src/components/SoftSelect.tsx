'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Search, X } from 'lucide-react';

export interface SoftSelectOption {
  value: string;
  label: string;
}

export type SelectOption = SoftSelectOption;

export interface SelectGroup {
  label: string;
  options: SoftSelectOption[];
}

interface SoftSelectProps {
  value: string;
  onChange: (value: string) => void;
  options?: SoftSelectOption[];
  groups?: SelectGroup[];
  placeholder?: string;
  searchable?: boolean;
  compact?: boolean;
  ariaLabel?: string;
  className?: string;
  disabled?: boolean;
}

interface MenuCoords {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  openUpward: boolean;
}

export default function SoftSelect({
  value,
  onChange,
  options,
  groups,
  placeholder = 'Select...',
  searchable = false,
  compact = false,
  ariaLabel,
  className = '',
  disabled = false,
}: SoftSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<MenuCoords | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const allOptions = useMemo<SoftSelectOption[]>(
    () => (groups ? groups.flatMap((g) => g.options) : options || []),
    [groups, options]
  );

  const selectedOption = useMemo(
    () => allOptions.find((o) => o.value === value) || null,
    [allOptions, value]
  );

  const q = query.trim().toLowerCase();

  const filteredOptions = useMemo(() => {
    const list = options || [];
    if (!q) return list;
    return list.filter(
      (o) =>
        o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)
    );
  }, [options, q]);

  const filteredGroups = useMemo(() => {
    if (!groups) return null;
    if (!q) return groups;
    return groups
      .map((grp) => ({
        ...grp,
        options: grp.options.filter(
          (o) =>
            o.label.toLowerCase().includes(q) ||
            o.value.toLowerCase().includes(q)
        ),
      }))
      .filter((grp) => grp.options.length > 0);
  }, [groups, q]);

  const updatePosition = () => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const spaceBelow = viewportHeight - rect.bottom - 16;
    const spaceAbove = rect.top - 16;

    const openUpward = spaceBelow < 220 && spaceAbove > spaceBelow;
    const availableSpace = openUpward ? spaceAbove : spaceBelow;
    const maxHeight = Math.max(160, Math.min(300, availableSpace));
    const minW = compact ? 76 : 140;
    const width = Math.min(Math.max(rect.width, minW), window.innerWidth - 24);

    setCoords({
      top: openUpward ? rect.top - 6 : rect.bottom + 6,
      left: Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)),
      width,
      maxHeight,
      openUpward,
    });
  };

  useEffect(() => {
    if (!open) return;

    updatePosition();

    const handleOutside = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current?.contains(target) ||
        menuRef.current?.contains(target)
      ) {
        return;
      }
      setOpen(false);
    };

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const handleReposition = () => updatePosition();

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    document.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleReposition);
    window.addEventListener('scroll', handleReposition, true);

    if (searchable) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }

    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleReposition);
      window.removeEventListener('scroll', handleReposition, true);
    };
  }, [open, searchable]);

  const handleToggle = () => {
    if (disabled) return;
    setOpen((prev) => {
      const next = !prev;
      if (!next) setQuery('');
      return next;
    });
  };

  const handleSelect = (val: string) => {
    onChange(val);
    setOpen(false);
    setQuery('');
  };

  const renderOption = (opt: SoftSelectOption) => {
    const isSelected = opt.value === value;
    return (
      <button
        key={opt.value}
        type="button"
        onClick={() => handleSelect(opt.value)}
        className={`flex min-h-[38px] w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
          compact ? 'justify-center px-2' : 'justify-between'
        } ${
          isSelected
            ? 'bg-[#6258DC] font-bold text-white'
            : 'font-medium text-[#2D2842] hover:bg-[#F3F0FD]'
        }`}
      >
        <span className="break-words">{opt.label}</span>
        {!compact && isSelected && <Check className="h-3.5 w-3.5 shrink-0" />}
      </button>
    );
  };

  return (
    <div className={`relative ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel}
        aria-expanded={open}
        onClick={handleToggle}
        className={`input-soft flex min-h-[44px] w-full items-center justify-between gap-2 rounded-2xl py-2 text-left text-xs font-medium transition sm:text-sm ${
          compact ? 'px-2.5 font-bold text-[#5F57D6]' : 'px-3.5'
        } ${open ? 'ring-2 ring-[#7C72EB]/50' : ''} ${
          disabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer'
        }`}
      >
        <span
          className={`truncate ${compact ? 'mx-auto' : ''} ${
            selectedOption ? 'font-semibold text-[#1A172B]' : 'text-[#857FA0]'
          }`}
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#6E6886] transition-transform ${
            open ? 'rotate-180 text-[#584ED4]' : ''
          }`}
        />
      </button>

      {mounted &&
        open &&
        coords &&
        createPortal(
          <div
            ref={menuRef}
            style={{
              position: 'fixed',
              top: coords.openUpward ? undefined : coords.top,
              bottom: coords.openUpward
                ? window.innerHeight - coords.top
                : undefined,
              left: coords.left,
              width: coords.width,
              zIndex: 9999,
            }}
            className="overflow-hidden rounded-2xl border border-[#DFD9F6] bg-white shadow-2xl ring-1 ring-black/5"
          >
            {searchable && (
              <div className="flex items-center gap-2 border-b border-[#EFEBF9] bg-[#FAF9FE] px-3 py-2">
                <Search className="h-3.5 w-3.5 shrink-0 text-[#857FA0]" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type to search..."
                  className="w-full bg-transparent text-xs text-[#1A172B] outline-none placeholder:text-[#9892B0]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="rounded-full p-0.5 text-[#857FA0] hover:bg-[#ECEAFE] hover:text-[#584ED4]"
                    aria-label="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            <div
              style={{ maxHeight: coords.maxHeight }}
              className="overflow-y-auto overscroll-contain p-1.5"
            >
              {filteredGroups ? (
                filteredGroups.length === 0 ? (
                  <div className="px-3 py-4 text-center text-xs text-[#7A7492]">
                    No matches found
                  </div>
                ) : (
                  filteredGroups.map((grp) => (
                    <div key={grp.label} className="pb-1">
                      <div className="px-3 pb-1 pt-2 text-[10px] font-bold uppercase tracking-wider text-[#8E89A3]">
                        {grp.label}
                      </div>
                      <div className="space-y-0.5">
                        {grp.options.map(renderOption)}
                      </div>
                    </div>
                  ))
                )
              ) : filteredOptions.length === 0 ? (
                <div className="px-3 py-4 text-center text-xs text-[#7A7492]">
                  No matches found
                </div>
              ) : (
                filteredOptions.map(renderOption)
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
