import Link from 'next/link';
import StoryCard from '@/components/StoryCard';

export const metadata = {
    title: 'Success Stories - Nari Vikas Manch',
    description: 'Read inspiring success stories of women who have transformed their lives through our programs and initiatives.',
};

export default function Stories() {
    const stories = [
        {
            title: "A Journey to Empowerment: Sunita's Success",
            excerpt: "From a hesitant homemaker to a confident entrepreneur, my journey with Nari Vikas Manch has transformed not just my life, but my entire family's future. Today, I run a successful tailoring business employing 5 women.",
            image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80",
            author: "Sunita Devi",
            date: "March 2025",
            link: "/stories/sunita-success"
        },
        {
            title: "Breaking Barriers: Kavita's Education Journey",
            excerpt: "Thanks to the scholarship program, I became the first girl in my village to complete college. Now I'm pursuing my master's degree and inspiring other girls to dream big and break stereotypes.",
            image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80",
            author: "Kavita Kumar",
            date: "February 2025",
            link: "/stories/kavita-education"
        },
        {
            title: "Health and Hope: Rekha's Recovery",
            excerpt: "The mobile health unit came to our remote village and diagnosed my condition early. Today, I'm completely healthy and helping others access healthcare through community awareness programs.",
            image: "https://images.unsplash.com/photo-1551190822-a9333d879b1f?w=800&q=80",
            author: "Rekha Singh",
            date: "January 2025",
            link: "/stories/rekha-recovery"
        },
        {
            title: "From Struggle to Strength: Meena's Livelihood",
            excerpt: "After my husband's accident, I was lost. The livelihood program trained me in mushroom cultivation. Now I earn enough to support my family and send my children to school.",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80",
            author: "Meena Kumari",
            date: "December 2024",
            link: "/stories/meena-livelihood"
        },
        {
            title: "Leadership Unleashed: Priya's Community Impact",
            excerpt: "The leadership training program gave me the confidence to speak up. Today, I'm the Sarpanch of my village, working to bring positive changes for women and children in our community.",
            image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80",
            author: "Priya Sharma",
            date: "November 2024",
            link: "/stories/priya-leadership"
        },
        {
            title: "Fighting Anemia: Radha's Health Transformation",
            excerpt: "I was always tired and weak. Through the health camps, I learned about nutrition and received treatment for severe anemia. Now I'm healthy and active, able to work and care for my family.",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
            author: "Radha Devi",
            date: "October 2024",
            link: "/stories/radha-health"
        },
        {
            title: "Digital Dreams: Anjali's Tech Journey",
            excerpt: "The digital literacy program opened a new world for me. I learned computer skills and now work as a data entry operator, earning a steady income and supporting my family's education.",
            image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80",
            author: "Anjali Gupta",
            date: "September 2024",
            link: "/stories/anjali-digital"
        },
        {
            title: "Building Dreams: Sarita's Self-Help Group",
            excerpt: "Our self-help group started with just 10 women. With microcredit support, we now run multiple businesses, from pickle-making to handicrafts, empowering 50+ women in our village.",
            image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80",
            author: "Sarita Devi",
            date: "August 2024",
            link: "/stories/sarita-shg"
        },
        {
            title: "Education Triumph: Neha's Scholarship Story",
            excerpt: "My parents couldn't afford my education after 10th grade. The scholarship changed everything. I completed my nursing degree and now serve my community as a healthcare professional.",
            image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=800&q=80",
            author: "Neha Kumari",
            date: "July 2024",
            link: "/stories/neha-scholarship"
        }
    ];

    return (
        <main>
            {/* Page Header */}
            <section className="bg-linear-to-br from-blue-50 via-cyan-50 to-blue-50 py-20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold text-gray-900 mb-6">Success Stories</h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                        Inspiring journeys of transformation, hope, and empowerment
                    </p>
                </div>
            </section>

            {/* Introduction */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Stories from the Field</h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            Here are some inspiring stories from the field that show the impact our work is making in the lives of women
                            across Bihar. Each story represents countless others who are breaking barriers, overcoming challenges, and
                            building better futures for themselves and their communities.
                        </p>
                    </div>
                </div>
            </section>

            {/* Stories Grid */}
            <section className="py-12 bg-white pb-20">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {stories.map((story, index) => (
                            <StoryCard key={index} {...story} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Impact Statistics */}
            <section className="py-20 bg-linear-to-br from-blue-50 via-cyan-50 to-blue-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Our Collective Impact</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                        <div className="bg-white p-8 rounded-xl shadow-md text-center">
                            <div className="text-5xl font-bold text-blue-600 mb-2">10,000+</div>
                            <div className="text-gray-600 font-medium">Women Empowered</div>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-md text-center">
                            <div className="text-5xl font-bold text-cyan-600 mb-2">500+</div>
                            <div className="text-gray-600 font-medium">Businesses Started</div>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-md text-center">
                            <div className="text-5xl font-bold text-blue-600 mb-2">2,500+</div>
                            <div className="text-gray-600 font-medium">Girls Educated</div>
                        </div>
                        <div className="bg-white p-8 rounded-xl shadow-md text-center">
                            <div className="text-5xl font-bold text-blue-600 mb-2">15,000+</div>
                            <div className="text-gray-600 font-medium">Health Services Provided</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonial Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">What They Say</h2>
                            <p className="text-lg text-gray-600">Hear directly from the women whose lives have changed</p>
                        </div>

                        <div className="bg-linear-to-br from-blue-50 to-cyan-50 p-8 md:p-12 rounded-2xl">
                            <svg className="w-12 h-12 text-blue-400 mb-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                            </svg>
                            <p className="text-xl md:text-2xl text-gray-800 italic mb-6 leading-relaxed">
                                "Nari Vikas Manch didn't just give me skills; they gave me confidence, dignity, and a future. Today, I'm not just earning
                                for my family, I'm inspiring other women in my village to take charge of their lives."
                            </p>
                            <div className="flex items-center">
                                <div className="w-16 h-16 bg-linear-to-br from-blue-400 to-cyan-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                                    S
                                </div>
                                <div className="ml-4">
                                    <div className="font-bold text-gray-900">Sunita Devi</div>
                                    <div className="text-gray-600">Entrepreneur & Women's Rights Advocate</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="py-20 bg-gray-900 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Be Part of More Success Stories</h2>
                    <p className="text-xl mb-8 text-gray-300 max-w-2xl mx-auto">
                        Your support can help create more stories of transformation and empowerment.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/donate"
                            className="bg-linear-to-r from-blue-500 to-cyan-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
                        >
                            Support Our Work
                        </Link>
                        <Link
                            href="/contact"
                            className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:shadow-2xl transition-all transform hover:scale-105"
                        >
                            Share Your Story
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
