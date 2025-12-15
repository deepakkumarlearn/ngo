'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between py-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-bold text-xl">NV</span>
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-gray-800">Nari Vikas Manch</h1>
                            <p className="text-xs text-gray-600">Empowering Women, Building Bihar</p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                            Home
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                            About Us
                        </Link>
                        <Link href="/projects" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                            Projects
                        </Link>
                        <Link href="/stories" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                            Stories
                        </Link>
                        <Link href="/activities" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                            Activities
                        </Link>
                        <Link href="/contact" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                            Contact
                        </Link>
                        <Link
                            href="/donate"
                            className="bg-linear-to-r from-blue-500 to-cyan-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all transform hover:scale-105"
                        >
                            Donate Now
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6 text-gray-700"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            {isMenuOpen ? (
                                <path d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <nav className="md:hidden pb-4 space-y-2">
                        <Link href="/" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors">
                            Home
                        </Link>
                        <Link href="/about" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors">
                            About Us
                        </Link>
                        <Link href="/projects" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors">
                            Projects
                        </Link>
                        <Link href="/stories" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors">
                            Stories
                        </Link>
                        <Link href="/activities" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors">
                            Activities
                        </Link>
                        <Link href="/contact" className="block py-2 text-gray-700 hover:text-blue-600 transition-colors">
                            Contact
                        </Link>
                        <Link
                            href="/donate"
                            className="block bg-linear-to-r from-blue-500 to-cyan-600 text-white px-6 py-2 rounded-full text-center mt-4"
                        >
                            Donate Now
                        </Link>
                    </nav>
                )}
            </div>
        </header>
    );
}
