import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';

export const metadata = {
    title: 'Our Projects - Nari Vikas Manch',
    description: 'Explore our current projects focused on women empowerment, health, education, and sustainable livelihood across Bihar.',
};

export default function Projects() {
    const projects = [
        {
            title: "Health Wellness and Equity Project",
            description: "Comprehensive health intervention focusing on maternal and child health, nutrition, and preventive healthcare in rural Bihar. Providing free health camps, medical consultations, and wellness programs.",
            image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?w=800&q=80",
            category: "Health",
            link: "/projects/health-wellness"
        },
        {
            title: "Women's Skill Development Program",
            description: "Empowering women through vocational training in tailoring, handicrafts, digital literacy, and entrepreneurship to enhance economic independence and self-sufficiency.",
            image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
            category: "Empowerment",
            link: "/projects/skill-development"
        },
        {
            title: "Sustainable Livelihood Initiative",
            description: "Supporting rural women with sustainable livelihood opportunities through agriculture, animal husbandry, small-scale enterprises, and self-help group formation.",
            image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&q=80",
            category: "Livelihood",
            link: "/projects/livelihood"
        },
        {
            title: "Mobile Health Services",
            description: "Bringing healthcare to remote villages through mobile health units providing free medical consultations, medicines, and health education to underserved communities.",
            image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&q=80",
            category: "Health",
            link: "/projects/mobile-health"
        },
        {
            title: "Education for Girl Child",
            description: "Promoting education among girls through scholarships, school supplies, mentorship programs, and awareness campaigns in underserved communities across Bihar.",
            image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80",
            category: "Education",
            link: "/projects/education"
        },
        {
            title: "Community Empowerment Centers",
            description: "Establishing resource centers providing legal aid, counseling, health services, skill training, and support for women facing various challenges.",
            image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80",
            category: "Support",
            link: "/projects/empowerment-centers"
        },
        {
            title: "Nutrition and Food Security",
            description: "Addressing malnutrition through awareness programs, kitchen gardens, nutrition supplements, and cooking demonstrations for pregnant women and mothers.",
            image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800&q=80",
            category: "Health",
            link: "/projects/nutrition"
        },
        {
            title: "Women's Rights Advocacy",
            description: "Promoting women's rights through legal awareness, advocacy campaigns, and support for policy changes at grassroots and state levels.",
            image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
            category: "Advocacy",
            link: "/projects/advocacy"
        },
        {
            title: "Disaster Response and Relief",
            description: "Providing emergency healthcare, relief materials, and rehabilitation support during natural calamities and health emergencies across Bihar.",
            image: "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=800&q=80",
            category: "Emergency",
            link: "/projects/disaster-response"
        }
    ];

    return (
        <main>
            {/* Page Header */}
            <section className="bg-linear-to-br from-blue-50 via-cyan-50 to-blue-50 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Projects</h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Building better tomorrow for women and communities across Bihar
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <p className="text-lg text-gray-700 leading-relaxed">
                            A snapshot of projects that we are currently implementing. All these projects are targeted at building
                            a better tomorrow for the women we work with, addressing their health needs, empowering them economically,
                            and ensuring their rights and dignity.
                        </p>
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="py-12 bg-white pb-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <ProjectCard key={index} {...project} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Project Categories */}
            <section className="py-20 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Focus Areas</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">👩‍⚕️</span>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Health & Wellness</h3>
                            <p className="text-gray-600 text-sm">Healthcare services and wellness programs</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">💪</span>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Empowerment</h3>
                            <p className="text-gray-600 text-sm">Skills, education, and leadership training</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">🌱</span>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Livelihood</h3>
                            <p className="text-gray-600 text-sm">Economic independence and sustainability</p>
                        </div>

                        <div className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">📚</span>
                            </div>
                            <h3 className="font-bold text-gray-900 mb-2">Education</h3>
                            <p className="text-gray-600 text-sm">Learning opportunities for all ages</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 bg-linear-to-r from-blue-500 to-cyan-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Support Our Projects</h2>
                    <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                        Your contribution can help us expand our reach and impact more lives across Bihar.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/donate"
                            className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
                        >
                            Donate Now
                        </Link>
                        <Link
                            href="/volunteer"
                            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all"
                        >
                            Volunteer with Us
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
