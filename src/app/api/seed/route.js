import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const existing = await prisma.user.findFirst({ where: { role: 'ADMIN' } });
        if (existing) {
            return NextResponse.json({ message: 'Database already seeded' });
        }

        const admin = await prisma.user.create({
            data: {
                email: 'admin@suman.com',
                password: 'password123',
                role: 'ADMIN'
            }
        });

        const client = await prisma.user.create({
            data: {
                email: 'client@company.com',
                password: 'password123',
                role: 'CLIENT'
            }
        });

        await prisma.project.create({
            data: {
                title: 'Digital Transformation & Cloud Migration',
                description: 'Migrating legacy on-premise infrastructure to modern AWS solutions to enhance scalability.',
                status: 'IN_PROGRESS',
                progress: 65,
                clientId: client.id
            }
        });

        return NextResponse.json({ message: 'Seeding successful!', adminEmail: admin.email, clientEmail: client.email });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Seed failed' }, { status: 500 });
    }
}
