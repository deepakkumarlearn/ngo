'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Donate() {
    const [amount, setAmount] = useState('');
    const [customAmount, setCustomAmount] = useState('');
    const [donationType, setDonationType] = useState('general');

    const predefinedAmounts = [500, 1000, 2500, 5000, 10000];

    const handleSubmit = (e) => {
        e.preventDefault();
        const donationAmount = amount === 'custom' ? customAmount : amount;
        alert(`Thank you for your generous donation of ₹${donationAmount}! You will be redirected to the payment gateway.`);
    };

    return (
        <main>
            {/* Page Header */}
            <section className="bg-linear-to-br from-blue-50 via-cyan-50 to-blue-50 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Donate to Make a Difference</h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Your contribution can transform lives and build healthier, empowered communities
                    </p>
                </div>
            </section>

            {/* Donation Form */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                            {/* Left Side - Donation Form */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6">Make Your Donation</h2>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Donation Type */}
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-3">Choose Campaign</label>
                                        <select
                                            value={donationType}
                                            onChange={(e) => setDonationType(e.target.value)}
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        >
                                            <option value="general">General Fund</option>
                                            <option value="health">Women's Health Initiative</option>
                                            <option value="skills">Skill Development Program</option>
                                            <option value="education">Education Support Fund</option>
                                            <option value="livelihood">Livelihood Support</option>
                                            <option value="emergency">Emergency Relief</option>
                                        </select>
                                    </div>

                                    {/* Amount Selection */}
                                    <div>
                                        <label className="block text-gray-700 font-medium mb-3">Select Amount</label>
                                        <div className="grid grid-cols-3 gap-3 mb-3">
                                            {predefinedAmounts.map((amt) => (
                                                <button
                                                    key={amt}
                                                    type="button"
                                                    onClick={() => setAmount(amt.toString())}
                                                    className={`px-4 py-3 rounded-lg font-semibold transition-all ${amount === amt.toString()
                                                            ? 'bg-linear-to-r from-blue-500 to-cyan-600 text-white'
                                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                        }`}
                                                >
                                                    ₹{amt}
                                                </button>
                                            ))}
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setAmount('custom')}
                                            className={`w-full px-4 py-3 rounded-lg font-semibold transition-all ${amount === 'custom'
                                                    ? 'bg-linear-to-r from-blue-500 to-cyan-600 text-white'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                        >
                                            Custom Amount
                                        </button>
                                    </div>

                                    {/* Custom Amount Input */}
                                    {amount === 'custom' && (
                                        <div>
                                            <label htmlFor="customAmount" className="block text-gray-700 font-medium mb-2">
                                                Enter Amount (₹)
                                            </label>
                                            <input
                                                type="number"
                                                id="customAmount"
                                                value={customAmount}
                                                onChange={(e) => setCustomAmount(e.target.value)}
                                                min="100"
                                                required
                                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                placeholder="Enter amount"
                                            />
                                        </div>
                                    )}

                                    {/* Donor Details */}
                                    <div>
                                        <label htmlFor="donorName" className="block text-gray-700 font-medium mb-2">
                                            Your Name *
                                        </label>
                                        <input
                                            type="text"
                                            id="donorName"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="Full name"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="donorEmail" className="block text-gray-700 font-medium mb-2">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            id="donorEmail"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="your.email@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="donorPhone" className="block text-gray-700 font-medium mb-2">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            id="donorPhone"
                                            required
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="+91 XXXXXXXXXX"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="panNumber" className="block text-gray-700 font-medium mb-2">
                                            PAN Number (for tax exemption)
                                        </label>
                                        <input
                                            type="text"
                                            id="panNumber"
                                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            placeholder="ABCDE1234F"
                                        />
                                    </div>

                                    <div className="flex items-start">
                                        <input
                                            type="checkbox"
                                            id="anonymous"
                                            className="mt-1 mr-3"
                                        />
                                        <label htmlFor="anonymous" className="text-gray-700">
                                            Make my donation anonymous
                                        </label>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={!amount || (amount === 'custom' && !customAmount)}
                                        className="w-full bg-linear-to-r from-blue-500 to-cyan-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Proceed to Payment
                                    </button>

                                    <p className="text-sm text-gray-500 text-center">
                                        Donations are eligible for 50% tax exemption under Section 80G
                                    </p>
                                </form>
                            </div>

                            {/* Right Side - Why Donate */}
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Your Donation Matters</h2>

                                <div className="space-y-6">
                                    <div className="bg-blue-50 p-6 rounded-xl">
                                        <div className="flex items-start space-x-4">
                                            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shrink-0 text-white text-xl">
                                                💪
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 mb-2">Empower Women</h3>
                                                <p className="text-gray-700">Your donation helps women gain skills, start businesses, and achieve economic independence.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-cyan-50 p-6 rounded-xl">
                                        <div className="flex items-start space-x-4">
                                            <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center shrink-0 text-white text-xl">
                                                🏥
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 mb-2">Improve Health</h3>
                                                <p className="text-gray-700">Provide essential healthcare services to women and children in underserved communities.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-blue-50 p-6 rounded-xl">
                                        <div className="flex items-start space-x-4">
                                            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shrink-0 text-white text-xl">
                                                📚
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 mb-2">Support Education</h3>
                                                <p className="text-gray-700">Help girls stay in school and pursue their dreams through scholarships and support.</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-blue-50 p-6 rounded-xl">
                                        <div className="flex items-start space-x-4">
                                            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shrink-0 text-white text-xl">
                                                🌱
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 mb-2">Build Livelihoods</h3>
                                                <p className="text-gray-700">Create sustainable livelihood opportunities for women and their families.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Impact Box */}
                                <div className="mt-8 bg-linear-to-br from-blue-500 to-cyan-600 text-white p-8 rounded-2xl">
                                    <h3 className="text-2xl font-bold mb-4">Your Impact</h3>
                                    <div className="space-y-3">
                                        <p className="flex items-center">
                                            <span className="mr-3">✓</span>
                                            ₹500 can provide health check-up for 5 women
                                        </p>
                                        <p className="flex items-center">
                                            <span className="mr-3">✓</span>
                                            ₹2,500 can train a woman in vocational skills
                                        </p>
                                        <p className="flex items-center">
                                            <span className="mr-3">✓</span>
                                            ₹5,000 can provide education support for a girl child
                                        </p>
                                        <p className="flex items-center">
                                            <span className="mr-3">✓</span>
                                            ₹10,000 can help start a small business
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Other Ways to Help */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Other Ways to Support</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="bg-white p-8 rounded-xl shadow-md text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">🤝</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Volunteer</h3>
                            <p className="text-gray-600 mb-4">Give your time and skills to make a direct impact</p>
                            <Link href="/volunteer" className="text-blue-600 font-semibold hover:underline">
                                Learn More →
                            </Link>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-md text-center">
                            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">🏢</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Corporate Partnership</h3>
                            <p className="text-gray-600 mb-4">Partner with us through CSR initiatives</p>
                            <Link href="/partner" className="text-cyan-600 font-semibold hover:underline">
                                Learn More →
                            </Link>
                        </div>

                        <div className="bg-white p-8 rounded-xl shadow-md text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">📢</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Spread the Word</h3>
                            <p className="text-gray-600 mb-4">Share our mission with your network</p>
                            <Link href="/contact" className="text-blue-600 font-semibold hover:underline">
                                Get Started →
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
