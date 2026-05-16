import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const users = await prisma.user.findMany({
            include: { projects: true, tickets: true }
        });
        return NextResponse.json(users);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch users' }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const data = await req.json();
        const user = await prisma.user.create({
            data: {
                email: data.email,
                password: data.password, // Setup without a hashing library for immediate simplicity
                role: data.role || 'CLIENT',
            }
        });
        return NextResponse.json(user, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create user' }, { status: 400 });
    }
}
