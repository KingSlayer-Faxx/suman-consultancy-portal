import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const tickets = await prisma.ticket.findMany({
            include: { client: { select: { email: true } } }
        });
        return NextResponse.json(tickets);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch tickets' }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const data = await req.json();
        const ticket = await prisma.ticket.create({
            data: {
                subject: data.subject,
                message: data.message,
                clientId: data.clientId,
            }
        });
        return NextResponse.json(ticket, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create ticket' }, { status: 400 });
    }
}
