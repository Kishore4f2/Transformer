const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputPath = path.join(process.cwd(), 'public/images/transformer-sequence/Untitleddesign-ezgif.com-video-to-webp-converter.webp');

async function diagnose() {
    console.log('--- DIAGNOSTIC START ---');

    // 1. Check File
    try {
        if (fs.existsSync(inputPath)) {
            const stats = fs.statSync(inputPath);
            console.log(`File exists. Size: ${stats.size} bytes`);

            const buffer = fs.readFileSync(inputPath);
            const header = buffer.subarray(0, 12).toString('ascii');
            console.log(`Header: ${header.replace(/\0/g, '\\0')}`); // Should be RIFF...WEBP
        } else {
            console.error('File NOT found!');
            return;
        }
    } catch (e) {
        console.error('File check error:', e);
    }

    // 2. Try Sharp Basic
    try {
        console.log('Attempting sharp (no animated)...');
        const image = sharp(inputPath);
        const metadata = await image.metadata();
        console.log('Basic Metadata:', JSON.stringify({ format: metadata.format, width: metadata.width, pages: metadata.pages }));
    } catch (e) {
        console.error('Basic sharp error:', e);
    }

    // 3. Try Sharp Animated
    try {
        console.log('Attempting sharp (animated: true)...');
        const image = sharp(inputPath, { animated: true });
        const metadata = await image.metadata();
        console.log('Animated Metadata:', JSON.stringify({ format: metadata.format, width: metadata.width, pages: metadata.pages }));
    } catch (e) {
        console.error('Animated sharp error:', e);
    }

    console.log('--- DIAGNOSTIC END ---');
}

diagnose();
