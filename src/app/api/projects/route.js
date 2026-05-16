import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const projects = await prisma.project.findMany({
            include: { client: { select: { email: true } } }
        });
        return NextResponse.json(projects);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const data = await req.json();
        const project = await prisma.project.create({
            data: {
                title: data.title,
                description: data.description,
                clientId: data.clientId,
                status: data.status,
                progress: data.progress,
            }
        });
        return NextResponse.json(project, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create project' }, { status: 400 });
    }
}
