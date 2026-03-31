import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const responses = await prisma.response.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(responses);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch responses' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const { name, answer } = await request.json();
        if (!name || !answer) {
            return NextResponse.json({ error: 'Name and answer are required' }, { status: 400 });
        }

        const response = await prisma.response.create({
            data: { name, answer }
        });

        return NextResponse.json(response);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save response' }, { status: 500 });
    }
}
