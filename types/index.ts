export interface Profile {
    id: number;
    name: string;
    title: string;
    location: string;
    bio: string;
    email: string;
    profilePicture: string | null;
    resumeUrl?: string | null;
    githubLink?: string | null;
    linkedinLink?: string | null;
    careerVision: string;
    currentRole: string;
    growthSpace: string;
    inspiredBy: string;
    league: string;
    rank: number;
    points: number;
    skills?: Skill[];
    experience?: Experience[];
    education?: Education[];
    certifications?: Certification[];
}

export interface Skill {
    id: number;
    name: string;
    endorsements: number;
    profileId: number;
}

export interface Experience {
    id: number;
    jobTitle: string;
    company: string;
    startDate: string;
    endDate: string;
    profileId: number;
}

export interface Education {
    id: number;
    degree: string;
    institution: string;
    startDate: string;
    endDate: string;
    profileId: number;
}

export interface Certification {
    id: number;
    name: string;
    provider: string;
    certificateLink: string;
    date: string;
    profileId: number;
}
