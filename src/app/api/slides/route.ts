import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const slides = await prisma.slide.findMany({
            orderBy: { order: 'asc' }
        });
        return NextResponse.json(slides);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch slides' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const data = await request.json();
        const slidesCount = await prisma.slide.count();

        const newSlide = await prisma.slide.create({
            data: {
                imageUrl: data.imageUrl,
                caption: data.caption,
                effect: data.effect || 'fade',
                order: slidesCount,
            }
        });
        return NextResponse.json(newSlide);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create slide' }, { status: 500 });
    }
}
