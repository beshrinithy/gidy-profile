"use client";

import { useState } from "react";
import Image from "next/image";
import { Profile } from "@/types";

interface ProfileHeaderProps {
    profile: Profile;
    onEditSave: () => void;
    onEditMedia?: () => void;
}

export default function ProfileHeader({ profile, onEditSave, onEditMedia }: ProfileHeaderProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleResumeClick = () => {
        if (profile.resumeUrl) {
            window.open(profile.resumeUrl, "_blank");
        } else {
            (onEditMedia ?? onEditSave)();
        }
    };

    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 sm:p-6 shadow-sm mb-4 relative transition-colors">
            {/* Top Right 3-dot Menu */}
            <div className="absolute top-4 right-4 z-10">
                <button
                    title="Edit Profile"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1 rounded-full hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
                    </svg>
                </button>
                {isMenuOpen && (
                    <div className="absolute right-0 mt-1 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 py-2">
                        <button
                            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700"
                            onClick={() => { setIsMenuOpen(false); onEditSave(); }}
                        >
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                            Edit Profile
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                            Share Profile
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg>
                            Add Socials
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11v8m-4-4h8" />
                            </svg>
                            Career Vision
                        </button>
                        <button className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Settings
                        </button>
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className="flex flex-col gap-5">
                {/* Top Row: Avatar + Name/Location */}
                <div className="flex flex-row items-center gap-4">
                    <div
                        className="relative cursor-pointer"
                        onClick={onEditMedia ?? onEditSave}
                        role="button"
                        aria-label="Edit profile picture"
                    >
                        <Image
                            src={profile.profilePicture || "/profile.jpg"}
                            alt="Profile"
                            width={96}
                            height={96}
                            unoptimized
                            className="rounded-full object-cover w-24 h-24"
                        />
                        <button
                            type="button"
                            className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-gray-900 text-white text-xs shadow-md hover:bg-gray-800"
                            title="Edit profile picture"
                        >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex flex-col justify-center">
                        <div className="flex items-center flex-wrap gap-2">
                            <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                                {profile.name}
                            </h1>
                            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                                ( {profile.title} )
                            </span>
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{profile.location}</p>
                    </div>
                </div>

                {/* Bio text */}
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed pr-8">
                    {profile.bio}
                </p>

                {/* Bottom Row: Actions (Left) & Stats (Right) */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mt-1">
                    {/* Left: Email & Resume */}
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2 text-[#3b82f6] text-sm font-medium">
                                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                <a href={`mailto:${profile.email}`} title="Email" className="truncate hover:underline">
                                    {profile.email}
                                </a>
                            </div>

                            <div className="flex items-center gap-3 mt-1 text-gray-500 dark:text-gray-400">
                                {profile.githubLink && (
                                    <a href={profile.githubLink} title="GitHub Profile" target="_blank" rel="noreferrer" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                        </svg>
                                    </a>
                                )}
                                {profile.linkedinLink && (
                                    <a href={profile.linkedinLink} title="LinkedIn Profile" target="_blank" rel="noreferrer" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                        </svg>
                                    </a>
                                )}
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleResumeClick}
                            className="bg-[#eff6ff] dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors text-sm px-4 py-2 rounded-md font-medium flex items-center gap-2 w-max"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download Resume
                        </button>
                    </div>

                    {/* Right: Stats Box & Rewards Link */}
                    <div className="flex flex-col items-end gap-3 w-full sm:w-auto">
                        <div className="flex items-center gap-4 bg-[#f9fafb] border border-gray-100 dark:bg-gray-800/50 dark:border-gray-700 rounded-xl p-3 shadow-sm w-full sm:w-auto">
                            {/* Decorative Medal Icon */}
                            <div className="w-8 h-8 rounded-full bg-[#b45309] flex items-center justify-center text-white text-xs shadow-sm shadow-[#b45309]/30">
                                ★
                            </div>
                            <div className="flex gap-4 sm:gap-6 text-center divide-x divide-gray-200 dark:divide-gray-700">
                                {[
                                    { label: "League", value: profile.league },
                                    { label: "Rank", value: profile.rank },
                                    { label: "Points", value: profile.points },
                                ].map(({ label, value }) => (
                                    <div key={label} className="pl-4 sm:pl-6 first:pl-0">
                                        <div className="text-[11px] text-gray-500 dark:text-gray-400 mb-1">{label}</div>
                                        <div className="font-bold text-gray-900 dark:text-white text-sm">{value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <button className="text-[#f59e0b] hover:text-orange-500 text-sm font-medium pt-1 transition-colors text-right w-full sm:w-auto px-1">
                            View My Rewards
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
