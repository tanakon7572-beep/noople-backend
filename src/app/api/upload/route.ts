import { NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file received.' }, { status: 400 });
        }

        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);

        const ext = file.name.split('.').pop() || 'png';
        const filename = `${uuidv4()}.${ext}`;

        // In a real app we would use Cloudinary/S3. For simplicity, writing to public/uploads
        const uploadDir = join(process.cwd(), 'public/uploads');

        // Make sure dir exists (we'll just assume Next.js starts from root)
        const fs = require('fs');
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const path = join(uploadDir, filename);
        await writeFile(path, buffer);
        console.log(`Open ${path} to see the uploaded file`);

        const host = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
        return NextResponse.json({
            success: true,
            imageUrl: `${host}/uploads/${filename}`
        });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: 'Failed to upload image' }, { status: 500 });
    }
}
