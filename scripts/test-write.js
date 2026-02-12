const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const outputDir = path.join(process.cwd(), 'public/images/transformer-sequence');
const testFile = path.join(outputDir, 'test-write.txt');

console.log(`Target Dir: ${outputDir}`);

// 1. Test FS Write
try {
    fs.writeFileSync(testFile, 'Hello World');
    console.log(`FS Write Success: ${testFile}`);
    if (fs.existsSync(testFile)) {
        console.log('FS valid: File exists.');
        fs.unlinkSync(testFile);
    } else {
        console.error('FS Error: File written but not found!');
    }
} catch (e) {
    console.error('FS Write Failed:', e);
}

// 2. Test Sharp Write (Single Frame)
const inputPath = path.join(outputDir, 'Untitleddesign-ezgif.com-video-to-webp-converter.webp');
const sharpOut = path.join(outputDir, 'sharp-test.webp');

async function testSharp() {
    try {
        console.log(`Input: ${inputPath}`);
        await sharp(inputPath, { animated: true, page: 0 })
            .extract({ page: 0 })
            .toFile(sharpOut);
        console.log(`Sharp Write Attempted: ${sharpOut}`);

        if (fs.existsSync(sharpOut)) {
            console.log('Sharp Success: File exists.');
        } else {
            console.error('Sharp Error: File not found after save!');
        }
    } catch (e) {
        console.error('Sharp Failed:', e);
    }
}

testSharp();
