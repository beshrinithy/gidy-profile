"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import ProfileHeader from "@/components/ProfileHeader";
import CareerVision from "@/components/CareerVision";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import CertificationSection from "@/components/CertificationSection";
import EditModal from "@/components/EditModal";
import { Profile } from "@/types";

type EditModalSection = "basic" | "media" | "experience" | "education" | "certifications";

export default function ProfilePage() {
    const [profile, setProfile] = useState<Profile | null>(null);
    const [loading, setLoading] = useState(true);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editModalSection, setEditModalSection] = useState<EditModalSection>("basic");
    const [error, setError] = useState<string | null>(null);

    const fetchProfile = async () => {
        try {
            setError(null);
            setLoading(true);
            const res = await fetch("/api/profile");
            const data = await res.json();

            if (!res.ok) {
                const errMsg = data?.error || `HTTP ${res.status}`;
                console.error("Profile fetch failed:", data);
                setError(errMsg);
                return;
            }

            setProfile(data);
        } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            console.error("Failed to fetch profile:", err);
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center h-screen bg-gray-50 dark:bg-gray-950 gap-4">
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 max-w-lg text-center">
                    <p className="text-red-600 dark:text-red-400 font-semibold mb-1">Failed to load profile</p>
                    <p className="text-sm text-red-500 dark:text-red-300 font-mono break-all">{error}</p>
                    <button
                        onClick={fetchProfile}
                        className="mt-4 bg-red-600 hover:bg-red-700 text-white text-sm px-4 py-2 rounded-lg transition-colors"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-950">
                Loading profile...
            </div>
        );
    }

    if (!profile) return null;

    const handleOpenEdit = (section: EditModalSection = "basic") => {
        setEditModalSection(section);
        setIsEditModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-[#f3f4f6] dark:bg-gray-950 transition-colors">
            <Navbar />

            <main className="px-3 sm:px-6 py-4 sm:py-6 max-w-5xl mx-auto">
                {/* Profile Header with edit button */}
                <div className="relative">
                    <ProfileHeader
                        profile={profile}
                        onEditSave={() => handleOpenEdit("basic")}
                        onEditMedia={() => handleOpenEdit("media")}
                    />
                    <button
                        onClick={() => handleOpenEdit("media")}
                        className="absolute top-3 right-10 sm:top-10 sm:right-10 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded-full transition-colors z-10"
                        title="Edit Profile"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mt-4 sm:mt-6">

                    {/* Left Column (1 span) */}
                    <div className="col-span-1 flex flex-col gap-4 lg:gap-6">

                        {/* Profile Completed Card */}
                        <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 sm:p-5 shadow-sm flex items-start justify-between border border-gray-100 dark:border-gray-800">
                            <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white text-sm flex items-center gap-2">
                                    <svg className="w-4 h-4 text-gray-700 dark:text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72l5 2.73 5-2.73v3.72z" />
                                    </svg>
                                    Profile Completed
                                </h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Mission complete! Profile at 100% and you&apos;re good to go!</p>
                            </div>
                            <div className="flex-shrink-0 text-green-500 mt-1 ml-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                        </div>

                        <SkillsSection
                            skills={profile.skills || []}
                            profile={profile}
                            onUpdate={fetchProfile}
                        />
                    </div>

                    {/* Right Column (2 spans) */}
                    <div className="col-span-1 lg:col-span-2 flex flex-col gap-4 lg:gap-6">
                        <CareerVision profile={profile} />
                        <ExperienceSection
                            experience={profile.experience || []}
                            onAdd={() => handleOpenEdit("experience")}
                        />
                        <EducationSection
                            education={profile.education || []}
                            onAdd={() => handleOpenEdit("education")}
                        />
                        <CertificationSection
                            certifications={profile.certifications || []}
                            onAdd={() => handleOpenEdit("certifications")}
                        />
                    </div>

                </div>
            </main>

            {isEditModalOpen && (
                <EditModal
                    profile={profile}
                    onClose={() => setIsEditModalOpen(false)}
                    onSave={(updatedProfile) => {
                        setProfile(updatedProfile);
                        setIsEditModalOpen(false);
                    }}
                    initialSection={editModalSection}
                />
            )}
        </div>
    );
}
