import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const body = await req.json();

    const bio = `${body.name} is a ${body.title} skilled in ${body.skills?.join(
        ", "
    )}. Their career vision is to become ${body.careerVision}.`;

    return NextResponse.json({ bio });
}