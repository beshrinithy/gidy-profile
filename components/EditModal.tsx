"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Profile, Experience, Education, Certification } from "@/types";

type EditModalSection = "basic" | "media" | "experience" | "education" | "certifications";

interface EditModalProps {
    profile: Profile;
    onClose: () => void;
    onSave: (updatedProfile: Profile) => void;
    initialSection?: EditModalSection;
}

export default function EditModal({ profile, onClose, onSave, initialSection = "basic" }: EditModalProps) {

    const scrollRef = useRef<HTMLDivElement | null>(null);
    const basicRef = useRef<HTMLDivElement | null>(null);
    const mediaRef = useRef<HTMLDivElement | null>(null);
    const experienceRef = useRef<HTMLDivElement | null>(null);
    const educationRef = useRef<HTMLDivElement | null>(null);
    const certificationsRef = useRef<HTMLDivElement | null>(null);

    const [formData, setFormData] = useState({
        name: profile.name || "",
        title: profile.title || "",
        location: profile.location || "",
        email: profile.email || "",
        profilePicture: profile.profilePicture || "",
        githubLink: profile.githubLink || "",
        linkedinLink: profile.linkedinLink || "",
        bio: profile.bio || "",
        skills: profile.skills?.map(s => s.name).join(", ") || "",
        careerVision: profile.careerVision || "",
        currentRole: profile.currentRole || "",
        growthSpace: profile.growthSpace || "",
        inspiredBy: profile.inspiredBy || "",
        resumeUrl: profile.resumeUrl || ""
    });

    const [experience, setExperience] = useState<Partial<Experience>[]>(
        profile.experience || []
    );

    const [education, setEducation] = useState<Partial<Education>[]>(
        profile.education || []
    );

    const [certifications, setCertifications] = useState<Partial<Certification>[]>(
        profile.certifications || []
    );

    const [isGeneratingBio, setIsGeneratingBio] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [isUploadingAvatar, setIsUploadingAvatar] = useState(false);
    const [isUploadingResume, setIsUploadingResume] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    const sectionRefs = useMemo(() => {
        return {
            basic: basicRef,
            media: mediaRef,
            experience: experienceRef,
            education: educationRef,
            certifications: certificationsRef,
        } satisfies Record<EditModalSection, React.RefObject<HTMLDivElement | null>>;
    }, []);

    useEffect(() => {
        const container = scrollRef.current;
        const target = sectionRefs[initialSection]?.current;

        if (!container || !target) return;

        container.scrollTo({
            top: Math.max(0, target.offsetTop - 12),
            behavior: "smooth",
        });
    }, [initialSection, sectionRefs]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // AI BIO GENERATOR
    const handleGenerateBio = async () => {

        setIsGeneratingBio(true);

        try {

            const skillsArray = formData.skills
                .split(",")
                .map(s => s.trim())
                .filter(Boolean);

            const res = await fetch("/api/generate-bio", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: formData.name,
                    title: formData.title,
                    skills: skillsArray,
                    careerVision: formData.careerVision
                })
            });

            const data = await res.json();

            setFormData(prev => ({
                ...prev,
                bio: data.bio
            }));

        } catch (err) {

            console.error("Bio generation failed", err);

        } finally {

            setIsGeneratingBio(false);

        }
    };

    // SAVE PROFILE
    const handleSubmit = async () => {

        setIsSaving(true);
        setSaveError(null);

        try {

            const skillsArray = formData.skills
                .split(",")
                .map(s => s.trim())
                .filter(Boolean);

            const payload = {
                ...formData,
                skills: skillsArray,
                experience: experience || [],
                education: education || [],
                certifications: certifications || []
            };

            const res = await fetch("/api/profile", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const data = await res.json().catch(() => null);
                const errMsg = data?.error || "Save failed";
                throw new Error(errMsg);
            }

            const updatedProfile = await res.json();

            onSave(updatedProfile);
            onClose();

        } catch (error) {

            console.error("Profile save error:", error);
            setSaveError(error instanceof Error ? error.message : "Save failed");

        } finally {

            setIsSaving(false);

        }
    };

    const handleExperienceChange = (index: number, field: keyof Experience, value: string) => {
        setExperience(prev => {
            const copy = [...(prev || [])];
            copy[index] = { ...copy[index], [field]: value };
            return copy;
        });
    };

    const handleRemoveExperience = (index: number) => {
        setExperience(prev => (prev || []).filter((_, i) => i !== index));
    };

    const handleEducationChange = (index: number, field: keyof Education, value: string) => {
        setEducation(prev => {
            const copy = [...(prev || [])];
            copy[index] = { ...copy[index], [field]: value };
            return copy;
        });
    };

    const handleRemoveEducation = (index: number) => {
        setEducation(prev => (prev || []).filter((_, i) => i !== index));
    };

    const handleCertificationChange = (index: number, field: keyof Certification, value: string) => {
        setCertifications(prev => {
            const copy = [...(prev || [])];
            copy[index] = { ...copy[index], [field]: value };
            return copy;
        });
    };

    const handleRemoveCertification = (index: number) => {
        setCertifications(prev => (prev || []).filter((_, i) => i !== index));
    };

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploadingAvatar(true);
        try {
            const uploadForm = new FormData();
            uploadForm.append("file", file);

            const res = await fetch("/api/upload", {
                method: "POST",
                body: uploadForm
            });

            if (!res.ok) {
                throw new Error("Avatar upload failed");
            }

            const data = await res.json();
            setFormData(prev => ({
                ...prev,
                profilePicture: data.url || prev.profilePicture
            }));
        } catch (err) {
            console.error("Avatar upload error:", err);
        } finally {
            setIsUploadingAvatar(false);
        }
    };

    const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploadingResume(true);
        try {
            const uploadForm = new FormData();
            uploadForm.append("file", file);

            const res = await fetch("/api/upload", {
                method: "POST",
                body: uploadForm
            });

            if (!res.ok) {
                throw new Error("Resume upload failed");
            }

            const data = await res.json();
            setFormData(prev => ({
                ...prev,
                resumeUrl: data.url || prev.resumeUrl
            }));
        } catch (err) {
            console.error("Resume upload error:", err);
        } finally {
            setIsUploadingResume(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">

            <div
                ref={scrollRef}
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
            >

                <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">
                    Edit Profile
                </h2>

                {/* BASIC INFO */}
                <div ref={basicRef} className="space-y-4">
                    <input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Name"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <input
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Title"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <input
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Location"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <input
                        name="githubLink"
                        value={formData.githubLink}
                        onChange={handleChange}
                        placeholder="GitHub URL"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <input
                        name="linkedinLink"
                        value={formData.linkedinLink}
                        onChange={handleChange}
                        placeholder="LinkedIn URL"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <input
                        name="skills"
                        value={formData.skills}
                        onChange={handleChange}
                        placeholder="Skills (comma separated)"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        placeholder="Bio"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <button
                        type="button"
                        onClick={handleGenerateBio}
                        className="text-purple-600 dark:text-purple-400 text-sm"
                    >
                        {isGeneratingBio ? "Generating..." : "✨ Generate Bio"}
                    </button>
                </div>

                {/* CAREER VISION / ROLE */}
                <div className="space-y-4 mt-6">
                    <textarea
                        name="careerVision"
                        value={formData.careerVision}
                        onChange={handleChange}
                        placeholder="Career vision"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <input
                        name="currentRole"
                        value={formData.currentRole}
                        onChange={handleChange}
                        placeholder="Current role"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <input
                        name="growthSpace"
                        value={formData.growthSpace}
                        onChange={handleChange}
                        placeholder="Growth space"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />

                    <input
                        name="inspiredBy"
                        value={formData.inspiredBy}
                        onChange={handleChange}
                        placeholder="Inspired by"
                        className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                    />
                </div>

                {/* MEDIA FIELDS */}
                <div ref={mediaRef} className="space-y-3 mt-6">
                    <div className="flex flex-col gap-2">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Profile picture URL
                        </label>
                        <input
                            name="profilePicture"
                            value={formData.profilePicture}
                            onChange={handleChange}
                            placeholder="/uploads/avatar.jpg"
                            className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                        />
                        <div className="flex items-center gap-3">
                            <label className="text-xs text-gray-600 dark:text-gray-400 cursor-pointer inline-flex items-center gap-2">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleAvatarUpload}
                                    className="hidden"
                                />
                                <span className="px-3 py-1 rounded-md border border-gray-300 dark:border-gray-700 text-xs">
                                    {isUploadingAvatar ? "Uploading..." : "Upload image"}
                                </span>
                            </label>
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 mt-4">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Resume URL
                        </label>
                        <input
                            name="resumeUrl"
                            value={formData.resumeUrl}
                            onChange={handleChange}
                            placeholder="/uploads/resume.pdf"
                            className="w-full border p-2 rounded-lg dark:bg-gray-800 dark:text-white"
                        />
                        <label className="text-xs text-gray-600 dark:text-gray-400 cursor-pointer inline-flex items-center gap-2">
                            <input
                                type="file"
                                accept=".pdf,.doc,.docx"
                                onChange={handleResumeUpload}
                                className="hidden"
                            />
                            <span className="px-3 py-1 rounded-md border border-gray-300 dark:border-gray-700 text-xs">
                                {isUploadingResume ? "Uploading..." : "Upload resume"}
                            </span>
                        </label>
                    </div>
                </div>

                {/* EXPERIENCE */}
                <div ref={experienceRef} className="mt-8">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Experience</h3>
                        <button
                            type="button"
                            className="text-xs text-blue-600 dark:text-blue-400"
                            onClick={() =>
                                setExperience(prev => ([...(prev || []), { jobTitle: "", company: "", startDate: "", endDate: "" }]))
                            }
                        >
                            + Add
                        </button>
                    </div>
                    <div className="space-y-3">
                        {(experience || []).map((exp, index) => (
                            <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 space-y-2">
                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveExperience(index)}
                                        className="text-xs text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        value={exp.jobTitle || ""}
                                        onChange={e => handleExperienceChange(index, "jobTitle", e.target.value)}
                                        placeholder="Job title"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                    <input
                                        value={exp.company || ""}
                                        onChange={e => handleExperienceChange(index, "company", e.target.value)}
                                        placeholder="Company"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        value={exp.startDate || ""}
                                        onChange={e => handleExperienceChange(index, "startDate", e.target.value)}
                                        placeholder="Start date"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                    <input
                                        value={exp.endDate || ""}
                                        onChange={e => handleExperienceChange(index, "endDate", e.target.value)}
                                        placeholder="End date"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* EDUCATION */}
                <div ref={educationRef} className="mt-8">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Education</h3>
                        <button
                            type="button"
                            className="text-xs text-blue-600 dark:text-blue-400"
                            onClick={() =>
                                setEducation(prev => ([...(prev || []), { degree: "", institution: "", startDate: "", endDate: "" }]))
                            }
                        >
                            + Add
                        </button>
                    </div>
                    <div className="space-y-3">
                        {(education || []).map((edu, index) => (
                            <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 space-y-2">
                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveEducation(index)}
                                        className="text-xs text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        value={edu.degree || ""}
                                        onChange={e => handleEducationChange(index, "degree", e.target.value)}
                                        placeholder="Degree"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                    <input
                                        value={edu.institution || ""}
                                        onChange={e => handleEducationChange(index, "institution", e.target.value)}
                                        placeholder="Institution"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        value={edu.startDate || ""}
                                        onChange={e => handleEducationChange(index, "startDate", e.target.value)}
                                        placeholder="Start date"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                    <input
                                        value={edu.endDate || ""}
                                        onChange={e => handleEducationChange(index, "endDate", e.target.value)}
                                        placeholder="End date"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CERTIFICATIONS */}
                <div ref={certificationsRef} className="mt-8">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Certifications</h3>
                        <button
                            type="button"
                            className="text-xs text-blue-600 dark:text-blue-400"
                            onClick={() =>
                                setCertifications(prev => ([...(prev || []), { name: "", provider: "", date: "", certificateLink: "" }]))
                            }
                        >
                            + Add
                        </button>
                    </div>
                    <div className="space-y-3">
                        {(certifications || []).map((cert, index) => (
                            <div key={index} className="border border-gray-200 dark:border-gray-700 rounded-lg p-3 space-y-2">
                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveCertification(index)}
                                        className="text-xs text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                                    >
                                        Remove
                                    </button>
                                </div>
                                <input
                                    value={cert.name || ""}
                                    onChange={e => handleCertificationChange(index, "name", e.target.value)}
                                    placeholder="Certification name"
                                    className="w-full border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                />
                                <input
                                    value={cert.provider || ""}
                                    onChange={e => handleCertificationChange(index, "provider", e.target.value)}
                                    placeholder="Provider"
                                    className="w-full border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                />
                                <div className="flex gap-2">
                                    <input
                                        value={cert.date || ""}
                                        onChange={e => handleCertificationChange(index, "date", e.target.value)}
                                        placeholder="Date"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                    <input
                                        value={cert.certificateLink || ""}
                                        onChange={e => handleCertificationChange(index, "certificateLink", e.target.value)}
                                        placeholder="Certificate link"
                                        className="w-1/2 border p-2 rounded-md text-sm dark:bg-gray-800 dark:text-white"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* SAVE BUTTON */}
                <div className="flex justify-end gap-3 mt-6">

                    <button
                        onClick={onClose}
                        className="border px-4 py-2 rounded-lg"
                    >
                        Cancel
                    </button>

                    {saveError && (
                        <div className="flex items-center text-xs text-red-600 dark:text-red-400 mr-auto">
                            {saveError}
                        </div>
                    )}

                    <button
                        onClick={handleSubmit}
                        className="bg-purple-600 text-white px-4 py-2 rounded-lg"
                    >
                        {isSaving ? "Saving..." : "Save"}
                    </button>

                </div>

            </div>

        </div>
    );
}