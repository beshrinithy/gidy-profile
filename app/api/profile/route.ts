import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    try {

        const profile = await prisma.profile.findFirst({
            include: {
                skills: true,
                experience: true,
                education: true,
                certifications: true
            }
        });

        return NextResponse.json(profile);

    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 });
    }
}

export async function PUT(req: Request) {

    try {

        const body = await req.json();

        const {
            skills,
            experience,
            education,
            certifications,
            ...profileData
        } = body;

        const profile = await prisma.profile.findFirst();

        if (!profile) {
            return NextResponse.json({ error: "Profile not found" }, { status: 404 });
        }

        const updated = await prisma.profile.update({
            where: { id: profile.id },

            data: {

                ...profileData,

                skills: {
                    deleteMany: {},
                    create: (skills ?? []).map((s: string) => ({
                        name: s
                    }))
                },

                experience: {
                    deleteMany: {},
                    create: (experience ?? []).map((exp: any) => ({
                        jobTitle: exp.jobTitle || "",
                        company: exp.company || "",
                        startDate: exp.startDate || "",
                        endDate: exp.endDate || ""
                    }))
                },

                education: {
                    deleteMany: {},
                    create: (education ?? []).map((edu: any) => ({
                        degree: edu.degree || "",
                        institution: edu.institution || "",
                        startDate: edu.startDate || "",
                        endDate: edu.endDate || ""
                    }))
                },

                certifications: {
                    deleteMany: {},
                    create: (certifications ?? []).map((cert: any) => ({
                        name: cert.name || "",
                        provider: cert.provider || "",
                        date: cert.date || "",
                        certificateLink: cert.certificateLink || ""
                    }))
                }

            },

            include: {
                skills: true,
                experience: true,
                education: true,
                certifications: true
            }

        });

        return NextResponse.json(updated);

    } catch (error) {

        console.error(error);

        return NextResponse.json(
            { error: "Failed to update profile" },
            { status: 500 }
        );

    }

}