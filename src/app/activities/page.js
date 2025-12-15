import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';

export const metadata = {
    title: 'Activities - Nari Vikas Manch',
    description: 'Stay updated with our latest activities, workshops, and events promoting women empowerment and community health.',
};

export default function Activities() {
    const activities = [
        {
            title: "Workshop on Women's Health and Wellbeing",
            description: "A comprehensive workshop on reproductive health, nutrition, and wellness for women, conducted across 15 districts with participation from 500+ women and health workers.",
            image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80",
            category: "Workshop",
            link: "/activities/health-workshop"
        },
        {
            title: "Leadership Training for Rural Women",
            description: "Three-day intensive leadership and governance training program empowering women to take active roles in local governance and community decision-making.",
            image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
            category: "Training",
            link: "/activities/leadership-training"
        },
        {
            title: "Women's Day Celebration 2025",
            description: "Grand celebration of International Women's Day with cultural programs, recognition of achievers, and panel discussions on women's empowerment in Bihar.",
            image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=80",
            category: "Event",
            link: "/activities/womens-day"
        },
        {
            title: "Skill Development Fair",
            description: "Exhibition and demonstration of various vocational skills by trained women, showcasing handicrafts, textiles, food products, and entrepreneurship opportunities.",
            image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
            category: "Fair",
            link: "/activities/skill-fair"
        },
        {
            title: "Community Health Camp",
            description: "Free health check-up camp in remote villages providing consultations, medicines, health education, and awareness about preventive healthcare measures.",
            image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
            category: "Health Camp",
            link: "/activities/health-camp"
        },
        {
            title: "Digital Literacy Campaign",
            description: "Initiative to promote digital literacy among women, teaching basic computer skills, internet usage, and digital financial services for economic empowerment.",
            image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
            category: "Campaign",
            link: "/activities/digital-literacy"
        },
        {
            title: "Self-Help Group Convention",
            description: "Annual convention bringing together 200+ self-help groups to share experiences, learn best practices, and network for mutual support and collaboration.",
            image: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800&q=80",
            category: "Convention",
            link: "/activities/shg-convention"
        },
        {
            title: "Legal Awareness Program",
            description: "Comprehensive program on women's legal rights, domestic violence laws, property rights, and accessing justice through legal aid and support systems.",
            image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
            category: "Awareness",
            link: "/activities/legal-awareness"
        },
        {
            title: "Nutrition Awareness Drive",
            description: "Community-based program on maternal and child nutrition, anemia prevention, kitchen gardens, and healthy cooking practices for improved family health.",
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
            category: "Awareness",
            link: "/activities/nutrition-drive"
        }
    ];

    return (
        <main>
            {/* Page Header */}
            <section className="bg-linear-to-br from-blue-50 via-cyan-50 to-blue-50 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Activities</h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Beyond projects - workshops, events, and initiatives that create lasting impact
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Beyond Projects</h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Watch out this space for updates on activities that we undertake from time to time. Our workshops, training programs,
                            awareness campaigns, and community events complement our ongoing projects and create additional opportunities for
                            learning, networking, and empowerment.
                        </p>
                    </div>
                </div>
            </section>

            {/* Activities Grid */}
            <section className="py-12 bg-white pb-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {activities.map((activity, index) => (
                            <ProjectCard key={index} {...activity} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Upcoming Activities */}
            <section className="py-20 bg-linear-to-br from-blue-50 via-cyan-50 to-blue-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Upcoming Events</h2>

                    <div className="max-w-4xl mx-auto space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-md flex items-start space-x-6">
                            <div className="bg-blue-100 px-4 py-3 rounded-lg text-center shrink-0">
                                <div className="text-2xl font-bold text-blue-600">15</div>
                                <div className="text-sm text-gray-600">NOV</div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Women Entrepreneurs Summit 2025</h3>
                                <p className="text-gray-600 mb-2">A platform for women entrepreneurs to showcase their businesses, network, and learn from industry experts.</p>
                                <p className="text-sm text-blue-600 font-semibold">📍 Patna | 🕐 9:00 AM - 5:00 PM</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md flex items-start space-x-6">
                            <div className="bg-cyan-100 px-4 py-3 rounded-lg text-center shrink-0">
                                <div className="text-2xl font-bold text-cyan-600">22</div>
                                <div className="text-sm text-gray-600">NOV</div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Health Awareness Week</h3>
                                <p className="text-gray-600 mb-2">Week-long health camps, screenings, and awareness sessions across 20 villages in Bihar.</p>
                                <p className="text-sm text-cyan-600 font-semibold">📍 Multiple Locations | 🕐 All Day</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md flex items-start space-x-6">
                            <div className="bg-blue-100 px-4 py-3 rounded-lg text-center shrink-0">
                                <div className="text-2xl font-bold text-blue-600">05</div>
                                <div className="text-sm text-gray-600">DEC</div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Annual Member Organization Meet</h3>
                                <p className="text-gray-600 mb-2">Bringing together all member organizations to review progress, plan ahead, and strengthen our network.</p>
                                <p className="text-sm text-blue-600 font-semibold">📍 Patna Convention Center | 🕐 10:00 AM - 4:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Activity Types */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Types of Activities We Organize</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        <div className="bg-blue-50 p-6 rounded-xl text-center">
                            <div className="text-4xl mb-3">🎓</div>
                            <h3 className="font-bold text-gray-900 mb-2">Workshops & Training</h3>
                            <p className="text-gray-600 text-sm">Skill-building sessions and capacity development programs</p>
                        </div>

                        <div className="bg-cyan-50 p-6 rounded-xl text-center">
                            <div className="text-4xl mb-3">🎪</div>
                            <h3 className="font-bold text-gray-900 mb-2">Community Events</h3>
                            <p className="text-gray-600 text-sm">Celebrations, fairs, and cultural programs</p>
                        </div>

                        <div className="bg-blue-50 p-6 rounded-xl text-center">
                            <div className="text-4xl mb-3">📢</div>
                            <h3 className="font-bold text-gray-900 mb-2">Awareness Campaigns</h3>
                            <p className="text-gray-600 text-sm">Health, legal, and social awareness initiatives</p>
                        </div>

                        <div className="bg-blue-50 p-6 rounded-xl text-center">
                            <div className="text-4xl mb-3">🤝</div>
                            <h3 className="font-bold text-gray-900 mb-2">Networking Meets</h3>
                            <p className="text-gray-600 text-sm">Bringing together stakeholders and partners</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Want to Participate?</h2>
                    <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
                        Join us in our activities and be part of the change. Whether as a participant, volunteer, or partner.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/contact"
                            className="bg-linear-to-r from-blue-500 to-cyan-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
                        >
                            Get Involved
                        </Link>
                        <Link
                            href="/volunteer"
                            className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
                        >
                            Volunteer with Us
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
