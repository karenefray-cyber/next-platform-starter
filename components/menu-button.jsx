'use client';

import { useState, useRef, useEffect } from 'react';

const menuItems = [
    { label: 'Home Page', href: '#home-banner' },
    { label: 'About Me & My Story', href: '/about' },
    { label: 'Resume Templates', href: '/resume-templates' },
    { label: 'Cover Letter Template', href: '/cover-letter-template' },
    { label: 'Testimonials', href: '/testimonials' },
    { label: 'Mentorship Programs', href: '/mentorship-programs' },
    { label: 'Connect With Me', href: '/contact' }
];

export function MenuButton() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="relative inline-block" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="btn flex items-center gap-2"
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-5 h-5"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                    />
                </svg>
                <span>Menu</span>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
            </button>

            {isOpen && (
                <div className="absolute left-0 mt-2 w-64 rounded-lg bg-blue-800 shadow-xl ring-1 ring-black/10 z-50">
                    <ul className="py-2">
                        {menuItems.map((item, index) => (
                            <li key={index}>
                                <a
                                    href={item.href}
                                    className="block px-4 py-3 text-white no-underline hover:bg-blue-700 transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
