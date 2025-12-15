import Link from 'next/link';

export const metadata = {
    title: 'About Us - Nari Vikas Manch',
    description: 'Learn about our history, mission, and the impact we are making in women empowerment and community health across Bihar.',
};

export default function About() {
    return (
        <main>
            {/* Page Header */}
            <section className="bg-linear-to-br from-blue-50 via-cyan-50 to-blue-50 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">About Us</h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Empowering women and building healthier communities since 1969
                    </p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">Our Story</h2>
                        <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
                            <p className="text-lg leading-relaxed">
                                Nari Vikas Manch was established in <strong>1969</strong> with a profound belief that <em>"Empowerment and Health – a reality for all"</em>.
                                Founded with the support of dedicated social workers and health professionals, our organization emerged from a vision to address the
                                unique challenges faced by women in Bihar.
                            </p>
                            <p className="text-lg leading-relaxed">
                                In its formative years, Nari Vikas Manch dedicated its efforts to fortifying the expertise of community health workers and organizations
                                working in remote areas. We played a pivotal role in assisting during natural calamities and health emergencies, establishing ourselves
                                as a reliable partner in community welfare.
                            </p>
                            <p className="text-lg leading-relaxed">
                                As time unfolded, we expanded our scope by initiating various interventions to address the unique healthcare and empowerment necessities
                                of marginalized women within the society. Beyond healthcare, we empower and enhance the capacity of Civil Society Organizations (CSOs)
                                to meet the health and societal requirements of their respective communities.
                            </p>
                            <p className="text-lg leading-relaxed">
                                Today, Nari Vikas Manch is a proud association of <strong>150+ member organizations</strong>, charitable hospitals, health centers,
                                and more than <strong>400+ associated non-member organizations</strong> covering all districts of Bihar and neighboring regions.
                                We continue to work tirelessly towards women empowerment, health equity, and social development.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision, Mission, Identity, Role */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Framework</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {/* Vision */}
                        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-500">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                <span className="text-3xl">👁️</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Vision</h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                Nari Vikas Manch envisages <strong>"health and wellbeing"</strong> a reality for rural and urban poor women and
                                their families of Bihar and surrounding regions.
                            </p>
                        </div>

                        {/* Mission */}
                        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-cyan-500">
                            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mb-4">
                                <span className="text-3xl">🎯</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Mission</h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                Augmentation of preventive, promotive, curative and rehabilitative health care services while empowering women
                                through education, skills, and economic independence.
                            </p>
                        </div>

                        {/* Identity */}
                        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-500">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                <span className="text-3xl">🏛️</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Identity</h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                Nari Vikas Manch is a women empowerment and health promotion organization and a collective of grassroot level
                                Civil Society Organizations (CSOs).
                            </p>
                        </div>

                        {/* Role */}
                        <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-500">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                                <span className="text-3xl">🤝</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Role</h3>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                We play a three-fold role: <strong>implementation</strong> of programs, <strong>capacity building</strong> of organizations,
                                and creating an <strong>enabling environment</strong> for better health and empowerment services.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Impact */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Impact</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                        <div className="text-center">
                            <div className="text-5xl font-bold text-blue-600 mb-2">150+</div>
                            <div className="text-gray-600 font-medium">Member Organizations</div>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl font-bold text-cyan-600 mb-2">400+</div>
                            <div className="text-gray-600 font-medium">Associated Organizations</div>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl font-bold text-blue-600 mb-2">50K+</div>
                            <div className="text-gray-600 font-medium">Lives Touched Annually</div>
                        </div>
                        <div className="text-center">
                            <div className="text-5xl font-bold text-blue-600 mb-2">38</div>
                            <div className="text-gray-600 font-medium">Districts Covered</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-20 bg-linear-to-br from-blue-50 via-cyan-50 to-blue-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Core Values</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-4xl mb-4">💪</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Empowerment</h3>
                            <p className="text-gray-600">Enabling women to take control of their lives and make informed decisions</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-4xl mb-4">⚖️</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Equity</h3>
                            <p className="text-gray-600">Ensuring equal access to opportunities and resources for all</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-4xl mb-4">🤝</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Collaboration</h3>
                            <p className="text-gray-600">Working together with communities and organizations for greater impact</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-4xl mb-4">🌱</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Sustainability</h3>
                            <p className="text-gray-600">Creating long-term solutions for lasting change</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-4xl mb-4">❤️</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Compassion</h3>
                            <p className="text-gray-600">Approaching every challenge with empathy and understanding</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-md text-center">
                            <div className="text-4xl mb-4">✨</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Excellence</h3>
                            <p className="text-gray-600">Striving for quality in everything we do</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Join Us in Making a Difference</h2>
                    <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
                        Be a part of our mission to empower women and build healthier communities across Bihar.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/donate"
                            className="bg-linear-to-r from-blue-500 to-cyan-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
                        >
                            Support Our Cause
                        </Link>
                        <Link
                            href="/contact"
                            className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
                        >
                            Get in Touch
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
