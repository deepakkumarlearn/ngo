import Link from 'next/link';

export default function ProjectCard({ title, description, image, category, link }) {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-2 duration-300">
            <div className="relative h-48 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center transform hover:scale-110 transition-transform duration-500"
                    style={{ backgroundImage: `url('${image}')` }}
                ></div>
                <div className="absolute top-4 left-4">
                    <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        {category}
                    </span>
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>
                <Link
                    href={link}
                    className="inline-flex items-center text-blue-600 font-semibold hover:text-cyan-600 transition-colors"
                >
                    Read More
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </div>
    );
}
