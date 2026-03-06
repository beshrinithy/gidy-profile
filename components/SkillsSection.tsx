"use client";

import { useState } from "react";
import { Skill, Profile } from "../types";

interface SkillsSectionProps {
    skills: Skill[];
    profile: Profile;
    onUpdate: () => void;
}

export default function SkillsSection({ skills, profile, onUpdate }: SkillsSectionProps) {
    const [isAdding, setIsAdding] = useState(false);
    const [newSkill, setNewSkill] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [endorsingId, setEndorsingId] = useState<number | null>(null);
    const [localEndorsements, setLocalEndorsements] = useState<Record<number, number>>(
        () => Object.fromEntries(skills.map((s) => [s.id, s.endorsements]))
    );

    const handleAddSkill = async () => {
        const trimmed = newSkill.trim();
        if (!trimmed) return;
        setIsSaving(true);

        try {
            const existingSkillNames = skills.map((s) => s.name);
            const allSkillNames = [...existingSkillNames, trimmed];

            const res = await fetch("/api/profile", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    ...profile,
                    skills: allSkillNames,
                    experience: profile.experience,
                    education: profile.education,
                    certifications: profile.certifications,
                }),
            });

            if (!res.ok) throw new Error("Failed to add skill");

            setIsAdding(false);
            setNewSkill("");
            onUpdate(); // re-fetch profile to get fresh IDs and endorsements
        } catch (err) {
            console.error("Add skill error:", err);
            alert("Failed to add skill. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    const handleEndorse = async (skillId: number) => {
        setEndorsingId(skillId);

        // Optimistic update
        setLocalEndorsements((prev) => ({ ...prev, [skillId]: (prev[skillId] ?? 0) + 1 }));

        try {
            const res = await fetch(`/api/skills/${skillId}/endorse`, { method: "POST" });
            if (!res.ok) throw new Error("Endorse failed");
            const data = await res.json();
            setLocalEndorsements((prev) => ({ ...prev, [skillId]: data.endorsements }));
        } catch (err) {
            console.error("Endorse error:", err);
            // Roll back
            setLocalEndorsements((prev) => ({ ...prev, [skillId]: (prev[skillId] ?? 1) - 1 }));
        } finally {
            setEndorsingId(null);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm mb-4 transition-colors">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Skills</h3>
                <button
                    onClick={() => setIsAdding(true)}
                    className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 p-1 rounded-full transition-colors"
                    title="Add skill"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v8M8 12h8" />
                    </svg>
                </button>
            </div>

            <div className="flex flex-wrap gap-2 mt-2">
                {skills?.map((skill) => {
                    const count = localEndorsements[skill.id] ?? skill.endorsements;
                    return (
                        <div
                            key={skill.id}
                            className="flex items-center gap-2 bg-[#f1f5f9] dark:bg-slate-800 text-sm font-medium text-[#475569] dark:text-slate-200 px-4 py-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        >
                            <span>{skill.name}</span>
                            <button
                                onClick={() => handleEndorse(skill.id)}
                                disabled={endorsingId === skill.id}
                                className="flex items-center gap-1 text-xs text-[#f59e0b] hover:text-orange-600 transition-colors disabled:opacity-50"
                                title="Endorse"
                            >
                                ★ {count > 0 && <span>{count}</span>}
                            </button>
                        </div>
                    );
                })}
            </div>

            {isAdding && (
                <div className="mt-4 flex gap-2">
                    <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleAddSkill()}
                        placeholder="e.g. Next.js"
                        className="bg-transparent border border-gray-300 dark:border-gray-700 dark:text-white rounded-lg px-3 py-1.5 text-sm flex-1 outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
                        autoFocus
                    />
                    <button
                        onClick={handleAddSkill}
                        disabled={isSaving}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg text-sm transition-colors disabled:opacity-50"
                    >
                        {isSaving ? "Saving..." : "Add"}
                    </button>
                    <button
                        onClick={() => { setIsAdding(false); setNewSkill(""); }}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 text-sm px-2"
                    >
                        Cancel
                    </button>
                </div>
            )}
        </div>
    );
}
