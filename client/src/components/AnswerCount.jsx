import React from 'react';

// The count circled in red pen, the way a marker circles a number on a page.
const AnswerCount = ({ count, className = '' }) => (
    <span className={`flex flex-col items-center shrink-0 w-14 ${className}`}>
        <span
            className={`w-11 h-11 rounded-full flex items-center justify-center font-sans font-bold text-lg tabular-nums border-2 ${count > 0
                ? 'border-redpen text-redpen -rotate-3'
                : 'border-dashed border-ink/30 text-ink-soft'
                }`}
        >
            {count}
        </span>
        <span className="mt-1 text-xs text-ink-soft">{count === 1 ? 'answer' : 'answers'}</span>
    </span>
);

export default AnswerCount;
