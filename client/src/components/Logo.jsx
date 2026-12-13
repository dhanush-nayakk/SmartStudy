import React from 'react';

// A small sheet of pad paper: red margin line, two lines of notes.
export const LogoMark = ({ className = 'w-7 h-7' }) => (
    <svg viewBox="0 0 28 28" className={className} aria-hidden="true">
        <rect x="3.5" y="2.5" width="21" height="23" rx="2" fill="#FBFCF8" stroke="#23292D" strokeWidth="1.5" />
        <line x1="9" y1="3" x2="9" y2="25" stroke="#C2343E" strokeWidth="1.5" />
        <line x1="12" y1="10" x2="21" y2="10" stroke="#2240A6" strokeWidth="2" strokeLinecap="round" />
        <line x1="12" y1="15" x2="18.5" y2="15" stroke="#2240A6" strokeWidth="2" strokeLinecap="round" />
        <rect x="11" y="18.5" width="10" height="3.5" rx="0.5" fill="#F4E35A" />
    </svg>
);

const Logo = ({ className = '' }) => (
    <span className={`inline-flex items-center gap-2 font-display font-bold text-[1.375rem] leading-none text-ink ${className}`}>
        <LogoMark />
        SmartStudy
    </span>
);

export default Logo;
