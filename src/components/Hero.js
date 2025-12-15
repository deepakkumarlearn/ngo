import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative bg-linear-to-br from-blue-50 via-cyan-50 to-sky-50 py-20 md:py-32 overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-sky-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-6">
                        <div className="inline-block">
                            <span className="bg-linear-to-r from-blue-500 to-cyan-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                                Empowering Women Since 1969
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                            Nari Vikas Manch
                        </h1>

                        <h2 className="text-2xl md:text-3xl font-semibold text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-cyan-600">
                            Promoting Women Development and Community Health in Bihar
                        </h2>

                        <p className="text-lg text-gray-700 leading-relaxed">
                            A state-wide network of <span className="font-bold text-blue-600">150+ member organizations</span> and <span className="font-bold text-cyan-600">400+ associated organizations</span> working towards women empowerment, health equity, and social development.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link
                                href="/about"
                                className="bg-linear-to-r from-blue-500 to-cyan-600 text-white px-8 py-4 rounded-full font-semibold text-center hover:shadow-2xl transition-all transform hover:scale-105 hover:-translate-y-1"
                            >
                                Learn More About Us
                            </Link>
                            <Link
                                href="/donate"
                                className="bg-white text-gray-800 border-2 border-gray-300 px-8 py-4 rounded-full font-semibold text-center hover:border-blue-500 hover:text-blue-600 transition-all transform hover:scale-105"
                            >
                                Make a Difference
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-8">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-600">150+</div>
                                <div className="text-sm text-gray-600">Member Orgs</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-cyan-600">400+</div>
                                <div className="text-sm text-gray-600">Associates</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl font-bold text-sky-600">50K+</div>
                                <div className="text-sm text-gray-600">Lives Touched</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
                        <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-cyan-600 rounded-3xl transform rotate-3 shadow-2xl"></div>
                        <div className="absolute inset-0 bg-cover bg-center rounded-3xl shadow-2xl overflow-hidden" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1573497620053-ea5300f94f21?w=800&q=80')" }}>
                            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6 text-white">
                                <p className="text-xl font-semibold italic">
                                    "Empowering women to build a healthier, equitable society"
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
