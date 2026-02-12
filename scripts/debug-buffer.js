const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputPath = path.join(process.cwd(), 'public/images/transformer-sequence/Untitleddesign-ezgif.com-video-to-webp-converter.webp');
const outputDir = path.join(process.cwd(), 'public/images/transformer-sequence');

async function testBuffer() {
    console.log(`Input: ${inputPath}`);
    try {
        const image = sharp(inputPath, { animated: true }); // Must be animated: true
        const buffer = await image
            .extract({ page: 0 })
            .toBuffer();

        console.log(`Buffer length: ${buffer.length} bytes`);
        if (buffer.length > 0) {
            fs.writeFileSync(path.join(outputDir, '1.webp'), buffer);
            console.log('SUCCESS: Written 1.webp from buffer');
        } else {
            console.error('FAILURE: Buffer empty');
        }
    } catch (e) {
        console.error('Buffer extraction failed:', e);
    }
}

testBuffer();
