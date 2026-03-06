import { Profile } from "../types";

interface CareerVisionProps {
    profile: Profile;
}

export default function CareerVision({ profile }: CareerVisionProps) {
    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 sm:p-6 shadow-sm mb-4 relative overflow-hidden transition-colors">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-50 dark:from-orange-950 to-white dark:to-gray-900 rounded-bl-full opacity-50 pointer-events-none" />

            <div className="relative z-10">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-sm font-medium text-gray-500">You&apos;re Career Vision</p>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mt-1">{profile.careerVision}</h2>
                    </div>

                    <div className="bg-orange-50 dark:bg-orange-900/30 p-2 rounded-full text-orange-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
                    <div>
                        <p className="text-xs text-gray-400 mb-1">What you&apos;re growing into right now</p>
                        <p className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-100">{profile.currentRole}</p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-400 mb-1">The space you want to grow in</p>
                        <p className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-100">{profile.growthSpace}</p>
                    </div>

                    <div>
                        <p className="text-xs text-gray-400 mb-1">Inspired by</p>
                        <p className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-100">{profile.inspiredBy}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
