import { Education } from "@/types";

interface EducationSectionProps {
    education: Education[];
    onAdd?: () => void;
}

export default function EducationSection({ education, onAdd }: EducationSectionProps) {
    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm mb-4 transition-colors">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Education</h3>
                <button
                    type="button"
                    title="Add Education"
                    onClick={onAdd}
                    className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 p-1 rounded-full transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v8M8 12h8" />
                    </svg>
                </button>
            </div>

            <div className="flex flex-col gap-6">
                {education?.map((edu) => (
                    <div key={edu.id} className="flex gap-4 group">
                        <div className="flex-shrink-0 w-12 h-12 border border-gray-200 dark:border-gray-700 rounded-lg flex items-center justify-center text-[#475569] dark:text-gray-400">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                            </svg>
                        </div>

                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-semibold text-gray-900 dark:text-white text-base">{edu.degree}</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{edu.institution}</p>
                                </div>
                                <button title="Delete Education" className="text-gray-300 hover:text-gray-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                                    </svg>
                                </button>
                            </div>
                            <p className="text-[13px] text-[#475569] dark:text-gray-400 mt-1">
                                {edu.startDate} &mdash; {edu.endDate || 'Present'}
                            </p>
                        </div>
                    </div>
                ))}
                {(!education || education.length === 0) && (
                    <button
                        type="button"
                        onClick={onAdd}
                        className="text-sm text-gray-500 dark:text-gray-400 italic text-left"
                    >
                        No education added yet.
                    </button>
                )}
            </div>
        </div>
    );
}
