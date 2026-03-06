import { Certification } from "@/types";

interface CertificationSectionProps {
    certifications: Certification[];
    onAdd?: () => void;
}

export default function CertificationSection({ certifications, onAdd }: CertificationSectionProps) {
    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm mb-4 transition-colors">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Certification</h3>
                <button
                    type="button"
                    title="Add Certification"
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
                {certifications?.map((cert) => (
                    <div key={cert.id} className="flex gap-4 group">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#eff6ff] dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-[#3b82f6] dark:text-blue-400">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                            </svg>
                        </div>

                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h4 className="font-semibold text-gray-900 dark:text-white text-base">{cert.name}</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{cert.provider}</p>
                                </div>
                                <button title="Delete Certification" className="text-gray-300 hover:text-gray-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                                    </svg>
                                </button>
                            </div>
                            <div className="flex flex-col items-start gap-1 mt-1 text-[13px] text-[#475569] dark:text-gray-400">
                                {cert.certificateLink && (
                                    <a
                                        href={cert.certificateLink}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-[#3b82f6] hover:underline"
                                    >
                                        Certificate Link
                                    </a>
                                )}
                                <p>
                                    Provided on: {cert.date}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
                {(!certifications || certifications.length === 0) && (
                    <button
                        type="button"
                        onClick={onAdd}
                        className="text-sm text-gray-500 dark:text-gray-400 italic text-left"
                    >
                        No certifications added yet.
                    </button>
                )}
            </div>
        </div>
    );
}
