export default function DonationCard({ title, description, raised, goal, link }) {
    const percentage = (raised / goal) * 100;

    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300">
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>

                {/* Progress Bar */}
                <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">₹{raised.toLocaleString('en-IN')}</span>
                        <span className="text-gray-500">Goal: ₹{goal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                            className="bg-linear-to-r from-blue-500 to-cyan-600 h-full rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(percentage, 100)}%` }}
                        ></div>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">{percentage.toFixed(1)}% funded</p>
                </div>

                <a
                    href={link}
                    className="block w-full bg-linear-to-r from-blue-500 to-cyan-600 text-white text-center px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all transform hover:scale-105"
                >
                    Donate Now
                </a>
            </div>
        </div>
    );
}
