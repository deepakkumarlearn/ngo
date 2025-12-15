import Link from 'next/link';

export default function StoryCard({ title, excerpt, image, author, date, link }) {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="relative h-56 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transform hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url('${image}')` }}
                ></div>
                <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-white font-bold text-lg line-clamp-2">{title}</h3>
                </div>
            </div>
            <div className="p-6">
                <p className="text-gray-600 mb-4 line-clamp-3 italic">"{excerpt}"</p>
                <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500">- {author}</span>
                    <span className="text-sm text-gray-400">{date}</span>
                </div>
                <Link
                    href={link}
                    className="inline-flex items-center text-blue-600 font-semibold hover:text-cyan-600 transition-colors"
                >
                    Read Full Story
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </div>
    );
}
