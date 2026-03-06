import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

export async function POST(
    req: Request,
    { params }: { params: { id: string } }
) {
    try {
        const skillId = Number(params.id);

        const skill = await prisma.skill.findUnique({
            where: { id: skillId },
        });

        if (!skill) {
            return NextResponse.json(
                { error: "Skill not found" },
                { status: 404 }
            );
        }

        const updatedSkill = await prisma.skill.update({
            where: { id: skillId },
            data: {
                endorsements: {
                    increment: 1,
                },
            },
        });

        return NextResponse.json(updatedSkill);
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            { error: "Failed to endorse skill" },
            { status: 500 }
        );
    }
}