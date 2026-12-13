import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const AuthShell = ({ title, footer, children }) => (
    <div className="min-h-screen grid-paper flex flex-col items-center px-4 py-10 sm:py-16">
        <Link to="/" aria-label="SmartStudy home">
            <Logo />
        </Link>
        <div className="w-full max-w-md mt-10">
            <div className="margin-sheet">
                <h1 className="page-title mb-6">{title}</h1>
                {children}
            </div>
            <p className="mt-6 text-center text-ink-soft">{footer}</p>
        </div>
    </div>
);

export default AuthShell;
